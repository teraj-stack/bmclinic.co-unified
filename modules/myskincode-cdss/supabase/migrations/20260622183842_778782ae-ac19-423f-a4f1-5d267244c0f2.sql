-- 1. pgvector
create extension if not exists vector;

-- 2. Enum statusu przypadku
do $$
begin
  if not exists (select 1 from pg_type where typname = 'skin_case_status') then
    create type public.skin_case_status as enum ('draft', 'validated', 'gold');
  end if;
end$$;

-- 3. Tabela przypadków treningowych
create table if not exists public.skin_training_cases (
  id uuid primary key default gen_random_uuid(),
  created_by uuid not null references auth.users(id) on delete cascade,
  title text,
  status public.skin_case_status not null default 'draft',
  fitzpatrick smallint check (fitzpatrick between 1 and 6),
  location text,
  main_problem text,
  symptoms jsonb not null default '[]'::jsonb,
  duration_days integer,
  prior_treatments text,
  contraindications jsonb not null default '[]'::jsonb,
  meds jsonb not null default '[]'::jsonb,
  age smallint,
  sex text check (sex in ('F','M','X')),
  season text check (season in ('spring','summer','autumn','winter')),
  free_text text,
  gold_plan jsonb,
  source_visit_id uuid references public.visits(id) on delete set null,
  scan_ids uuid[] not null default '{}',
  is_few_shot_example boolean not null default false,
  embedding vector(1536),
  embedding_text text,
  embedding_model text,
  embedded_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

grant select, insert, update, delete on public.skin_training_cases to authenticated;
grant all on public.skin_training_cases to service_role;

alter table public.skin_training_cases enable row level security;

create policy "training_cases_read" on public.skin_training_cases
  for select to authenticated using (true);
create policy "training_cases_insert" on public.skin_training_cases
  for insert to authenticated with check (auth.uid() = created_by);
create policy "training_cases_update" on public.skin_training_cases
  for update to authenticated using (true) with check (true);
create policy "training_cases_delete" on public.skin_training_cases
  for delete to authenticated using (true);

create index if not exists skin_training_cases_status_idx on public.skin_training_cases(status);
create index if not exists skin_training_cases_created_at_idx on public.skin_training_cases(created_at desc);
create index if not exists skin_training_cases_few_shot_idx on public.skin_training_cases(is_few_shot_example) where is_few_shot_example;
create index if not exists skin_training_cases_embedding_idx
  on public.skin_training_cases using hnsw (embedding vector_cosine_ops);

create trigger skin_training_cases_touch
  before update on public.skin_training_cases
  for each row execute function public.touch_updated_at();

-- 4. Uruchomienia ewaluacji
create table if not exists public.skin_eval_runs (
  id uuid primary key default gen_random_uuid(),
  created_by uuid not null references auth.users(id) on delete cascade,
  prompt_version text,
  model text,
  notes text,
  status text not null default 'pending' check (status in ('pending','running','completed','failed')),
  case_count integer not null default 0,
  done_count integer not null default 0,
  avg_score numeric,
  avg_device_jaccard numeric,
  avg_param_match numeric,
  avg_order_tau numeric,
  started_at timestamptz,
  finished_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

grant select, insert, update, delete on public.skin_eval_runs to authenticated;
grant all on public.skin_eval_runs to service_role;

alter table public.skin_eval_runs enable row level security;

create policy "eval_runs_read" on public.skin_eval_runs
  for select to authenticated using (true);
create policy "eval_runs_insert" on public.skin_eval_runs
  for insert to authenticated with check (auth.uid() = created_by);
create policy "eval_runs_update" on public.skin_eval_runs
  for update to authenticated using (true) with check (true);
create policy "eval_runs_delete" on public.skin_eval_runs
  for delete to authenticated using (true);

create index if not exists skin_eval_runs_created_at_idx on public.skin_eval_runs(created_at desc);

create trigger skin_eval_runs_touch
  before update on public.skin_eval_runs
  for each row execute function public.touch_updated_at();

-- 5. Wyniki per przypadek
create table if not exists public.skin_eval_results (
  id uuid primary key default gen_random_uuid(),
  run_id uuid not null references public.skin_eval_runs(id) on delete cascade,
  case_id uuid not null references public.skin_training_cases(id) on delete cascade,
  generated_plan jsonb,
  gold_plan_snapshot jsonb,
  device_jaccard numeric,
  param_match numeric,
  order_tau numeric,
  score numeric,
  diff jsonb,
  error text,
  created_at timestamptz not null default now()
);

grant select, insert, update, delete on public.skin_eval_results to authenticated;
grant all on public.skin_eval_results to service_role;

alter table public.skin_eval_results enable row level security;

create policy "eval_results_read" on public.skin_eval_results
  for select to authenticated using (true);
create policy "eval_results_insert" on public.skin_eval_results
  for insert to authenticated with check (true);
create policy "eval_results_update" on public.skin_eval_results
  for update to authenticated using (true) with check (true);
create policy "eval_results_delete" on public.skin_eval_results
  for delete to authenticated using (true);

create index if not exists skin_eval_results_run_idx on public.skin_eval_results(run_id);
create index if not exists skin_eval_results_case_idx on public.skin_eval_results(case_id);

-- 6. Funkcja wyszukiwania podobnych przypadków (RAG retrieval)
create or replace function public.match_skin_training_cases(
  query_embedding vector(1536),
  match_count integer default 5,
  only_gold boolean default true,
  min_similarity numeric default 0.0
)
returns table (
  id uuid,
  title text,
  status public.skin_case_status,
  fitzpatrick smallint,
  location text,
  main_problem text,
  symptoms jsonb,
  free_text text,
  gold_plan jsonb,
  similarity numeric
)
language sql
stable
security invoker
set search_path = public
as $$
  select
    c.id,
    c.title,
    c.status,
    c.fitzpatrick,
    c.location,
    c.main_problem,
    c.symptoms,
    c.free_text,
    c.gold_plan,
    (1 - (c.embedding <=> query_embedding))::numeric as similarity
  from public.skin_training_cases c
  where c.embedding is not null
    and (not only_gold or c.status = 'gold')
    and (1 - (c.embedding <=> query_embedding)) >= min_similarity
  order by c.embedding <=> query_embedding
  limit greatest(1, least(match_count, 50));
$$;

grant execute on function public.match_skin_training_cases(vector, integer, boolean, numeric) to authenticated, service_role;