-- Admin read access to email_send_log
CREATE POLICY "Admins can read email send log"
  ON public.email_send_log
  FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Admin read + delete access to suppressed_emails
CREATE POLICY "Admins can read suppressed emails"
  ON public.suppressed_emails
  FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete suppressed emails"
  ON public.suppressed_emails
  FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Authenticated users can submit their own client error reports
CREATE POLICY "Users can insert their own client error reports"
  ON public.client_error_reports
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id IS NULL OR user_id = auth.uid());
