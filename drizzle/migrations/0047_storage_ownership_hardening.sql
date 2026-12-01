-- Storage security hardening: tie uploads to their owner and keep private files private.
-- Admin = has_role(admin) or an active admin_staff member (same as the admin screens).

-- 1. Rider ID documents (NIN): make the bucket private; riders manage their own, admins read.
UPDATE storage.buckets SET public = false WHERE id = 'rider-documents';
DROP POLICY IF EXISTS "Public read rider documents" ON storage.objects;
DROP POLICY IF EXISTS "Riders can update own documents" ON storage.objects;
DROP POLICY IF EXISTS "Riders can delete own documents" ON storage.objects;
CREATE POLICY "Riders can update own documents" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'rider-documents' AND (storage.foldername(name))[1] = auth.uid()::text)
  WITH CHECK (bucket_id = 'rider-documents' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "Riders can delete own documents" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'rider-documents' AND (storage.foldername(name))[1] = auth.uid()::text);

-- 2. Product images (drug database, free-meal banners): only admins may write.
DROP POLICY IF EXISTS "Authenticated users can upload product images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update product images" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete product images" ON storage.objects;
CREATE POLICY "Admins can upload product images" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'product-images' AND (
    public.has_role(auth.uid(), 'admin'::public.app_role)
    OR EXISTS (SELECT 1 FROM public.admin_staff s WHERE s.user_id = auth.uid() AND s.is_active = true)));
CREATE POLICY "Admins can update product images" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'product-images' AND (
    public.has_role(auth.uid(), 'admin'::public.app_role)
    OR EXISTS (SELECT 1 FROM public.admin_staff s WHERE s.user_id = auth.uid() AND s.is_active = true)))
  WITH CHECK (bucket_id = 'product-images' AND (
    public.has_role(auth.uid(), 'admin'::public.app_role)
    OR EXISTS (SELECT 1 FROM public.admin_staff s WHERE s.user_id = auth.uid() AND s.is_active = true)));
CREATE POLICY "Admins can delete product images" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'product-images' AND (
    public.has_role(auth.uid(), 'admin'::public.app_role)
    OR EXISTS (SELECT 1 FROM public.admin_staff s WHERE s.user_id = auth.uid() AND s.is_active = true)));

-- 3. Order photos: uploads tied to the order, deletes admin-only, listing limited to the order's people.
--    Paths: vendor-proof/<order id>/... and dispute-images/<order id>/...
DROP POLICY IF EXISTS "Admins can delete order photos" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can view order photos" ON storage.objects;
DROP POLICY IF EXISTS "Vendors can upload order proof photos" ON storage.objects;
DROP POLICY IF EXISTS "Admins and customers can upload dispute images" ON storage.objects;
DROP POLICY IF EXISTS "Order participants can view order photos" ON storage.objects;
CREATE POLICY "Admins can delete order photos" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'order-photos' AND (
    public.has_role(auth.uid(), 'admin'::public.app_role)
    OR EXISTS (SELECT 1 FROM public.admin_staff s WHERE s.user_id = auth.uid() AND s.is_active = true)));
CREATE POLICY "Vendors can upload order proof photos" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'order-photos'
    AND (storage.foldername(name))[1] = 'vendor-proof'
    AND EXISTS (
      SELECT 1 FROM public.orders o
      WHERE o.id::text = (storage.foldername(name))[2]
        AND (public.owns_vendor(auth.uid(), o.vendor_id)
          OR EXISTS (SELECT 1 FROM public.vendor_staff vs
                     WHERE vs.vendor_id = o.vendor_id AND vs.user_id = auth.uid() AND vs.is_active = true)
          OR public.has_role(auth.uid(), 'admin'::public.app_role))));
CREATE POLICY "Admins and customers can upload dispute images" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'order-photos'
    AND (storage.foldername(name))[1] = 'dispute-images'
    AND EXISTS (
      SELECT 1 FROM public.orders o
      WHERE o.id::text = (storage.foldername(name))[2]
        AND (o.user_id = auth.uid()
          OR public.has_role(auth.uid(), 'admin'::public.app_role)
          OR EXISTS (SELECT 1 FROM public.admin_staff s WHERE s.user_id = auth.uid() AND s.is_active = true))));
CREATE POLICY "Order participants can view order photos" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'order-photos' AND (
    public.has_role(auth.uid(), 'admin'::public.app_role)
    OR EXISTS (SELECT 1 FROM public.admin_staff s WHERE s.user_id = auth.uid() AND s.is_active = true)
    OR EXISTS (
      SELECT 1 FROM public.orders o
      WHERE o.id::text = (storage.foldername(name))[2]
        AND (o.user_id = auth.uid()
          OR o.rider_id = auth.uid()
          OR public.owns_vendor(auth.uid(), o.vendor_id)
          OR EXISTS (SELECT 1 FROM public.vendor_staff vs
                     WHERE vs.vendor_id = o.vendor_id AND vs.user_id = auth.uid() AND vs.is_active = true)))));

-- 4. Chat media: upload only into your own folder (<user id>/<order id>/...); listing limited to the order's people.
DROP POLICY IF EXISTS "Auth users can upload chat media" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can view chat media" ON storage.objects;
DROP POLICY IF EXISTS "Chat participants can view chat media" ON storage.objects;
CREATE POLICY "Auth users can upload chat media" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'chat-media' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "Chat participants can view chat media" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'chat-media' AND (
    (storage.foldername(name))[1] = auth.uid()::text
    OR public.has_role(auth.uid(), 'admin'::public.app_role)
    OR EXISTS (SELECT 1 FROM public.admin_staff s WHERE s.user_id = auth.uid() AND s.is_active = true)
    OR EXISTS (
      SELECT 1 FROM public.orders o
      WHERE o.id::text = (storage.foldername(name))[2]
        AND (o.user_id = auth.uid()
          OR o.rider_id = auth.uid()
          OR public.owns_vendor(auth.uid(), o.vendor_id)
          OR EXISTS (SELECT 1 FROM public.vendor_staff vs
                     WHERE vs.vendor_id = o.vendor_id AND vs.user_id = auth.uid() AND vs.is_active = true)))));

-- 5. Prescriptions: match the attached file exactly instead of a loose partial-name match.
DROP POLICY IF EXISTS "Pharmacy vendors can read attached prescriptions" ON storage.objects;
CREATE POLICY "Pharmacy vendors can read attached prescriptions" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'prescriptions' AND EXISTS (
    SELECT 1 FROM public.prescription_orders po
    JOIN public.vendors v ON v.id = po.vendor_id
    WHERE v.user_id = auth.uid()
      AND (po.prescription_image_url = objects.name
        OR right(split_part(po.prescription_image_url, '?', 1), length(objects.name) + 1) = '/' || objects.name)));
