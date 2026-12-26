-- Run once in the Supabase SQL editor. It only adds columns to the existing feedbacks table.
-- Reviews from the new site are inserted as status = 'pending' and appear on the site once an admin sets them to 'approved'.

alter table public.feedbacks
  add column if not exists display_name text,
  add column if not exists role text,
  add column if not exists avatar text;

-- Length limits for new rows (existing rows are not checked).
alter table public.feedbacks
  add constraint feedbacks_display_name_len check (display_name is null or char_length(display_name) <= 60) not valid,
  add constraint feedbacks_role_len check (role is null or char_length(role) <= 80) not valid,
  add constraint feedbacks_comment_len check (comment is null or char_length(comment) <= 800) not valid;
