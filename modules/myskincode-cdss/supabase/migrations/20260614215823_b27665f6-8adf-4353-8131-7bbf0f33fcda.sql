DROP POLICY IF EXISTS skin_docs_insert_own ON storage.objects;
DROP POLICY IF EXISTS skin_docs_update_own ON storage.objects;

CREATE POLICY skin_docs_insert_own ON storage.objects
FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'skin-docs'
  AND (auth.uid())::text = (storage.foldername(name))[1]
  AND lower((metadata ->> 'mimetype')) = ANY (ARRAY[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain',
    'text/markdown',
    'image/png',
    'image/jpeg',
    'image/webp',
    'image/heic',
    'image/heif'
  ])
);

CREATE POLICY skin_docs_update_own ON storage.objects
FOR UPDATE TO authenticated
USING (
  bucket_id = 'skin-docs'
  AND (auth.uid())::text = (storage.foldername(name))[1]
)
WITH CHECK (
  bucket_id = 'skin-docs'
  AND (auth.uid())::text = (storage.foldername(name))[1]
  AND lower((metadata ->> 'mimetype')) = ANY (ARRAY[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain',
    'text/markdown',
    'image/png',
    'image/jpeg',
    'image/webp',
    'image/heic',
    'image/heif'
  ])
);