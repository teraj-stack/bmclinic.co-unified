// Admin-only: lista wiadomości w DLQ (auth + transactional) z powodem
// niepowodzenia z `email_send_log`. Autoryzacja po stronie RPC.

import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

export interface EmailDlqItem {
  queue_name: string;
  msg_id: number;
  read_ct: number;
  enqueued_at: string;
  message_id: string | null;
  template_name: string | null;
  recipient_email: string | null;
  subject: string | null;
  correlation_id: string | null;
  last_error: string | null;
  last_status: string | null;
  last_status_at: string | null;
  last_metadata: JsonValue | null;
  payload: JsonValue | null;
  payload_preview: string | null;
}

export interface EmailDlqPayload {
  generated_at: string;
  items: EmailDlqItem[];
}

export const getEmailDlqFn = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { limit?: number } | undefined) => ({
    limit: Math.max(1, Math.min(Number(input?.limit ?? 100), 500)),
  }))
  .handler(async ({ data, context }): Promise<EmailDlqPayload> => {
    const { data: isAdmin, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (roleError) throw new Error(roleError.message || "Brak autoryzacji");
    if (!isAdmin) throw new Error("Forbidden");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: payload, error } = await supabaseAdmin.rpc("get_email_dlq", {
      _limit: data.limit,
    });
    if (error) throw new Error(error.message || "Nie udało się pobrać DLQ");
    return payload as unknown as EmailDlqPayload;
  });

export interface RetryEmailDlqResult {
  ok: true;
  source_queue: string;
  new_msg_id: number;
}

export const retryEmailDlqFn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { queue_name: string; msg_id: number }) => {
    if (!input?.queue_name || !/^[a-z0-9_]+_dlq$/.test(input.queue_name)) {
      throw new Error("Nieprawidłowa kolejka DLQ");
    }
    const msgId = Number(input.msg_id);
    if (!Number.isFinite(msgId) || msgId <= 0) {
      throw new Error("Nieprawidłowe msg_id");
    }
    return { queue_name: input.queue_name, msg_id: msgId };
  })
  .handler(async ({ data, context }): Promise<RetryEmailDlqResult> => {
    const { data: isAdmin, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (roleError) throw new Error(roleError.message || "Brak autoryzacji");
    if (!isAdmin) throw new Error("Forbidden");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: result, error } = await supabaseAdmin.rpc("retry_email_dlq", {
      _queue_name: data.queue_name,
      _msg_id: data.msg_id,
    });
    if (error) throw new Error(error.message || "Nie udało się ponowić wysyłki");
    return result as unknown as RetryEmailDlqResult;
  });
