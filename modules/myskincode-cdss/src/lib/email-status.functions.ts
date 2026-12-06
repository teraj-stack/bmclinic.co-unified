// Admin-only podgląd statusu wysyłki emaili (kolejki pgmq, statystyki,
// historia logu, uruchomienia cron). Cała autoryzacja po stronie RPC
// `public.get_email_status` (SECURITY DEFINER + has_role('admin')).

import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export interface EmailQueueRow {
  queue_name: string;
  queue_length: number;
  total_messages: number;
}
export interface EmailStats {
  total: number;
  pending: number;
  sent: number;
  failed: number;
  suppressed: number;
  bounced: number;
  complained: number;
}
export interface EmailLogRow {
  message_id: string;
  template_name: string | null;
  recipient_email: string | null;
  status: string;
  error_message: string | null;
  created_at: string;
}
export interface CronRun {
  start_time: string;
  end_time: string | null;
  status: string;
  return_message: string | null;
}
export interface CronJobInfo {
  jobname: string;
  schedule: string;
  active: boolean;
}
export interface EmailStatusPayload {
  window_hours: number;
  generated_at: string;
  queues: EmailQueueRow[];
  stats: EmailStats;
  recent: EmailLogRow[];
  cron_job: CronJobInfo | null;
  cron_runs: CronRun[];
}

export const getEmailStatusFn = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { hours?: number; limit?: number } | undefined) => ({
    hours: Math.max(1, Math.min(Number(input?.hours ?? 24), 24 * 30)),
    limit: Math.max(1, Math.min(Number(input?.limit ?? 50), 200)),
  }))
  .handler(async ({ data, context }): Promise<EmailStatusPayload> => {
    const { data: isAdmin, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (roleError) throw new Error(roleError.message || "Brak autoryzacji");
    if (!isAdmin) throw new Error("Forbidden");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: payload, error } = await supabaseAdmin.rpc("get_email_status", {
      _hours: data.hours,
      _limit: data.limit,
    });
    if (error) {
      throw new Error(error.message || "Nie udało się pobrać statusu emaili");
    }
    return payload as unknown as EmailStatusPayload;
  });
