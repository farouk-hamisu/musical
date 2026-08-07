-- =============================================================================
-- MUSICAL — 0006_booking_document_buckets.sql
-- Additional storage buckets used by the frontend submission forms:
--   * documents      — booking attachments uploaded by visitors.
--   * payment-proofs — payment proof uploads (donations & fan card orders).
-- =============================================================================

begin;

insert into storage.buckets (id, name, public)
values
  ('documents', 'documents', false),
  ('payment-proofs', 'payment-proofs', false)
on conflict (id) do nothing;

-- Visitors can upload booking attachments into the documents bucket.
create policy "Visitors can upload documents" on storage.objects
  for insert to anon with check (bucket_id = 'documents');

create policy "Admins can manage documents" on storage.objects
  for all to authenticated using (bucket_id = 'documents') with check (bucket_id = 'documents');

-- Visitors can upload payment proofs into the payment-proofs bucket.
create policy "Visitors can upload payment proofs" on storage.objects
  for insert to anon with check (bucket_id = 'payment-proofs');

create policy "Admins can manage payment proofs" on storage.objects
  for all to authenticated using (bucket_id = 'payment-proofs') with check (bucket_id = 'payment-proofs');

commit;