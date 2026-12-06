CREATE TABLE public.secret_pdf_audit_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  admin_check text NOT NULL CHECK (admin_check IN ('ok','forbidden','unknown')),
  bucket text NOT NULL,
  object_path text NOT NULL,
  success boolean NOT NULL DEFAULT false,
  error_code text,
  ip_address text,
  user_agent text
);

CREATE INDEX secret_pdf_audit_log_created_at_idx
  ON public.secret_pdf_audit_log (created_at DESC);
CREATE INDEX secret_pdf_audit_log_user_id_idx
  ON public.secret_pdf_audit_log (user_id);

GRANT SELECT ON public.secret_pdf_audit_log TO authenticated;
GRANT ALL ON public.secret_pdf_audit_log TO service_role;

ALTER TABLE public.secret_pdf_audit_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can read secret pdf audit log"
  ON public.secret_pdf_audit_log
  FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));
