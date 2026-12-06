insert into public.user_roles (user_id, role)
values ('e08fa973-d233-439d-b668-3513d9e8a1c5', 'admin')
on conflict (user_id, role) do nothing;