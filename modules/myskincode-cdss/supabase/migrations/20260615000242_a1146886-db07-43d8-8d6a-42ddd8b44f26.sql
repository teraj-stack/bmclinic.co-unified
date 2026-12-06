DROP POLICY IF EXISTS visit_photos_insert ON storage.objects;
DROP POLICY IF EXISTS visit_photos_update ON storage.objects;

CREATE POLICY visit_photos_insert ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'visit-photos'
    AND private.can_access_visit_photo(name)
    AND lower((metadata ->> 'mimetype')) = ANY (ARRAY[
      'image/jpeg','image/png','image/webp','image/avif','image/heic','image/heif'
    ])
  );

CREATE POLICY visit_photos_update ON storage.objects
  FOR UPDATE TO authenticated
  USING (
    bucket_id = 'visit-photos'
    AND private.can_access_visit_photo(name)
  )
  WITH CHECK (
    bucket_id = 'visit-photos'
    AND private.can_access_visit_photo(name)
    AND lower((metadata ->> 'mimetype')) = ANY (ARRAY[
      'image/jpeg','image/png','image/webp','image/avif','image/heic','image/heif'
    ])
  );