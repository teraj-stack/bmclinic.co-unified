
CREATE TABLE public.skin_scans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  image_path text not null,
  raw_width int,
  raw_height int,
  crop_x numeric,
  crop_y numeric,
  crop_width numeric,
  crop_height numeric,
  zoom numeric,
  rotation numeric,
  symptoms jsonb,
  result jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.skin_scans TO authenticated;
GRANT ALL ON public.skin_scans TO service_role;

ALTER TABLE public.skin_scans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own skin_scans"
  ON public.skin_scans FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE TRIGGER skin_scans_touch BEFORE UPDATE ON public.skin_scans
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- Storage policies: users access only files under their uid prefix
CREATE POLICY "skin-scans read own"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'skin-scans' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "skin-scans insert own"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'skin-scans' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "skin-scans delete own"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'skin-scans' AND auth.uid()::text = (storage.foldername(name))[1]);
