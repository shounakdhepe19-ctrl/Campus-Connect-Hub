
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;

-- We don't need bucket listing; public URL fetches work without SELECT on storage.objects for public buckets.
DROP POLICY IF EXISTS "public_read_posts" ON storage.objects;
DROP POLICY IF EXISTS "public_read_lf" ON storage.objects;
DROP POLICY IF EXISTS "public_read_notes" ON storage.objects;
