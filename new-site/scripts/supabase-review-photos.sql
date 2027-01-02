-- Optional but recommended. Run once in the Supabase SQL editor.
-- Lets the avatar column hold either a built-in avatar name (for example 'teal')
-- or a small photo uploaded on the review form (a JPEG data URL, at most 60,000 characters).
-- Anything else is rejected for new rows.

alter table public.feedbacks
  drop constraint if exists feedbacks_avatar_format;

alter table public.feedbacks
  add constraint feedbacks_avatar_format check (
    avatar is null
    or (avatar ~ '^[a-z]{2,20}$')
    or (char_length(avatar) <= 60000 and avatar ~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$')
  ) not valid;
