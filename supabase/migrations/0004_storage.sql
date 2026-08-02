-- =============================================================================
-- MUSICAL — 0004_storage.sql
-- Storage buckets and object-level policies.
--
-- Buckets:
--   * gallery — public images used across the website & admin media library.
--   * media   — general uploads (admin media library).
--   * avatars — admin avatars.
--   * proofs  — payment proof uploads submitted by visitors.
-- =============================================================================

begin;

insert into storage.buckets (id, name, public)
values
  ('gallery', 'gallery', true),
  ('media', 'media', true),
  ('avatars', 'avatars', true),
  ('proofs', 'proofs', false)
on conflict (id) do nothing;

-- -----------------------------------------------------------------------------
-- gallery
-- -----------------------------------------------------------------------------
create policy "Public read gallery bucket" on storage.objects
  for select to anon using (bucket_id = 'gallery');

create policy "Admin write gallery bucket" on storage.objects
  for all to authenticated using (bucket_id = 'gallery') with check (bucket_id = 'gallery');

-- -----------------------------------------------------------------------------
-- media
-- -----------------------------------------------------------------------------
create policy "Public read media bucket" on storage.objects
  for select to anon using (bucket_id = 'media');

create policy "Admin write media bucket" on storage.objects
  for all to authenticated using (bucket_id = 'media') with check (bucket_id = 'media');

-- -----------------------------------------------------------------------------
-- avatars
-- -----------------------------------------------------------------------------
create policy "Public read avatars bucket" on storage.objects
  for select to anon using (bucket_id = 'avatars');

create policy "Admin write avatars bucket" on storage.objects
  for all to authenticated using (bucket_id = 'avatars') with check (bucket_id = 'avatars');

-- -----------------------------------------------------------------------------
-- proofs (private)
-- -----------------------------------------------------------------------------
-- Visitors can upload proof files but never list, read, or overwrite them.
create policy "Visitors can upload proofs" on storage.objects
  for insert to anon with check (bucket_id = 'proofs');

create policy "Admins can manage proofs" on storage.objects
  for all to authenticated using (bucket_id = 'proofs') with check (bucket_id = 'proofs');

commit;
