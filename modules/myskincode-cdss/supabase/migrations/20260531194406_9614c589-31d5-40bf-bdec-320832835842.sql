
-- 1. Roles
create type public.app_role as enum ('admin', 'operator');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  center text,
  email text,
  created_at timestamptz not null default now()
);
grant select, insert, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = _user_id and role = _role
  )
$$;

-- profiles policies
create policy "profiles_select_own" on public.profiles
  for select to authenticated using (id = auth.uid());
create policy "profiles_select_admin" on public.profiles
  for select to authenticated using (public.has_role(auth.uid(), 'admin'));
create policy "profiles_insert_own" on public.profiles
  for insert to authenticated with check (id = auth.uid());
create policy "profiles_update_own" on public.profiles
  for update to authenticated using (id = auth.uid());
create policy "profiles_update_admin" on public.profiles
  for update to authenticated using (public.has_role(auth.uid(), 'admin'));

-- user_roles policies
create policy "user_roles_select_own" on public.user_roles
  for select to authenticated using (user_id = auth.uid());
create policy "user_roles_select_admin" on public.user_roles
  for select to authenticated using (public.has_role(auth.uid(), 'admin'));
create policy "user_roles_admin_all" on public.user_roles
  for all to authenticated
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));

-- Trigger: create profile + bootstrap first user as admin
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  is_first boolean;
begin
  insert into public.profiles (id, email, full_name, center)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.raw_user_meta_data->>'center', '')
  );

  select not exists(select 1 from public.user_roles where role = 'admin') into is_first;

  if is_first then
    insert into public.user_roles(user_id, role) values (new.id, 'admin');
  else
    insert into public.user_roles(user_id, role) values (new.id, 'operator');
  end if;

  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- 2. Protocols
create table public.protocols (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  sequence jsonb not null default '[]'::jsonb,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update, delete on public.protocols to authenticated;
grant all on public.protocols to service_role;
alter table public.protocols enable row level security;

create policy "protocols_read_all_auth" on public.protocols
  for select to authenticated using (true);
create policy "protocols_admin_insert" on public.protocols
  for insert to authenticated with check (public.has_role(auth.uid(), 'admin'));
create policy "protocols_admin_update" on public.protocols
  for update to authenticated using (public.has_role(auth.uid(), 'admin'));
create policy "protocols_admin_delete" on public.protocols
  for delete to authenticated using (public.has_role(auth.uid(), 'admin'));

create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;

create trigger protocols_touch_updated_at
before update on public.protocols
for each row execute function public.touch_updated_at();

-- 3. Visits
create table public.visits (
  id uuid primary key default gen_random_uuid(),
  operator_id uuid references auth.users(id) on delete set null not null,
  protocol_id uuid references public.protocols(id) on delete set null,
  client_name text not null,
  client_notes text,
  parameters jsonb not null default '{}'::jsonb,
  reaction_immediate jsonb,
  reaction_10min jsonb,
  reaction_20min jsonb,
  created_at timestamptz not null default now()
);
grant select, insert, update, delete on public.visits to authenticated;
grant all on public.visits to service_role;
alter table public.visits enable row level security;

create policy "visits_select_own_or_admin" on public.visits
  for select to authenticated
  using (operator_id = auth.uid() or public.has_role(auth.uid(), 'admin'));
create policy "visits_insert_self" on public.visits
  for insert to authenticated with check (operator_id = auth.uid());
create policy "visits_update_own_or_admin" on public.visits
  for update to authenticated
  using (operator_id = auth.uid() or public.has_role(auth.uid(), 'admin'));
create policy "visits_delete_admin" on public.visits
  for delete to authenticated using (public.has_role(auth.uid(), 'admin'));

create index visits_operator_idx on public.visits(operator_id, created_at desc);
create index visits_protocol_idx on public.visits(protocol_id);
