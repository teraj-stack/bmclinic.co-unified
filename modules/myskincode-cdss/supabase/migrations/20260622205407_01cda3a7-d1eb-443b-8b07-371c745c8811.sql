
CREATE TABLE public.client_error_reports (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  fingerprint TEXT NOT NULL,
  message TEXT NOT NULL,
  stack TEXT,
  source TEXT,
  route TEXT,
  user_agent TEXT,
  release TEXT,
  user_id UUID,
  occurrences INTEGER NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'new',
  first_seen_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_seen_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT client_error_reports_status_check CHECK (status IN ('new','resolved','ignored'))
);

CREATE UNIQUE INDEX client_error_reports_fingerprint_idx ON public.client_error_reports(fingerprint);
CREATE INDEX client_error_reports_last_seen_idx ON public.client_error_reports(last_seen_at DESC);
CREATE INDEX client_error_reports_status_idx ON public.client_error_reports(status);

GRANT SELECT, UPDATE ON public.client_error_reports TO authenticated;
GRANT ALL ON public.client_error_reports TO service_role;

ALTER TABLE public.client_error_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view all client errors"
  ON public.client_error_reports FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update client errors"
  ON public.client_error_reports FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
