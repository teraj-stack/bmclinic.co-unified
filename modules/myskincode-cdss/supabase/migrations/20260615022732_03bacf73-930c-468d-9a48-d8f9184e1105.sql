DROP POLICY IF EXISTS "Operators read own samples; admin all" ON public.device_log_samples;

CREATE POLICY "Operators read own samples; admin all"
ON public.device_log_samples
FOR SELECT
TO authenticated
USING (
  auth.uid() = operator_id
  OR private.has_role(auth.uid(), 'admin'::app_role)
);