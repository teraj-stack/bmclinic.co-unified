
CREATE TABLE public.skin_analysis_sessions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  status TEXT NOT NULL CHECK (status IN ('completed','failed','rejected_photo_quality')),
  source TEXT NOT NULL,
  image_path TEXT,
  image_mime TEXT,
  image_size_bytes INTEGER,
  input_meta JSONB NOT NULL DEFAULT '{}'::jsonb,
  analysis JSONB,
  error_message TEXT,
  llm_provider TEXT,
  llm_model TEXT,
  llm_tier TEXT,
  photo_quality_score INTEGER,
  photo_quality_status TEXT,
  photo_quality_issues JSONB,
  total_latency_ms INTEGER,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX skin_analysis_sessions_user_created_idx
  ON public.skin_analysis_sessions (user_id, created_at DESC);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.skin_analysis_sessions TO authenticated;
GRANT ALL ON public.skin_analysis_sessions TO service_role;

ALTER TABLE public.skin_analysis_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users read their own skin analysis sessions"
  ON public.skin_analysis_sessions
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Users insert their own skin analysis sessions"
  ON public.skin_analysis_sessions
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users update their own skin analysis sessions"
  ON public.skin_analysis_sessions
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users delete their own skin analysis sessions"
  ON public.skin_analysis_sessions
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE TRIGGER skin_analysis_sessions_touch_updated_at
  BEFORE UPDATE ON public.skin_analysis_sessions
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
