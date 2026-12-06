
-- 1) Tighten SELECT policies

DROP POLICY IF EXISTS "Authenticated can read device brands" ON public.device_brands;
CREATE POLICY "Admins can read device brands"
  ON public.device_brands
  FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "protocols_read_all_auth" ON public.protocols;
CREATE POLICY "protocols_admin_read"
  ON public.protocols
  FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "eval_runs_read" ON public.skin_eval_runs;
CREATE POLICY "eval_runs_read_own_or_admin"
  ON public.skin_eval_runs
  FOR SELECT
  TO authenticated
  USING ((auth.uid() = created_by) OR public.has_role(auth.uid(), 'admin'::app_role));

-- 2) Add fixed search_path on functions missing it
ALTER FUNCTION public.delete_email(text, bigint) SET search_path = public, pgmq;
ALTER FUNCTION public.enqueue_email(text, jsonb) SET search_path = public, pgmq;
ALTER FUNCTION public.move_to_dlq(text, text, bigint, jsonb) SET search_path = public, pgmq;
ALTER FUNCTION public.read_email_batch(text, integer, integer) SET search_path = public, pgmq;

-- 3) Revoke EXECUTE on SECURITY DEFINER functions from anon/authenticated/PUBLIC.
--    These are called exclusively from trusted server code using the service role.
REVOKE ALL ON FUNCTION public.delete_email(text, bigint) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.enqueue_email(text, jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.move_to_dlq(text, text, bigint, jsonb) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.read_email_batch(text, integer, integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.email_queue_dispatch() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.email_queue_wake() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.get_email_dlq(integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.get_email_status(integer, integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.retry_email_dlq(text, bigint) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION public.delete_email(text, bigint) TO service_role;
GRANT EXECUTE ON FUNCTION public.enqueue_email(text, jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.move_to_dlq(text, text, bigint, jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.read_email_batch(text, integer, integer) TO service_role;
GRANT EXECUTE ON FUNCTION public.email_queue_dispatch() TO service_role;
GRANT EXECUTE ON FUNCTION public.email_queue_wake() TO service_role;
GRANT EXECUTE ON FUNCTION public.get_email_dlq(integer) TO service_role;
GRANT EXECUTE ON FUNCTION public.get_email_status(integer, integer) TO service_role;
GRANT EXECUTE ON FUNCTION public.retry_email_dlq(text, bigint) TO service_role;
GRANT EXECUTE ON FUNCTION public.handle_new_user() TO service_role;
