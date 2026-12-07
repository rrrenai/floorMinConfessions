create table public.daily_entries (
  date_slug text primary key check (date_slug ~ '^(dec|jan)-[0-9]{2}$'),
  video_path text not null,
  spotify_url text,
  daily_question text not null,
  revealed_at timestamptz not null,
  owner_id uuid not null references auth.users (id)
);

alter table public.daily_entries enable row level security;
grant select on table public.daily_entries to authenticated;

create policy "Owners can read revealed daily entries"
on public.daily_entries
for select
to authenticated
using (
  owner_id = (select auth.uid())
  and revealed_at <= now()
);

insert into storage.buckets (id, name, public)
values ('daily-videos', 'daily-videos', false)
on conflict (id) do update set public = false;

create policy "Owners can read revealed daily videos"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'daily-videos'
  and exists (
    select 1
    from public.daily_entries
    where daily_entries.video_path = storage.objects.name
      and daily_entries.owner_id = (select auth.uid())
      and daily_entries.revealed_at <= now()
  )
);
