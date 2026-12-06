
insert into storage.buckets (id, name, public)
values ('visit-photos', 'visit-photos', false)
on conflict (id) do nothing;

-- Helper: czy bieżący użytkownik ma dostęp do wizyty wskazanej przez folder (pierwszy segment ścieżki to visit_id)
create or replace function public.can_access_visit_photo(_object_name text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.visits v
    where v.id::text = split_part(_object_name, '/', 1)
      and (v.operator_id = auth.uid() or public.has_role(auth.uid(), 'admin'))
  )
$$;

create policy "visit_photos_select"
on storage.objects for select
to authenticated
using (bucket_id = 'visit-photos' and public.can_access_visit_photo(name));

create policy "visit_photos_insert"
on storage.objects for insert
to authenticated
with check (bucket_id = 'visit-photos' and public.can_access_visit_photo(name));

create policy "visit_photos_delete"
on storage.objects for delete
to authenticated
using (bucket_id = 'visit-photos' and public.can_access_visit_photo(name));
