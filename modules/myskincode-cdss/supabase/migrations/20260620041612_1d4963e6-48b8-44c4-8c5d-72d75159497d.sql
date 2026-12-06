
CREATE TABLE public.skin_scan_diagnoses (
  id uuid primary key default gen_random_uuid(),
  scan_id uuid not null references public.skin_scans(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  symptoms jsonb,
  result jsonb,
  code text,
  phenotype text,
  created_at timestamptz not null default now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.skin_scan_diagnoses TO authenticated;
GRANT ALL ON public.skin_scan_diagnoses TO service_role;

ALTER TABLE public.skin_scan_diagnoses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own scan diagnoses"
  ON public.skin_scan_diagnoses FOR ALL
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX skin_scan_diagnoses_scan_idx
  ON public.skin_scan_diagnoses (scan_id, created_at DESC);
