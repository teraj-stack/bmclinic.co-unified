-- 1. Restrict skin_training_cases status promotion to admins only
DROP POLICY IF EXISTS "training_cases_insert" ON public.skin_training_cases;
CREATE POLICY "training_cases_insert"
  ON public.skin_training_cases
  FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = created_by
    AND (status = 'draft'::public.skin_case_status OR public.has_role(auth.uid(), 'admin'::public.app_role))
  );

DROP POLICY IF EXISTS "training_cases_update" ON public.skin_training_cases;
CREATE POLICY "training_cases_update"
  ON public.skin_training_cases
  FOR UPDATE
  TO authenticated
  USING (
    public.has_role(auth.uid(), 'admin'::public.app_role)
    OR (auth.uid() = created_by AND status = 'draft'::public.skin_case_status)
  )
  WITH CHECK (
    public.has_role(auth.uid(), 'admin'::public.app_role)
    OR (auth.uid() = created_by AND status = 'draft'::public.skin_case_status)
  );

-- 2. Pin image_path and report_path on skin_analysis_sessions to the caller's own prefix
DROP POLICY IF EXISTS "Users insert their own skin analysis sessions" ON public.skin_analysis_sessions;
CREATE POLICY "Users insert their own skin analysis sessions"
  ON public.skin_analysis_sessions
  FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = user_id
    AND (
      image_path IS NULL
      OR (image_path LIKE (auth.uid()::text || '/%') AND position('..' in image_path) = 0)
    )
    AND (
      report_path IS NULL
      OR (report_path LIKE (auth.uid()::text || '/%') AND position('..' in report_path) = 0)
    )
  );

DROP POLICY IF EXISTS "Users update their own skin analysis sessions" ON public.skin_analysis_sessions;
CREATE POLICY "Users update their own skin analysis sessions"
  ON public.skin_analysis_sessions
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (
    auth.uid() = user_id
    AND (
      image_path IS NULL
      OR (image_path LIKE (auth.uid()::text || '/%') AND position('..' in image_path) = 0)
    )
    AND (
      report_path IS NULL
      OR (report_path LIKE (auth.uid()::text || '/%') AND position('..' in report_path) = 0)
    )
  );

-- 3. Route skin_analysis_sessions deletion through server function so stored PDF/image files are removed with the row
DROP POLICY IF EXISTS "Users delete their own skin analysis sessions" ON public.skin_analysis_sessions;