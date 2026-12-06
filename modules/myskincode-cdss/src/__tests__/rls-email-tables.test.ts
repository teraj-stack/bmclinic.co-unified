/**
 * Testy RLS dla tabel e-mailowych (email_send_log, suppressed_emails).
 *
 * Idą przez prawdziwy Data API (PostgREST) — tak samo jak frontend i edge —
 * więc weryfikują nie tylko polityki, ale i GRANT-y.
 *
 * Macierz przypadków:
 *
 *   role            | email_send_log              | suppressed_emails
 *   ----------------+-----------------------------+----------------------------
 *   anon            | SELECT denied, INSERT denied| SELECT denied, INSERT denied
 *   authenticated   | SELECT 0 rows (RLS filtruje)| SELECT 0 rows, INSERT denied
 *   admin (auth)    | SELECT >=0 (skip bez logowania)
 *   service_role    | SELECT + INSERT ok          | SELECT + INSERT ok
 *
 * `authenticated (user/admin)` i `service_role` są SKIPOWANE w CI gdy brak
 * odpowiednich credentiali — anon path jest najważniejszy (publiczna
 * powierzchnia ataku) i biegnie zawsze.
 */
import { describe, it, expect } from "vitest";
import { createClient } from "@supabase/supabase-js";

const URL = process.env.VITE_SUPABASE_URL ?? process.env.SUPABASE_URL;
const ANON = process.env.VITE_SUPABASE_PUBLISHABLE_KEY ?? process.env.SUPABASE_PUBLISHABLE_KEY;
const SERVICE = process.env.SUPABASE_SERVICE_ROLE_KEY;
const TEST_EMAIL = process.env.RLS_TEST_USER_EMAIL;
const TEST_PASS = process.env.RLS_TEST_USER_PASSWORD;
const ADMIN_EMAIL = process.env.RLS_TEST_ADMIN_EMAIL;
const ADMIN_PASS = process.env.RLS_TEST_ADMIN_PASSWORD;

const hasAnon = Boolean(URL && ANON);
const hasService = Boolean(URL && SERVICE);
const hasUser = Boolean(URL && ANON && TEST_EMAIL && TEST_PASS);
const hasAdmin = Boolean(URL && ANON && ADMIN_EMAIL && ADMIN_PASS);

const describeAnon = hasAnon ? describe : describe.skip;
const describeUser = hasUser ? describe : describe.skip;
const describeAdmin = hasAdmin ? describe : describe.skip;
const describeSvc = hasService ? describe : describe.skip;

/**
 * Akceptowany "deny" — błąd RLS/GRANT zwracany przez PostgREST.
 * Status 401/403 albo Postgres SQLSTATE 42501.
 */
function expectDenied(err: { code?: string; message?: string } | null): void {
  expect(err, "oczekiwano blokady RLS/GRANT, dostalismy null").not.toBeNull();
  const code = err?.code ?? "";
  const msg = (err?.message ?? "").toLowerCase();
  const denied =
    code === "42501" ||
    code === "PGRST301" ||
    code === "PGRST302" ||
    msg.includes("permission denied") ||
    msg.includes("row-level security") ||
    msg.includes("violates row-level security");
  expect(denied, `nieoczekiwany blad: ${code} ${msg}`).toBe(true);
}

describeAnon("RLS / anon (publishable key, brak sesji)", () => {
  const supabase = createClient(URL!, ANON!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  it("anon: SELECT email_send_log -> denied", async () => {
    const { error, data } = await supabase.from("email_send_log").select("id").limit(1);
    // Albo wprost denied, albo pusta lista — obie odpowiedzi są bezpieczne.
    if (error) expectDenied(error);
    else expect(data ?? []).toEqual([]);
  });

  it("anon: INSERT email_send_log -> denied", async () => {
    const { error } = await supabase.from("email_send_log").insert({
      template_name: "rls-test",
      recipient_email: "anon@example.com",
      status: "pending",
    });
    expectDenied(error);
  });

  it("anon: SELECT suppressed_emails -> denied", async () => {
    const { error, data } = await supabase.from("suppressed_emails").select("id").limit(1);
    if (error) expectDenied(error);
    else expect(data ?? []).toEqual([]);
  });

  it("anon: INSERT suppressed_emails -> denied", async () => {
    const { error } = await supabase.from("suppressed_emails").insert({
      email: "anon@example.com",
      reason: "rls-test",
    });
    expectDenied(error);
  });
});

describeUser("RLS / authenticated user (bez roli admin)", () => {
  it("user: SELECT email_send_log -> 0 wierszy lub denied", async () => {
    const supabase = createClient(URL!, ANON!, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const signIn = await supabase.auth.signInWithPassword({
      email: TEST_EMAIL!,
      password: TEST_PASS!,
    });
    expect(signIn.error, signIn.error?.message).toBeNull();

    const { error, data } = await supabase.from("email_send_log").select("id").limit(1);
    if (error) expectDenied(error);
    else expect(data ?? []).toEqual([]);

    const { error: insErr } = await supabase.from("email_send_log").insert({
      template_name: "rls-test",
      recipient_email: "user@example.com",
      status: "pending",
    });
    expectDenied(insErr);

    const { error: supErr } = await supabase.from("suppressed_emails").insert({
      email: "user@example.com",
      reason: "rls-test",
    });
    expectDenied(supErr);

    await supabase.auth.signOut();
  });
});

describeSvc("RLS / service_role (bypass RLS, weryfikujemy GRANT-y)", () => {
  const supabase = createClient(URL!, SERVICE!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  it("service_role: SELECT email_send_log -> ok", async () => {
    const { error } = await supabase.from("email_send_log").select("id").limit(1);
    expect(error, error?.message).toBeNull();
  });

  it("service_role: INSERT email_send_log -> ok", async () => {
    const { data, error } = await supabase
      .from("email_send_log")
      .insert({
        template_name: "rls-test-svc",
        recipient_email: `svc-${Date.now()}@example.com`,
        status: "pending",
      })
      .select("id")
      .single();
    expect(error, error?.message).toBeNull();
    if (data?.id) await supabase.from("email_send_log").delete().eq("id", data.id);
  });

  it("service_role: SELECT + INSERT suppressed_emails -> ok", async () => {
    const email = `svc-${Date.now()}@example.com`;
    const ins = await supabase
      .from("suppressed_emails")
      .insert({ email, reason: "bounce" })
      .select("id")
      .single();
    expect(ins.error, ins.error?.message).toBeNull();

    const sel = await supabase.from("suppressed_emails").select("id").eq("email", email);
    expect(sel.error, sel.error?.message).toBeNull();
    expect((sel.data ?? []).length).toBeGreaterThan(0);

    if (ins.data?.id) await supabase.from("suppressed_emails").delete().eq("id", ins.data.id);
  });
});

/**
 * Admin (zalogowany user z rolą 'admin' w public.user_roles).
 *
 * Skipowane w CI dopóki nie podasz RLS_TEST_ADMIN_EMAIL / RLS_TEST_ADMIN_PASSWORD.
 * Pilnuje, że polityki nie są ani za szerokie (np. INSERT/UPDATE na logach z
 * poziomu UI), ani za wąskie (admin musi widzieć read-only stan kolejki).
 *
 * Macierz dla admina (po hardening migration):
 *
 *   tabela                    | SELECT | INSERT | UPDATE | DELETE
 *   --------------------------+--------+--------+--------+--------
 *   email_send_log            |  YES   |  NO    |  NO    |  NO
 *   email_send_state          |  YES   |  NO    |  NO    |  NO
 *   suppressed_emails         |  YES   |  NO    |  NO    |  YES
 *   email_unsubscribe_tokens  |  NO    |  NO    |  NO    |  NO   (tylko serwer)
 */
describeAdmin("RLS / authenticated admin", () => {
  async function signedInAdmin() {
    const supabase = createClient(URL!, ANON!, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const signIn = await supabase.auth.signInWithPassword({
      email: ADMIN_EMAIL!,
      password: ADMIN_PASS!,
    });
    expect(signIn.error, signIn.error?.message).toBeNull();
    // Sanity: ten user faktycznie ma rolę admin.
    const { data: isAdmin, error: rpcErr } = await supabase.rpc("has_role", {
      _user_id: signIn.data.user!.id,
      _role: "admin",
    });
    expect(rpcErr, rpcErr?.message).toBeNull();
    expect(isAdmin, "konto RLS_TEST_ADMIN_EMAIL nie ma roli admin w user_roles").toBe(true);
    return supabase;
  }

  it("admin: SELECT email_send_state -> ok (read-only stan kolejki)", async () => {
    const supabase = await signedInAdmin();
    const { error } = await supabase.from("email_send_state").select("*").limit(5);
    expect(error, error?.message).toBeNull();
    await supabase.auth.signOut();
  });

  it("admin: SELECT email_send_log -> ok", async () => {
    const supabase = await signedInAdmin();
    const { error } = await supabase.from("email_send_log").select("id,status").limit(5);
    expect(error, error?.message).toBeNull();
    await supabase.auth.signOut();
  });

  it("admin: SELECT suppressed_emails -> ok", async () => {
    const supabase = await signedInAdmin();
    const { error } = await supabase.from("suppressed_emails").select("id,email,reason").limit(5);
    expect(error, error?.message).toBeNull();
    await supabase.auth.signOut();
  });

  it("admin: INSERT email_send_log -> denied (tylko service_role pisze)", async () => {
    const supabase = await signedInAdmin();
    const { error } = await supabase.from("email_send_log").insert({
      template_name: "rls-admin",
      recipient_email: "admin@example.com",
      status: "pending",
    });
    expectDenied(error);
    await supabase.auth.signOut();
  });

  it("admin: UPDATE email_send_log -> denied", async () => {
    const supabase = await signedInAdmin();
    const { error } = await supabase
      .from("email_send_log")
      .update({ status: "sent" })
      .neq("id", "00000000-0000-0000-0000-000000000000");
    expectDenied(error);
    await supabase.auth.signOut();
  });

  it("admin: INSERT suppressed_emails -> denied", async () => {
    const supabase = await signedInAdmin();
    const { error } = await supabase.from("suppressed_emails").insert({
      email: "admin-insert@example.com",
      reason: "bounce",
    });
    expectDenied(error);
    await supabase.auth.signOut();
  });

  it("admin: UPDATE email_send_state -> denied (tylko SELECT)", async () => {
    const supabase = await signedInAdmin();
    const { error } = await supabase
      .from("email_send_state")
      .update({ batch_size: 999 })
      .eq("id", 1);
    expectDenied(error);
    await supabase.auth.signOut();
  });

  it("admin: SELECT email_unsubscribe_tokens -> denied (brak polityki i GRANT-a)", async () => {
    const supabase = await signedInAdmin();
    const { error, data } = await supabase
      .from("email_unsubscribe_tokens")
      .select("id")
      .limit(1);
    // Albo wprost deny, albo pusty wynik (RLS zwraca 0 wierszy).
    if (error) expectDenied(error);
    else expect(data ?? []).toEqual([]);
    await supabase.auth.signOut();
  });

  it("admin: DELETE suppressed_emails -> ok (polityka jawnie pozwala)", async () => {
    // Najpierw seed przez service_role (admin nie ma INSERT-a tutaj).
    if (!hasService) {
      // Bez SERVICE nie wstawimy rekordu testowego — sprawdź samą semantykę DELETE
      // (powinno przejść bez błędu, nawet jeśli nic nie usunie).
      const supabase = await signedInAdmin();
      const { error } = await supabase
        .from("suppressed_emails")
        .delete()
        .eq("email", `nonexistent-${Date.now()}@example.com`);
      expect(error, error?.message).toBeNull();
      await supabase.auth.signOut();
      return;
    }
    const svc = createClient(URL!, SERVICE!, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const email = `admin-del-${Date.now()}@example.com`;
    const ins = await svc
      .from("suppressed_emails")
      .insert({ email, reason: "bounce" })
      .select("id")
      .single();
    expect(ins.error, ins.error?.message).toBeNull();

    const supabase = await signedInAdmin();
    const del = await supabase.from("suppressed_emails").delete().eq("email", email);
    expect(del.error, del.error?.message).toBeNull();
    await supabase.auth.signOut();
  });
});
