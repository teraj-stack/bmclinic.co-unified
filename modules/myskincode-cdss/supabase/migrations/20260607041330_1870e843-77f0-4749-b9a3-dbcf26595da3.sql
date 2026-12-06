
CREATE TABLE public.pdf_error_reports (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  source TEXT NOT NULL DEFAULT 'vascular-plan-pdf',
  code TEXT,
  context JSONB NOT NULL DEFAULT '{}'::jsonb,
  error_name TEXT,
  error_message TEXT,
  error_stack TEXT,
  stage TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.pdf_error_reports TO authenticated;
GRANT ALL ON public.pdf_error_reports TO service_role;

ALTER TABLE public.pdf_error_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users insert own pdf error reports"
  ON public.pdf_error_reports
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users read own pdf error reports"
  ON public.pdf_error_reports
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));

CREATE INDEX pdf_error_reports_user_created_idx
  ON public.pdf_error_reports (user_id, created_at DESC);
