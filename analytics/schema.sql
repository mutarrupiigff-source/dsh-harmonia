-- Run once in a dedicated Supabase project. Only the Edge Function may call these RPCs.
create schema if not exists harmonia;
revoke all on schema harmonia from public, anon, authenticated;
grant usage on schema harmonia to service_role;
create table harmonia.visits (
  day date not null default (now() at time zone 'Asia/Shanghai')::date,
  visit uuid not null,
  visitor uuid not null,
  source text not null check (source in ('huafen','github','unfold','direct','other')),
  bits smallint not null check (bits between 1 and 255 and bits & 1 = 1),
  test boolean not null,
  primary key(day,visit,test)
);
alter table harmonia.visits enable row level security;
revoke all on harmonia.visits from public,anon,authenticated;
grant select, insert, update on harmonia.visits to service_role;

create function public.record_showroom(v uuid, u uuid, src text, flags integer, qa boolean)
returns void language sql security invoker set search_path = '' as $$
  insert into harmonia.visits as old (visit,visitor,source,bits,test)
  values (v,u,src,flags,qa)
  on conflict(day,visit,test) do update set bits = old.bits | excluded.bits
    where old.visitor = excluded.visitor and old.source = excluded.source
      and (old.bits | excluded.bits) <> old.bits;
$$;
revoke execute on function public.record_showroom from public,anon,authenticated;
grant execute on function public.record_showroom to service_role;

create function public.showroom_report(span integer, qa boolean)
returns jsonb language sql stable security invoker set search_path = '' as $$
  with bounds as (
    select (now() at time zone 'Asia/Shanghai')::date as today
  ), results as (
    select coalesce(day::text,'total') as date, coalesce(source,'all') as src,
      count(*) as sessions, count(distinct visitor) as visitors,
      count(distinct visitor) filter(where bits & 2 <> 0) as opened,
      count(distinct visitor) filter(where bits & 4 <> 0) as hands,
      count(distinct visitor) filter(where bits & 8 <> 0) as download,
      count(distinct visitor) filter(where bits & 16 <> 0) as github,
      count(distinct visitor) filter(where bits & 32 <> 0) as after_download,
      count(distinct visitor) filter(where bits & 64 <> 0) as after_github,
      count(distinct visitor) filter(where bits & 96 <> 0) as after_either,
      count(distinct visitor) filter(where bits & 128 <> 0) as referred
    from harmonia.visits cross join bounds
    where test = qa and day between today - least(greatest(span,1),30) + 1 and today
    group by grouping sets ((),(source),(day),(day,source))
  )
  select jsonb_build_object('asof', now(), 'rows', jsonb_agg(results)) from results;
$$;
revoke execute on function public.showroom_report from public,anon,authenticated;
grant execute on function public.showroom_report to service_role;

create extension if not exists pg_cron;
select cron.schedule('purge-showroom', '5 16 * * *',
  $job$delete from harmonia.visits
  where day < (now() at time zone 'Asia/Shanghai')::date - (case when test then 0 else 29 end)$job$);
