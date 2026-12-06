
CREATE TABLE IF NOT EXISTS public.gsc_alert_history (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  occurred_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  change_type TEXT NOT NULL CHECK (change_type IN ('added','resolved','mixed','snapshot')),
  added_problems JSONB NOT NULL DEFAULT '[]'::jsonb,
  resolved_problems JSONB NOT NULL DEFAULT '[]'::jsonb,
  current_problems JSONB NOT NULL DEFAULT '[]'::jsonb,
  verified BOOLEAN,
  notified_count INT NOT NULL DEFAULT 0,
  notification_template TEXT
);

CREATE INDEX IF NOT EXISTS gsc_alert_history_occurred_at_idx
  ON public.gsc_alert_history (occurred_at DESC);

GRANT SELECT ON public.gsc_alert_history TO authenticated;
GRANT ALL ON public.gsc_alert_history TO service_role;

ALTER TABLE public.gsc_alert_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can read GSC alert history"
  ON public.gsc_alert_history FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));
