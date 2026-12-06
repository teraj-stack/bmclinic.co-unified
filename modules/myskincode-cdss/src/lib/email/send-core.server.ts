// Shared in-process implementation of the transactional email send pipeline.
// Used by both the public /lovable/email/transactional/send route AND by
// server-fn callers via sendAppEmail() — avoiding an SSR self-fetch that
// otherwise fails with TLS / cert errors against the dev server.
import * as React from "react";
import { render } from "@react-email/components";
import { createClient } from "@supabase/supabase-js";
import { TEMPLATES } from "@/lib/email-templates/registry";

const SITE_NAME = "bujok-device-buddy";
const SENDER_DOMAIN = "notify.myskincode.pl";
const FROM_DOMAIN = "myskincode.pl";

function redactEmail(email: string | null | undefined): string {
  if (!email) return "***";
  const [localPart, domain] = email.split("@");
  if (!localPart || !domain) return "***";
  return `${localPart[0]}***@${domain}`;
}

function generateToken(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export interface SendTransactionalInput {
  templateName: string;
  recipientEmail?: string;
  idempotencyKey?: string;
  templateData?: Record<string, unknown>;
  /** Pre-validated caller user (from JWT). Pass null to skip auth (caller already authorized). */
  userId: string;
}

export interface SendTransactionalResult {
  ok: boolean;
  status: number;
  body: Record<string, unknown>;
}

export async function sendTransactionalCore(
  input: SendTransactionalInput,
): Promise<SendTransactionalResult> {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !supabaseServiceKey) {
    return { ok: false, status: 500, body: { error: "Server configuration error" } };
  }
  const supabase = createClient(supabaseUrl, supabaseServiceKey);

  const templateName = input.templateName;
  const messageId = crypto.randomUUID();
  const idempotencyKey = input.idempotencyKey || messageId;
  const templateData = (input.templateData ?? {}) as Record<string, unknown>;

  if (!templateName) {
    return { ok: false, status: 400, body: { error: "templateName is required" } };
  }

  const template = TEMPLATES[templateName];
  if (!template) {
    return {
      ok: false,
      status: 404,
      body: {
        error: `Template '${templateName}' not found. Available: ${Object.keys(TEMPLATES).join(", ")}`,
      },
    };
  }

  const effectiveRecipient = template.to || input.recipientEmail;
  if (!effectiveRecipient) {
    return {
      ok: false,
      status: 400,
      body: { error: "recipientEmail is required (unless the template defines a fixed recipient)" },
    };
  }

  const { data: suppressed, error: suppressionError } = await supabase
    .from("suppressed_emails")
    .select("id")
    .eq("email", effectiveRecipient.toLowerCase())
    .maybeSingle();
  if (suppressionError) {
    console.error("Suppression check failed — refusing to send", {
      error: suppressionError,
      recipient_redacted: redactEmail(effectiveRecipient),
    });
    return { ok: false, status: 500, body: { error: "Failed to verify suppression status" } };
  }
  if (suppressed) {
    await supabase.from("email_send_log").insert({
      message_id: messageId,
      template_name: templateName,
      recipient_email: effectiveRecipient,
      status: "suppressed",
    });
    return { ok: true, status: 200, body: { success: false, reason: "email_suppressed" } };
  }

  const normalizedEmail = effectiveRecipient.toLowerCase();
  let unsubscribeToken: string;
  const { data: existingToken, error: tokenLookupError } = await supabase
    .from("email_unsubscribe_tokens")
    .select("token, used_at")
    .eq("email", normalizedEmail)
    .maybeSingle();
  if (tokenLookupError) {
    await supabase.from("email_send_log").insert({
      message_id: messageId,
      template_name: templateName,
      recipient_email: effectiveRecipient,
      status: "failed",
      error_message: "Failed to look up unsubscribe token",
    });
    return { ok: false, status: 500, body: { error: "Failed to prepare email" } };
  }
  if (existingToken && !existingToken.used_at) {
    unsubscribeToken = existingToken.token;
  } else if (!existingToken) {
    unsubscribeToken = generateToken();
    const { error: tokenError } = await supabase
      .from("email_unsubscribe_tokens")
      .upsert(
        { token: unsubscribeToken, email: normalizedEmail },
        { onConflict: "email", ignoreDuplicates: true },
      );
    if (tokenError) {
      await supabase.from("email_send_log").insert({
        message_id: messageId,
        template_name: templateName,
        recipient_email: effectiveRecipient,
        status: "failed",
        error_message: "Failed to create unsubscribe token",
      });
      return { ok: false, status: 500, body: { error: "Failed to prepare email" } };
    }
    const { data: storedToken, error: reReadError } = await supabase
      .from("email_unsubscribe_tokens")
      .select("token")
      .eq("email", normalizedEmail)
      .maybeSingle();
    if (reReadError || !storedToken) {
      await supabase.from("email_send_log").insert({
        message_id: messageId,
        template_name: templateName,
        recipient_email: effectiveRecipient,
        status: "failed",
        error_message: "Failed to confirm unsubscribe token storage",
      });
      return { ok: false, status: 500, body: { error: "Failed to prepare email" } };
    }
    unsubscribeToken = storedToken.token;
  } else {
    await supabase.from("email_send_log").insert({
      message_id: messageId,
      template_name: templateName,
      recipient_email: effectiveRecipient,
      status: "suppressed",
      error_message: "Unsubscribe token used but email missing from suppressed list",
    });
    return { ok: true, status: 200, body: { success: false, reason: "email_suppressed" } };
  }

  const element = React.createElement(template.component, templateData);
  const html = await render(element);
  const plainText = await render(element, { plainText: true });
  const resolvedSubject =
    typeof template.subject === "function" ? template.subject(templateData) : template.subject;

  await supabase.from("email_send_log").insert({
    message_id: messageId,
    template_name: templateName,
    recipient_email: effectiveRecipient,
    status: "pending",
  });

  const { error: enqueueError } = await supabase.rpc("enqueue_email", {
    queue_name: "transactional_emails",
    payload: {
      message_id: messageId,
      to: effectiveRecipient,
      from: `${SITE_NAME} <noreply@${FROM_DOMAIN}>`,
      sender_domain: SENDER_DOMAIN,
      subject: resolvedSubject,
      html,
      text: plainText,
      purpose: "transactional",
      label: templateName,
      idempotency_key: idempotencyKey,
      unsubscribe_token: unsubscribeToken,
      queued_at: new Date().toISOString(),
    },
  });
  if (enqueueError) {
    await supabase.from("email_send_log").insert({
      message_id: messageId,
      template_name: templateName,
      recipient_email: effectiveRecipient,
      status: "failed",
      error_message: "Failed to enqueue email",
    });
    return { ok: false, status: 500, body: { error: "Failed to enqueue email" } };
  }
  return { ok: true, status: 200, body: { success: true, queued: true } };
}
