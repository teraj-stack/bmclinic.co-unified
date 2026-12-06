DROP POLICY IF EXISTS eval_results_read ON public.skin_eval_results;
CREATE POLICY eval_results_read ON public.skin_eval_results
  FOR SELECT TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.skin_eval_runs r
    WHERE r.id = skin_eval_results.run_id
      AND (r.created_by = auth.uid() OR public.has_role(auth.uid(), 'admin'))
  ));