-- painamlao: shared recommendations.
-- Paste all of this into Supabase > SQL Editor > Run. It is safe to run again.
--
-- Visitors can: read recommendations you approved, and send new ones or a report.
-- Visitors cannot: approve, change or delete anything, or see what is still waiting.
-- You approve in Table Editor > recommendations: tick "approved".

create table if not exists public.recommendations (
  id         bigint generated always as identity primary key,
  approved   boolean not null default false,
  created_at timestamptz not null default now(),
  person     text not null check (person ~ '^[a-z0-9-]{3,40}$'),           -- same id = same driver, guide or shop
  name       text not null check (char_length(name) between 1 and 80),
  category   text not null check (category in ('drive','guide','stay','food','craft','help')),
  province   smallint not null check (province between 0 and 17),
  phone      text not null default '' check (phone ~ '^[0-9+ ()-]{0,30}$'),
  whatsapp   text not null default '' check (whatsapp ~ '^[0-9+ ()-]{0,30}$'),
  other      text not null default '' check (char_length(other) <= 160),
  praise     text not null default '' check (char_length(praise) <= 400),
  tags       smallint[] not null default '{}' check (cardinality(tags) <= 7 and tags <@ array[0,1,2,3,4,5,6]::smallint[]),
  by_name    text not null default '' check (char_length(by_name) <= 40),
  consent    boolean not null check (consent),
  check (praise <> '' or cardinality(tags) > 0),
  check (phone <> '' or whatsapp <> '' or other <> '')
);

create table if not exists public.reports (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  person     text not null check (person ~ '^[a-z0-9-]{3,40}$'),
  reason     text not null check (reason in ('wrong','remove','bad')),
  note       text not null default '' check (char_length(note) <= 300)
);

-- lock both tables, then open only what visitors need
alter table public.recommendations enable row level security;
alter table public.reports enable row level security;
revoke all on public.recommendations, public.reports from anon, authenticated;
grant select on public.recommendations to anon;
grant insert (person,name,category,province,phone,whatsapp,other,praise,tags,by_name,consent) on public.recommendations to anon;
grant insert (person,reason,note) on public.reports to anon;

drop policy if exists "read approved" on public.recommendations;
create policy "read approved" on public.recommendations for select to anon using (approved);
drop policy if exists "send for review" on public.recommendations;
create policy "send for review" on public.recommendations for insert to anon with check (not approved and consent);
drop policy if exists "send a report" on public.reports;
create policy "send a report" on public.reports for insert to anon with check (true);

-- slow down spam: at most 20 new rows in 10 minutes, and 500 waiting in total
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
create or replace function private.slow_down() returns trigger language plpgsql security definer set search_path = '' as $$
declare recent int; waiting int := 0;
begin
  if tg_table_name = 'recommendations' then
    select count(*) into recent from public.recommendations where created_at > now() - interval '10 minutes';
    select count(*) into waiting from public.recommendations where not approved;
  else
    select count(*) into recent from public.reports where created_at > now() - interval '10 minutes';
  end if;
  if recent >= 20 or waiting >= 500 then
    raise exception 'too many right now' using errcode = 'PT429';
  end if;
  return new;
end $$;
revoke all on function private.slow_down() from public, anon, authenticated;
drop trigger if exists slow_down on public.recommendations;
create trigger slow_down before insert on public.recommendations for each row execute function private.slow_down();
drop trigger if exists slow_down on public.reports;
create trigger slow_down before insert on public.reports for each row execute function private.slow_down();

create index if not exists recommendations_recent on public.recommendations (created_at);
