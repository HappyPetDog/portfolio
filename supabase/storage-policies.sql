-- Public-read-only Storage policies for the portfolio bucket.
-- Run this in the Supabase SQL editor if the bucket should be public but
-- writes must stay locked down.

-- 1. Create the bucket if it does not exist and mark it public.
insert into storage.buckets (id, name, public)
values ('assets', 'assets', true)
on conflict (id) do update set public = true;

-- 2. Allow anonymous reads of every object in the bucket.
drop policy if exists "Public read access for portfolio assets" on storage.objects;
create policy "Public read access for portfolio assets"
on storage.objects
for select
using (bucket_id = 'assets');

-- No insert/update/delete policies are defined, so anonymous writes are denied.
-- Uploads should happen from the Supabase dashboard or a service-role environment.
