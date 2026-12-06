DROP POLICY IF EXISTS "Public can read device log samples" ON public.device_log_samples;
REVOKE SELECT ON public.device_log_samples FROM anon;