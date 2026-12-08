create table public.daily_entries (
  date_slug text primary key check (date_slug ~ '^(dec|jan)-[0-9]{2}$'),
  -- Store a Google Drive share URL; the file must allow anyone with the link.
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
