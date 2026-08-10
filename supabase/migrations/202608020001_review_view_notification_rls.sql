-- Apply this migration through the Supabase CLI or SQL Editor.
-- All *_id values in these tables are auth.users UUIDs, so auth.uid() is
-- the only identity used by the client-side policies below.

alter table public.recipe_reviews enable row level security;
alter table public.recipe_views enable row level security;
alter table public.notifications enable row level security;

drop policy if exists "Authenticated users can read recipe reviews" on public.recipe_reviews;
drop policy if exists "Users can create their own recipe reviews" on public.recipe_reviews;
drop policy if exists "Users can update their own recipe reviews" on public.recipe_reviews;
drop policy if exists "Users can delete their own recipe reviews" on public.recipe_reviews;

create policy "Authenticated users can read recipe reviews"
on public.recipe_reviews for select to authenticated using (true);

create policy "Users can create their own recipe reviews"
on public.recipe_reviews for insert to authenticated
with check (auth.uid() = user_id);

create policy "Users can update their own recipe reviews"
on public.recipe_reviews for update to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users can delete their own recipe reviews"
on public.recipe_reviews for delete to authenticated
using (auth.uid() = user_id);

drop policy if exists "Users can read their own recipe views" on public.recipe_views;
drop policy if exists "Users can create their own recipe views" on public.recipe_views;

create policy "Users can read their own recipe views"
on public.recipe_views for select to authenticated
using (auth.uid() = user_id);

create policy "Users can create their own recipe views"
on public.recipe_views for insert to authenticated
with check (auth.uid() = user_id);

-- Recipe summaries are owned by the recipe creator. This narrowly scoped
-- function lets authenticated users refresh review totals without permission
-- to edit another user's recipe content.
create or replace function public.refresh_recipe_review_summary(target_recipe_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.recipes
  set
    rating = coalesce(
      (select round(avg(rating)::numeric, 1) from public.recipe_reviews where recipe_id = target_recipe_id),
      0
    ),
    comments_count = (select count(*)::integer from public.recipe_reviews where recipe_id = target_recipe_id)
  where id = target_recipe_id;
end;
$$;

revoke all on function public.refresh_recipe_review_summary(uuid) from public;
grant execute on function public.refresh_recipe_review_summary(uuid) to authenticated;

-- Make the new RPC visible to Supabase/PostgREST immediately.
notify pgrst, 'reload schema';

drop policy if exists "Recipients can read notifications" on public.notifications;
drop policy if exists "Authenticated users can send notifications" on public.notifications;
drop policy if exists "Recipients can mark notifications read" on public.notifications;
drop policy if exists "Recipients can delete notifications" on public.notifications;

create policy "Recipients can read notifications"
on public.notifications for select to authenticated
using (auth.uid() = receiver_id);

create policy "Authenticated users can send notifications"
on public.notifications for insert to authenticated
with check (auth.uid() = sender_id and receiver_id <> sender_id);

create policy "Recipients can mark notifications read"
on public.notifications for update to authenticated
using (auth.uid() = receiver_id)
with check (auth.uid() = receiver_id);

create policy "Recipients can delete notifications"
on public.notifications for delete to authenticated
using (auth.uid() = receiver_id);

-- Enable instant badge/list updates for recipients. The conditional block is
-- safe when notifications is already in the publication.
do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'notifications'
  ) then
    alter publication supabase_realtime add table public.notifications;
  end if;
end;
$$;

-- Users profile: allow read/update own row (fixes profile save 406/RLS errors).
alter table public.users enable row level security;

alter table public.users
  add column if not exists bio text,
  add column if not exists location text;

drop policy if exists "Users can read own profile" on public.users;
drop policy if exists "Users can update own profile" on public.users;
drop policy if exists "Public can read user profiles" on public.users;

create policy "Public can read user profiles"
on public.users for select
using (true);

create policy "Users can update own profile"
on public.users for update
to authenticated
using (auth.uid() = auth_user_id)
with check (auth.uid() = auth_user_id);

notify pgrst, 'reload schema';
