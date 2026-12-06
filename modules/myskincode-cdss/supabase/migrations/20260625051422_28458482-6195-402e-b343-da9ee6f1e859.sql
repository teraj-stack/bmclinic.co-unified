-- Add admin SELECT policies for three tables that had RLS enabled but no policies.
-- Writes are handled exclusively by service_role (edge/server fns), so we don't
-- add INSERT/UPDATE/DELETE policies here. Admin needs SELECT for diagnostics /
-- audit lists in the admin UI.

-- consultation_shares: public share-token reads happen via SECURITY DEFINER RPCs
-- (server-side), so we don't expose any anon SELECT here. Admin can read all.
CREATE POLICY "Admins can view consultation shares"
  ON public.consultation_shares
  FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- patient_qualification_intakes: contains medical PII. Admin-only read.
CREATE POLICY "Admins can view patient qualification intakes"
  ON public.patient_qualification_intakes
  FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- photo_quality_audit_entries: internal audit log. Admin-only read.
CREATE POLICY "Admins can view photo quality audit entries"
  ON public.photo_quality_audit_entries
  FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Ensure Data API GRANTs exist for authenticated (SELECT) and service_role (ALL).
GRANT SELECT ON public.consultation_shares TO authenticated;
GRANT ALL ON public.consultation_shares TO service_role;

GRANT SELECT ON public.patient_qualification_intakes TO authenticated;
GRANT ALL ON public.patient_qualification_intakes TO service_role;

GRANT SELECT ON public.photo_quality_audit_entries TO authenticated;
GRANT ALL ON public.photo_quality_audit_entries TO service_role;