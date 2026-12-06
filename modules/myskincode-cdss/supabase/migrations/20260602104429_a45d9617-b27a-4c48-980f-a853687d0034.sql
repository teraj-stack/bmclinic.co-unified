-- 1) user_roles: replace ALL policy with explicit per-command admin policies
DROP POLICY IF EXISTS user_roles_admin_all ON public.user_roles;

CREATE POLICY user_roles_admin_insert
ON public.user_roles
FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY user_roles_admin_update
ON public.user_roles
FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'::app_role))
WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY user_roles_admin_delete
ON public.user_roles
FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'::app_role));

-- 2) visit-photos: add UPDATE policy mirroring the existing ownership check
CREATE POLICY visit_photos_update
ON storage.objects
FOR UPDATE
TO authenticated
USING (bucket_id = 'visit-photos' AND public.can_access_visit_photo(name))
WITH CHECK (bucket_id = 'visit-photos' AND public.can_access_visit_photo(name));
