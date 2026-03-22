-- ============================================================
-- EPISODES
-- ============================================================
create table episodes (
  id text primary key,
  stage text not null default 'Ingest & Prep',
  deadline date,
  materials_ready boolean default false,
  blocked boolean default false,
  notes text default '',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============================================================
-- TASKS
-- ============================================================
create table tasks (
  id text primary key default gen_random_uuid()::text,
  episode_id text not null references episodes(id) on delete cascade,
  type text not null,
  owner_id text not null,
  date date not null,
  hours numeric(4,1) not null default 1,
  status text not null default 'לא התחיל'
    check (status in ('לא התחיל','בביצוע','חסום','הושלם')),
  notes text default '',
  actual_hours numeric(4,1) default 0,
  priority text default 'רגיל'
    check (priority in ('נמוך','רגיל','דחוף')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ============================================================
-- MATERIALS
-- ============================================================
create table materials (
  episode_id text not null references episodes(id) on delete cascade,
  material_type text not null,
  received boolean default false,
  received_date date,
  primary key (episode_id, material_type)
);

-- ============================================================
-- AUDIT LOG
-- ============================================================
create table audit_log (
  id bigint generated always as identity primary key,
  table_name text,
  record_id text,
  action text,
  changed_by text,
  changed_at timestamptz default now(),
  old_data jsonb,
  new_data jsonb
);

-- ============================================================
-- UPDATED_AT trigger
-- ============================================================
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger tasks_updated_at
  before update on tasks
  for each row execute function update_updated_at();

create trigger episodes_updated_at
  before update on episodes
  for each row execute function update_updated_at();

-- ============================================================
-- ENABLE REAL-TIME
-- ============================================================
alter publication supabase_realtime add table tasks;
alter publication supabase_realtime add table episodes;
alter publication supabase_realtime add table materials;

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
alter table episodes enable row level security;
alter table tasks enable row level security;
alter table materials enable row level security;

create policy "All authenticated users can read episodes"
  on episodes for select using (auth.role() = 'authenticated');
create policy "All authenticated users can modify episodes"
  on episodes for all using (auth.role() = 'authenticated');

create policy "All authenticated users can read tasks"
  on tasks for select using (auth.role() = 'authenticated');
create policy "All authenticated users can modify tasks"
  on tasks for all using (auth.role() = 'authenticated');

create policy "All authenticated users can read materials"
  on materials for select using (auth.role() = 'authenticated');
create policy "All authenticated users can modify materials"
  on materials for all using (auth.role() = 'authenticated');

-- ============================================================
-- SEED DATA
-- ============================================================
insert into episodes (id, stage, deadline, materials_ready, blocked) values
  ('S02E06', 'הושלם',           '2025-03-14', true,  false),
  ('S02E07', 'Subtitles',       '2025-03-20', true,  false),
  ('S02E08', 'Offline Editing', '2025-03-25', true,  false),
  ('S02E09', 'Ingest & Prep',   '2025-03-28', false, false),
  ('S02E10', 'Trailer',         '2025-03-30', true,  false),
  ('S02E11', 'Ingest & Prep',   '2025-04-04', false, false)
on conflict (id) do nothing;
