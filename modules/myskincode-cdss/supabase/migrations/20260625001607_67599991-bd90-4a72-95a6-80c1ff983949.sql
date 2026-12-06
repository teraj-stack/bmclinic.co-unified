
CREATE TABLE IF NOT EXISTS public.gsc_alert_subscribers (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.gsc_alert_subscribers TO authenticated;
GRANT ALL ON public.gsc_alert_subscribers TO service_role;

ALTER TABLE public.gsc_alert_subscribers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can read GSC subscribers"
  ON public.gsc_alert_subscribers FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can insert GSC subscribers"
  ON public.gsc_alert_subscribers FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update GSC subscribers"
  ON public.gsc_alert_subscribers FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete GSC subscribers"
  ON public.gsc_alert_subscribers FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));


CREATE TABLE IF NOT EXISTS public.gsc_alert_state (
  id INT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  last_problems JSONB NOT NULL DEFAULT '[]'::jsonb,
  last_problems_hash TEXT,
  last_checked_at TIMESTAMPTZ,
  last_notified_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO public.gsc_alert_state (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

GRANT SELECT ON public.gsc_alert_state TO authenticated;
GRANT ALL ON public.gsc_alert_state TO service_role;

ALTER TABLE public.gsc_alert_state ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can read GSC alert state"
  ON public.gsc_alert_state FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));
