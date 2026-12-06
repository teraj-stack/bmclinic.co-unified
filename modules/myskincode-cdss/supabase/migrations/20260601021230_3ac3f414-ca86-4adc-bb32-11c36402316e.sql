
revoke execute on function public.can_access_visit_photo(text) from public, anon;
grant execute on function public.can_access_visit_photo(text) to authenticated;
