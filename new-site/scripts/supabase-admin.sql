-- Run once in the Supabase SQL editor, AFTER scripts/supabase-reviews.sql.
-- 1. Replace YOUR-ADMIN-EMAIL below with the email of the admin login you create
--    (Dashboard > Authentication > Users > Add user > "Create new user", tick "Auto confirm user").
-- 2. Run the whole script.
--
-- Result: the public can submit reviews (always saved as pending) and read approved ones.
-- Only the admin login can see the email column, approve, reject or delete.
-- NOTE: this replaces every existing policy on public.feedbacks, so the old site's admin page stops working.

create table if not exists public.admins (email text primary key);
alter table public.admins enable row level security;
insert into public.admins (email) values ('YOUR-ADMIN-EMAIL') on conflict do nothing;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.admins where email = (auth.jwt() ->> 'email')) $$;
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

alter table public.feedbacks enable row level security;
do $$ declare r record; begin
  for r in select policyname from pg_policies where schemaname = 'public' and tablename = 'feedbacks' loop
    execute format('drop policy %I on public.feedbacks', r.policyname);
  end loop;
end $$;

create policy "anyone can submit a pending review" on public.feedbacks
  for insert to anon, authenticated with check (status = 'pending');
create policy "anyone can read approved reviews" on public.feedbacks
  for select to anon, authenticated using (status = 'approved');
create policy "admin can read everything" on public.feedbacks
  for select to authenticated using (public.is_admin());
create policy "admin can update" on public.feedbacks
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin can delete" on public.feedbacks
  for delete to authenticated using (public.is_admin());

-- Visitors never get the email column, even on approved rows.
revoke all on public.feedbacks from anon;
grant insert on public.feedbacks to anon;
grant select (id, display_name, role, rating, comment, avatar, status, timestamp) on public.feedbacks to anon;
grant select, update, delete, insert on public.feedbacks to authenticated;
