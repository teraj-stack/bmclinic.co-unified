
-- 1. msc_sessions
CREATE TABLE public.msc_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visit_id uuid NOT NULL REFERENCES public.visits(id) ON DELETE CASCADE,
  operator_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL DEFAULT 'Sesja MSC',
  notes text,
  profile_overrides jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX msc_sessions_visit_idx ON public.msc_sessions(visit_id, created_at DESC);
CREATE INDEX msc_sessions_operator_idx ON public.msc_sessions(operator_id, created_at DESC);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.msc_sessions TO authenticated;
GRANT ALL ON public.msc_sessions TO service_role;

ALTER TABLE public.msc_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "msc_sessions_select_own_or_admin" ON public.msc_sessions
  FOR SELECT TO authenticated
  USING (operator_id = auth.uid() OR public.has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "msc_sessions_insert_self" ON public.msc_sessions
  FOR INSERT TO authenticated
  WITH CHECK (operator_id = auth.uid());

CREATE POLICY "msc_sessions_update_own_or_admin" ON public.msc_sessions
  FOR UPDATE TO authenticated
  USING (operator_id = auth.uid() OR public.has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "msc_sessions_delete_own_or_admin" ON public.msc_sessions
  FOR DELETE TO authenticated
  USING (operator_id = auth.uid() OR public.has_role(auth.uid(), 'admin'::app_role));

CREATE TRIGGER msc_sessions_touch_updated_at
  BEFORE UPDATE ON public.msc_sessions
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- 2. msc_step_statuses
CREATE TABLE public.msc_step_statuses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid NOT NULL REFERENCES public.msc_sessions(id) ON DELETE CASCADE,
  step_id text NOT NULL,
  y numeric,
  sharpness numeric,
  contrast numeric,
  clipping numeric,
  motion_peak numeric,
  taken_at timestamptz,
  photo_path text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (session_id, step_id)
);

CREATE INDEX msc_step_statuses_session_idx ON public.msc_step_statuses(session_id);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.msc_step_statuses TO authenticated;
GRANT ALL ON public.msc_step_statuses TO service_role;

ALTER TABLE public.msc_step_statuses ENABLE ROW LEVEL SECURITY;

-- Helper przez join
CREATE POLICY "msc_step_statuses_select_via_session" ON public.msc_step_statuses
  FOR SELECT TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.msc_sessions s
    WHERE s.id = session_id
      AND (s.operator_id = auth.uid() OR public.has_role(auth.uid(), 'admin'::app_role))
  ));

CREATE POLICY "msc_step_statuses_insert_via_session" ON public.msc_step_statuses
  FOR INSERT TO authenticated
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.msc_sessions s
    WHERE s.id = session_id AND s.operator_id = auth.uid()
  ));

CREATE POLICY "msc_step_statuses_update_via_session" ON public.msc_step_statuses
  FOR UPDATE TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.msc_sessions s
    WHERE s.id = session_id
      AND (s.operator_id = auth.uid() OR public.has_role(auth.uid(), 'admin'::app_role))
  ));

CREATE POLICY "msc_step_statuses_delete_via_session" ON public.msc_step_statuses
  FOR DELETE TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.msc_sessions s
    WHERE s.id = session_id
      AND (s.operator_id = auth.uid() OR public.has_role(auth.uid(), 'admin'::app_role))
  ));

CREATE TRIGGER msc_step_statuses_touch_updated_at
  BEFORE UPDATE ON public.msc_step_statuses
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- 3. Storage policies for skin-scans bucket — path: msc/{session_id}/...
CREATE POLICY "msc_scans_select_via_session"
  ON storage.objects FOR SELECT TO authenticated
  USING (
    bucket_id = 'skin-scans'
    AND (storage.foldername(name))[1] = 'msc'
    AND EXISTS (
      SELECT 1 FROM public.msc_sessions s
      WHERE s.id::text = (storage.foldername(name))[2]
        AND (s.operator_id = auth.uid() OR public.has_role(auth.uid(), 'admin'::app_role))
    )
  );

CREATE POLICY "msc_scans_insert_via_session"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'skin-scans'
    AND (storage.foldername(name))[1] = 'msc'
    AND EXISTS (
      SELECT 1 FROM public.msc_sessions s
      WHERE s.id::text = (storage.foldername(name))[2]
        AND s.operator_id = auth.uid()
    )
  );

CREATE POLICY "msc_scans_update_via_session"
  ON storage.objects FOR UPDATE TO authenticated
  USING (
    bucket_id = 'skin-scans'
    AND (storage.foldername(name))[1] = 'msc'
    AND EXISTS (
      SELECT 1 FROM public.msc_sessions s
      WHERE s.id::text = (storage.foldername(name))[2]
        AND s.operator_id = auth.uid()
    )
  );

CREATE POLICY "msc_scans_delete_via_session"
  ON storage.objects FOR DELETE TO authenticated
  USING (
    bucket_id = 'skin-scans'
    AND (storage.foldername(name))[1] = 'msc'
    AND EXISTS (
      SELECT 1 FROM public.msc_sessions s
      WHERE s.id::text = (storage.foldername(name))[2]
        AND s.operator_id = auth.uid()
    )
  );
