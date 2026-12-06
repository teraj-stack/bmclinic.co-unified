CREATE POLICY "Operators read own samples; admin all"
ON public.device_log_samples
FOR SELECT
TO authenticated
USING (auth.uid() = operator_id OR public.has_role(auth.uid(), 'admin'::public.app_role));