ALTER TABLE public.skin_analysis_sessions
  ADD COLUMN IF NOT EXISTS report_path text,
  ADD COLUMN IF NOT EXISTS report_generated_at timestamptz;

-- Storage policies for skin-analysis-reports bucket.
-- Files are stored at "<user_id>/<session_id>.pdf"; first path segment is the owner.
DROP POLICY IF EXISTS "skin_reports_owner_select" ON storage.objects;
CREATE POLICY "skin_reports_owner_select"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'skin-analysis-reports'
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

DROP POLICY IF EXISTS "skin_reports_service_all" ON storage.objects;
CREATE POLICY "skin_reports_service_all"
  ON storage.objects FOR ALL
  TO service_role
  USING (bucket_id = 'skin-analysis-reports')
  WITH CHECK (bucket_id = 'skin-analysis-reports');