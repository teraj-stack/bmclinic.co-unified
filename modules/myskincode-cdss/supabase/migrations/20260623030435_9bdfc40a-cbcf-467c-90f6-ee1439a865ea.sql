-- 1. Enum rodzaju urządzenia
DO $$ BEGIN
  CREATE TYPE public.device_kind AS ENUM ('cl300', 'pico', 'plasma');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- 2. Wpisy historii ustawień
CREATE TABLE public.device_settings_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  visit_id uuid REFERENCES public.visits(id) ON DELETE SET NULL,
  device_kind public.device_kind NOT NULL,
  device_label text,
  params jsonb NOT NULL DEFAULT '{}'::jsonb,
  description text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.device_settings_entries TO authenticated;
GRANT ALL ON public.device_settings_entries TO service_role;

ALTER TABLE public.device_settings_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users see own device settings entries"
  ON public.device_settings_entries FOR SELECT TO authenticated
  USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Users insert own device settings entries"
  ON public.device_settings_entries FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users update own device settings entries"
  ON public.device_settings_entries FOR UPDATE TO authenticated
  USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'))
  WITH CHECK (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Users delete own device settings entries"
  ON public.device_settings_entries FOR DELETE TO authenticated
  USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));

CREATE INDEX device_settings_entries_user_idx ON public.device_settings_entries(user_id, created_at DESC);
CREATE INDEX device_settings_entries_visit_idx ON public.device_settings_entries(visit_id) WHERE visit_id IS NOT NULL;

CREATE TRIGGER touch_device_settings_entries
  BEFORE UPDATE ON public.device_settings_entries
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- 3. Zdjęcia powiązane z wpisem
CREATE TABLE public.device_settings_photos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  entry_id uuid NOT NULL REFERENCES public.device_settings_entries(id) ON DELETE CASCADE,
  -- Źródło A: upload do storage device-settings-photos
  storage_path text,
  -- Źródło B: referencja do istniejącego zdjęcia wizyty (wskazuje wizytę + indeks/path)
  visit_photo_ref jsonb,
  caption text,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT device_settings_photos_source_chk
    CHECK ((storage_path IS NOT NULL) OR (visit_photo_ref IS NOT NULL))
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.device_settings_photos TO authenticated;
GRANT ALL ON public.device_settings_photos TO service_role;

ALTER TABLE public.device_settings_photos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users see photos of own entries"
  ON public.device_settings_photos FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.device_settings_entries e
      WHERE e.id = entry_id
        AND (e.user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'))
    )
  );

CREATE POLICY "Users insert photos for own entries"
  ON public.device_settings_photos FOR INSERT TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.device_settings_entries e
      WHERE e.id = entry_id AND e.user_id = auth.uid()
    )
  );

CREATE POLICY "Users update photos of own entries"
  ON public.device_settings_photos FOR UPDATE TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.device_settings_entries e
      WHERE e.id = entry_id
        AND (e.user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'))
    )
  );

CREATE POLICY "Users delete photos of own entries"
  ON public.device_settings_photos FOR DELETE TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.device_settings_entries e
      WHERE e.id = entry_id
        AND (e.user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'))
    )
  );

CREATE INDEX device_settings_photos_entry_idx ON public.device_settings_photos(entry_id, sort_order);
