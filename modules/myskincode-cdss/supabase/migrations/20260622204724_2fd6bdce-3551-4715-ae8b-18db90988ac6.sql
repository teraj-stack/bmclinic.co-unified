-- skin_training_cases
DROP POLICY IF EXISTS "training_cases_update" ON public.skin_training_cases;
DROP POLICY IF EXISTS "training_cases_delete" ON public.skin_training_cases;
CREATE POLICY "training_cases_update" ON public.skin_training_cases
  FOR UPDATE TO authenticated
  USING (auth.uid() = created_by OR public.has_role(auth.uid(), 'admin'))
  WITH CHECK (auth.uid() = created_by OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "training_cases_delete" ON public.skin_training_cases
  FOR DELETE TO authenticated
  USING (auth.uid() = created_by OR public.has_role(auth.uid(), 'admin'));

-- skin_eval_runs
DROP POLICY IF EXISTS "eval_runs_update" ON public.skin_eval_runs;
DROP POLICY IF EXISTS "eval_runs_delete" ON public.skin_eval_runs;
CREATE POLICY "eval_runs_update" ON public.skin_eval_runs
  FOR UPDATE TO authenticated
  USING (auth.uid() = created_by OR public.has_role(auth.uid(), 'admin'))
  WITH CHECK (auth.uid() = created_by OR public.has_role(auth.uid(), 'admin'));
CREATE POLICY "eval_runs_delete" ON public.skin_eval_runs
  FOR DELETE TO authenticated
  USING (auth.uid() = created_by OR public.has_role(auth.uid(), 'admin'));

-- skin_eval_results: restrict via parent run ownership
DROP POLICY IF EXISTS "eval_results_update" ON public.skin_eval_results;
DROP POLICY IF EXISTS "eval_results_delete" ON public.skin_eval_results;
DROP POLICY IF EXISTS "eval_results_insert" ON public.skin_eval_results;
CREATE POLICY "eval_results_insert" ON public.skin_eval_results
  FOR INSERT TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.skin_eval_runs r
      WHERE r.id = run_id
        AND (r.created_by = auth.uid() OR public.has_role(auth.uid(), 'admin'))
    )
  );
CREATE POLICY "eval_results_update" ON public.skin_eval_results
  FOR UPDATE TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.skin_eval_runs r
      WHERE r.id = run_id
        AND (r.created_by = auth.uid() OR public.has_role(auth.uid(), 'admin'))
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.skin_eval_runs r
      WHERE r.id = run_id
        AND (r.created_by = auth.uid() OR public.has_role(auth.uid(), 'admin'))
    )
  );
CREATE POLICY "eval_results_delete" ON public.skin_eval_results
  FOR DELETE TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.skin_eval_runs r
      WHERE r.id = run_id
        AND (r.created_by = auth.uid() OR public.has_role(auth.uid(), 'admin'))
    )
  );