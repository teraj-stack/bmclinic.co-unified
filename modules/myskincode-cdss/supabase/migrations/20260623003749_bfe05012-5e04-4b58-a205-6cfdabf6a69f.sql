CREATE TABLE public.skin_dermatoscopy_photos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  scan_id uuid NOT NULL REFERENCES public.skin_scans(id) ON DELETE CASCADE,
  image_path text NOT NULL,
  thumb_path text,
  light text,
  note text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_skin_dermatoscopy_photos_scan ON public.skin_dermatoscopy_photos(scan_id);
CREATE INDEX idx_skin_dermatoscopy_photos_user ON public.skin_dermatoscopy_photos(user_id);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.skin_dermatoscopy_photos TO authenticated;
GRANT ALL ON public.skin_dermatoscopy_photos TO service_role;

ALTER TABLE public.skin_dermatoscopy_photos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "own select" ON public.skin_dermatoscopy_photos
  FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "own insert" ON public.skin_dermatoscopy_photos
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "own update" ON public.skin_dermatoscopy_photos
  FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "own delete" ON public.skin_dermatoscopy_photos
  FOR DELETE TO authenticated USING (auth.uid() = user_id);