// Zarządzanie subskrybentami alertów Google Search Console, detekcja zmian
// w zestawie problemów (NOWE / ROZWIĄZANE), zapis historii zmian
// (`gsc_alert_history`) oraz wysyłka powiadomień e-mail.
//
// Logika:
//   - poprzedni stan w `gsc_alert_state` (hash + lista problemów)
//   - bieżący stan z `fetchGscStatusFn`
//   - diff: added = current \ previous, resolved = previous \ current
//   - jeśli added.length > 0 → mail `gsc-alert` (nowe problemy)
//   - jeśli resolved.length > 0 → mail `gsc-resolved` (rozwiązane)
//   - każda zmiana zapisuje wpis do `gsc_alert_history`
import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import {
  performAdminCheck,
  type AdminGuardSupabase,
} from "@/lib/admin-guard.functions";
import { fetchGscStatusFn } from "@/lib/gsc.functions";
import { sendAppEmail } from "@/lib/email/send";
import { z } from "zod";

const PANEL_URL = "https://myskincode.ai/admin/seo";

export interface GscSubscriber {
  id: string;
  email: string;
  active: boolean;
  created_at: string;
}

export interface GscHistoryEntry {
  id: string;
  occurred_at: string;
  change_type: "added" | "resolved" | "mixed" | "snapshot";
  added_problems: string[];
  resolved_problems: string[];
  current_problems: string[];
  verified: boolean | null;
  notified_count: number;
  notification_template: string | null;
}

async function requireAdmin(context: { supabase: unknown; userId: string }) {
  const guard = await performAdminCheck({
    supabase: context.supabase as unknown as AdminGuardSupabase,
    userId: context.userId,
  });
  if (!guard.ok) throw new Error(`forbidden: ${guard.message}`);
  return guard;
}

async function hashString(input: string): Promise<string> {
  const buf = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", buf);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export const listGscSubscribersFn = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<GscSubscriber[]> => {
    await requireAdmin(context);
    const { data, error } = await context.supabase
      .from("gsc_alert_subscribers")
      .select("id, email, active, created_at")
      .order("created_at", { ascending: true });
    if (error) throw new Error(error.message);
    return (data ?? []) as GscSubscriber[];
  });

const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email("Nieprawidłowy adres e-mail")
  .max(255);

export const addGscSubscriberFn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { email: string }) => ({ email: emailSchema.parse(data.email) }))
  .handler(async ({ data, context }): Promise<GscSubscriber> => {
    await requireAdmin(context);
    const { data: inserted, error } = await context.supabase
      .from("gsc_alert_subscribers")
      .insert({ email: data.email, active: true, created_by: context.userId })
      .select("id, email, active, created_at")
      .single();
    if (error) throw new Error(error.message);
    return inserted as GscSubscriber;
  });

export const removeGscSubscriberFn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { id: string }) => ({ id: z.string().uuid().parse(data.id) }))
  .handler(async ({ data, context }): Promise<{ ok: true }> => {
    await requireAdmin(context);
    const { error } = await context.supabase
      .from("gsc_alert_subscribers")
      .delete()
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const toggleGscSubscriberFn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { id: string; active: boolean }) => ({
    id: z.string().uuid().parse(data.id),
    active: z.boolean().parse(data.active),
  }))
  .handler(async ({ data, context }): Promise<{ ok: true }> => {
    await requireAdmin(context);
    const { error } = await context.supabase
      .from("gsc_alert_subscribers")
      .update({ active: data.active })
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const listGscHistoryFn = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { limit?: number } | undefined) => ({
    limit: Math.min(100, Math.max(1, Number(data?.limit ?? 30))),
  }))
  .handler(async ({ data, context }): Promise<GscHistoryEntry[]> => {
    await requireAdmin(context);
    const { data: rows, error } = await context.supabase
      .from("gsc_alert_history")
      .select(
        "id, occurred_at, change_type, added_problems, resolved_problems, current_problems, verified, notified_count, notification_template",
      )
      .order("occurred_at", { ascending: false })
      .limit(data.limit);
    if (error) throw new Error(error.message);
    return (rows ?? []).map((r) => ({
      id: r.id as string,
      occurred_at: r.occurred_at as string,
      change_type: r.change_type as GscHistoryEntry["change_type"],
      added_problems: (r.added_problems as string[]) ?? [],
      resolved_problems: (r.resolved_problems as string[]) ?? [],
      current_problems: (r.current_problems as string[]) ?? [],
      verified: (r.verified as boolean | null) ?? null,
      notified_count: (r.notified_count as number) ?? 0,
      notification_template: (r.notification_template as string | null) ?? null,
    }));
  });

export interface CheckAndNotifyResult {
  ok: boolean;
  checkedAt: string;
  problems: string[];
  added: string[];
  resolved: string[];
  changed: boolean;
  notified: number;
  failed: Array<{ email: string; error: string }>;
  skipped?: string;
  error?: string;
}

async function sendBatch(
  emails: string[],
  templateName: "gsc-alert" | "gsc-resolved",
  hash: string,
  templateData: Record<string, unknown>,
): Promise<{ notified: number; failed: Array<{ email: string; error: string }> }> {
  const failed: Array<{ email: string; error: string }> = [];
  let notified = 0;
  for (const email of emails) {
    const res = await sendAppEmail({
      templateName,
      recipientEmail: email,
      idempotencyKey: `${templateName}-${hash}-${email}`,
      templateData,
    });
    if (res.ok) {
      notified++;
    } else {
      const msg =
        typeof res.body === "object" && res.body && "error" in res.body
          ? String((res.body as Record<string, unknown>).error)
          : `HTTP ${res.status}`;
      failed.push({ email, error: msg });
    }
  }
  return { notified, failed };
}

export const checkAndNotifyGscFn = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<CheckAndNotifyResult> => {
    await requireAdmin(context);

    const status = await fetchGscStatusFn();
    if ("error" in status) {
      return {
        ok: false,
        checkedAt: new Date().toISOString(),
        problems: [],
        added: [],
        resolved: [],
        changed: false,
        notified: 0,
        failed: [],
        error: status.error,
      };
    }

    const problems = [...status.problems].sort();
    const hash = await hashString(problems.join("|"));
    const checkedAt = status.fetchedAt;

    // Poprzedni stan
    const { data: state } = await context.supabase
      .from("gsc_alert_state")
      .select("last_problems, last_problems_hash")
      .eq("id", 1)
      .maybeSingle();

    const previousHash =
      (state as { last_problems_hash?: string } | null)?.last_problems_hash ?? null;
    const previousProblems = Array.isArray(
      (state as { last_problems?: unknown } | null)?.last_problems,
    )
      ? ((state as { last_problems: unknown[] }).last_problems as string[])
      : [];

    const prevSet = new Set(previousProblems);
    const curSet = new Set(problems);
    const added = problems.filter((p) => !prevSet.has(p));
    const resolved = previousProblems.filter((p) => !curSet.has(p));
    const changed = previousHash !== hash;

    // Aktualizuj snapshot stanu
    await context.supabase.from("gsc_alert_state").upsert({
      id: 1,
      last_problems: problems,
      last_problems_hash: hash,
      last_checked_at: checkedAt,
      updated_at: new Date().toISOString(),
    });

    if (!changed) {
      return {
        ok: true,
        checkedAt,
        problems,
        added: [],
        resolved: [],
        changed: false,
        notified: 0,
        failed: [],
        skipped: "Brak zmian w zestawie problemów.",
      };
    }

    // Pobierz subskrybentów
    const { data: subs, error: subsError } = await context.supabase
      .from("gsc_alert_subscribers")
      .select("email")
      .eq("active", true);
    if (subsError) {
      return {
        ok: false,
        checkedAt,
        problems,
        added,
        resolved,
        changed: true,
        notified: 0,
        failed: [],
        error: subsError.message,
      };
    }
    const emails = (subs ?? []).map((s) => (s as { email: string }).email);

    let totalNotified = 0;
    const allFailed: Array<{ email: string; error: string }> = [];
    const templatesUsed: string[] = [];

    if (emails.length > 0 && added.length > 0) {
      const r = await sendBatch(emails, "gsc-alert", `added-${hash}`, {
        site: status.site,
        problems: added,
        fetchedAt: checkedAt,
        panelUrl: PANEL_URL,
      });
      totalNotified += r.notified;
      allFailed.push(...r.failed);
      templatesUsed.push("gsc-alert");
    }
    if (emails.length > 0 && resolved.length > 0) {
      const r = await sendBatch(emails, "gsc-resolved", `resolved-${hash}`, {
        site: status.site,
        resolved,
        remaining: problems,
        fetchedAt: checkedAt,
        panelUrl: PANEL_URL,
      });
      totalNotified += r.notified;
      allFailed.push(...r.failed);
      templatesUsed.push("gsc-resolved");
    }

    // Wpis w historii
    const change_type: "added" | "resolved" | "mixed" =
      added.length > 0 && resolved.length > 0
        ? "mixed"
        : resolved.length > 0
          ? "resolved"
          : "added";

    await context.supabase.from("gsc_alert_history").insert({
      occurred_at: checkedAt,
      change_type,
      added_problems: added,
      resolved_problems: resolved,
      current_problems: problems,
      verified: status.verification.verified,
      notified_count: totalNotified,
      notification_template: templatesUsed.join(",") || null,
    });

    if (totalNotified > 0) {
      await context.supabase
        .from("gsc_alert_state")
        .update({ last_notified_at: new Date().toISOString() })
        .eq("id", 1);
    }

    return {
      ok: allFailed.length === 0,
      checkedAt,
      problems,
      added,
      resolved,
      changed: true,
      notified: totalNotified,
      failed: allFailed,
      skipped: emails.length === 0 ? "Brak aktywnych subskrybentów." : undefined,
    };
  });
