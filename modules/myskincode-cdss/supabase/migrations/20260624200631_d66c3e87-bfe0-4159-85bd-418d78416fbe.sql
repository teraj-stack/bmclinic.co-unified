CREATE TABLE public.security_audit_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  event_type text NOT NULL,
  severity text NOT NULL DEFAULT 'info',
  message text NOT NULL,
  rule_name text,
  method text,
  path text,
  client_identifier text,
  user_agent text,
  forwarded_for text,
  metadata jsonb
);

GRANT ALL ON public.security_audit_entries TO service_role;

ALTER TABLE public.security_audit_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can read security audit"
  ON public.security_audit_entries
  FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE INDEX idx_security_audit_created_at ON public.security_audit_entries (created_at DESC);
CREATE INDEX idx_security_audit_event_type ON public.security_audit_entries (event_type, created_at DESC);