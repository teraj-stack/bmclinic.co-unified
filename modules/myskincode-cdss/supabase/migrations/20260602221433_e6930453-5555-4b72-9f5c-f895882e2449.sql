
-- Private per-user skin description documents
CREATE TABLE public.skin_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL,
  title text NOT NULL,
  description text,
  storage_path text NOT NULL,
  file_name text NOT NULL,
  mime_type text,
  size_bytes bigint,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.skin_documents TO authenticated;
GRANT ALL ON public.skin_documents TO service_role;

ALTER TABLE public.skin_documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY skin_documents_select_own ON public.skin_documents
  FOR SELECT TO authenticated USING (owner_id = auth.uid());
CREATE POLICY skin_documents_insert_own ON public.skin_documents
  FOR INSERT TO authenticated WITH CHECK (owner_id = auth.uid());
CREATE POLICY skin_documents_update_own ON public.skin_documents
  FOR UPDATE TO authenticated USING (owner_id = auth.uid()) WITH CHECK (owner_id = auth.uid());
CREATE POLICY skin_documents_delete_own ON public.skin_documents
  FOR DELETE TO authenticated USING (owner_id = auth.uid());

CREATE TRIGGER skin_documents_touch
  BEFORE UPDATE ON public.skin_documents
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

CREATE INDEX skin_documents_owner_created_idx
  ON public.skin_documents (owner_id, created_at DESC);

-- Storage policies on skin-docs bucket — owner folder is auth.uid()
CREATE POLICY "skin_docs_select_own"
  ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'skin-docs' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "skin_docs_insert_own"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'skin-docs' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "skin_docs_update_own"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'skin-docs' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "skin_docs_delete_own"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'skin-docs' AND auth.uid()::text = (storage.foldername(name))[1]);
