/**
 * Append-only security audit log — server-only (service role).
 *
 * Records sensitive events such as medical-consent captures, moderation
 * decisions, and rate-limit bans. Best-effort: a failed insert logs to
 * console but never throws, so it can't break the user flow.
 */

import { supabaseAdmin } from "@/integrations/supabase/client.server";

export type SecurityAuditSeverity = "info" | "warning" | "error" | "critical";

export type CreateSecurityAuditEntryInput = {
  eventType: string;
  severity?: SecurityAuditSeverity;
  message: string;
  ruleName?: string | null;
  method?: string | null;
  path?: string | null;
  clientIdentifier?: string | null;
  userAgent?: string | null;
  forwardedFor?: string | null;
  metadata?: Record<string, unknown> | null;
};

export async function createSecurityAuditEntry(
  input: CreateSecurityAuditEntryInput,
): Promise<void> {
  try {
    const { error } = await supabaseAdmin
      .from("security_audit_entries")
      .insert({
        event_type: input.eventType,
        severity: input.severity ?? "info",
        message: input.message,
        rule_name: input.ruleName ?? null,
        method: input.method ?? null,
        path: input.path ?? null,
        client_identifier: input.clientIdentifier ?? null,
        user_agent: input.userAgent ?? null,
        forwarded_for: input.forwardedFor ?? null,
        metadata: (input.metadata ?? null) as never,
      });
    if (error) {
      console.error("[security-audit] insert failed", error);
    }
  } catch (err) {
    console.error("[security-audit] unexpected error", err);
  }
}
