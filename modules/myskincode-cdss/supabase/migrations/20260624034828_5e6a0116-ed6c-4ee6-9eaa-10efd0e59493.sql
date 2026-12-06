DROP POLICY IF EXISTS training_cases_read ON public.skin_training_cases;
CREATE POLICY training_cases_read ON public.skin_training_cases
  FOR SELECT TO authenticated
  USING (created_by = auth.uid() OR public.has_role(auth.uid(), 'admin'));