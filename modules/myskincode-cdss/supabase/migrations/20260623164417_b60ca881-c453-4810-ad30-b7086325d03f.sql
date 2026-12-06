
-- 1) email_send_log: zacieśnij polityki service_role do roli service_role
DROP POLICY IF EXISTS "Service role can insert send log" ON public.email_send_log;
DROP POLICY IF EXISTS "Service role can read send log" ON public.email_send_log;
DROP POLICY IF EXISTS "Service role can update send log" ON public.email_send_log;

CREATE POLICY "Service role can insert send log"
  ON public.email_send_log FOR INSERT TO service_role WITH CHECK (true);
CREATE POLICY "Service role can read send log"
  ON public.email_send_log FOR SELECT TO service_role USING (true);
CREATE POLICY "Service role can update send log"
  ON public.email_send_log FOR UPDATE TO service_role USING (true) WITH CHECK (true);

-- 2) suppressed_emails
DROP POLICY IF EXISTS "Service role can insert suppressed emails" ON public.suppressed_emails;
DROP POLICY IF EXISTS "Service role can read suppressed emails" ON public.suppressed_emails;

CREATE POLICY "Service role can insert suppressed emails"
  ON public.suppressed_emails FOR INSERT TO service_role WITH CHECK (true);
CREATE POLICY "Service role can read suppressed emails"
  ON public.suppressed_emails FOR SELECT TO service_role USING (true);

-- 3) email_send_state
DROP POLICY IF EXISTS "Service role can manage send state" ON public.email_send_state;
CREATE POLICY "Service role can manage send state"
  ON public.email_send_state FOR ALL TO service_role USING (true) WITH CHECK (true);

-- Admini mogą odczytać konfigurację wysyłki (read-only)
CREATE POLICY "Admins can read send state"
  ON public.email_send_state FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- 4) email_unsubscribe_tokens
DROP POLICY IF EXISTS "Service role can insert tokens" ON public.email_unsubscribe_tokens;
DROP POLICY IF EXISTS "Service role can mark tokens as used" ON public.email_unsubscribe_tokens;
DROP POLICY IF EXISTS "Service role can read tokens" ON public.email_unsubscribe_tokens;

CREATE POLICY "Service role can insert tokens"
  ON public.email_unsubscribe_tokens FOR INSERT TO service_role WITH CHECK (true);
CREATE POLICY "Service role can mark tokens as used"
  ON public.email_unsubscribe_tokens FOR UPDATE TO service_role USING (true) WITH CHECK (true);
CREATE POLICY "Service role can read tokens"
  ON public.email_unsubscribe_tokens FOR SELECT TO service_role USING (true);

-- 5) Grants — odbierz wszystko od anon/public, daj minimum potrzebne
REVOKE ALL ON public.email_send_log         FROM PUBLIC, anon;
REVOKE ALL ON public.suppressed_emails      FROM PUBLIC, anon;
REVOKE ALL ON public.email_send_state       FROM PUBLIC, anon;
REVOKE ALL ON public.email_unsubscribe_tokens FROM PUBLIC, anon;

-- authenticated: tylko to, co wynika z polityk admina
GRANT SELECT ON public.email_send_log    TO authenticated;
GRANT SELECT, DELETE ON public.suppressed_emails TO authenticated;
GRANT SELECT ON public.email_send_state  TO authenticated;
-- email_unsubscribe_tokens: brak uprawnień dla authenticated (obsługa tylko przez service_role / serwer)

-- service_role: pełna kontrola (i tak omija RLS, ale potrzebne dla Data API)
GRANT ALL ON public.email_send_log           TO service_role;
GRANT ALL ON public.suppressed_emails        TO service_role;
GRANT ALL ON public.email_send_state         TO service_role;
GRANT ALL ON public.email_unsubscribe_tokens TO service_role;

-- 6) FORCE RLS — nawet właściciel tabeli musi przejść przez polityki
ALTER TABLE public.email_send_log           FORCE ROW LEVEL SECURITY;
ALTER TABLE public.suppressed_emails        FORCE ROW LEVEL SECURITY;
ALTER TABLE public.email_send_state         FORCE ROW LEVEL SECURITY;
ALTER TABLE public.email_unsubscribe_tokens FORCE ROW LEVEL SECURITY;
