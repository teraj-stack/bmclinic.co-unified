
-- SEO daily snapshots table
CREATE TABLE public.seo_daily_snapshots (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  snapshot_date DATE NOT NULL DEFAULT CURRENT_DATE,
  keyword TEXT NOT NULL,
  database_code TEXT NOT NULL DEFAULT 'pl',
  search_volume INTEGER,
  cpc NUMERIC(10,4),
  competition NUMERIC(4,3),
  difficulty NUMERIC(5,2),
  raw JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (snapshot_date, keyword, database_code)
);

CREATE INDEX idx_seo_snap_date ON public.seo_daily_snapshots (snapshot_date DESC);
CREATE INDEX idx_seo_snap_keyword ON public.seo_daily_snapshots (keyword, snapshot_date DESC);

GRANT SELECT ON public.seo_daily_snapshots TO authenticated;
GRANT ALL ON public.seo_daily_snapshots TO service_role;

ALTER TABLE public.seo_daily_snapshots ENABLE ROW LEVEL SECURITY;

-- Admins can view snapshots
CREATE POLICY "Admins can view SEO snapshots"
  ON public.seo_daily_snapshots FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- SEO report run log
CREATE TABLE public.seo_report_runs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  run_date DATE NOT NULL DEFAULT CURRENT_DATE,
  keywords_count INTEGER NOT NULL DEFAULT 0,
  keywords_failed INTEGER NOT NULL DEFAULT 0,
  email_sent BOOLEAN NOT NULL DEFAULT false,
  email_recipient TEXT,
  duration_ms INTEGER,
  error_message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT ON public.seo_report_runs TO authenticated;
GRANT ALL ON public.seo_report_runs TO service_role;

ALTER TABLE public.seo_report_runs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view SEO run history"
  ON public.seo_report_runs FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));
