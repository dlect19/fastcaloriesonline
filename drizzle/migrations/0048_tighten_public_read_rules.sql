-- delivery_distance_cache: only the backend (service role) reads it
DROP POLICY IF EXISTS "authenticated read cache" ON public.delivery_distance_cache;

-- delivery_companies: remove public read; fix the staff policy (it compared the staff table to itself)
DROP POLICY IF EXISTS "Anyone can view delivery companies" ON public.delivery_companies;
DROP POLICY IF EXISTS "Staff can view own company" ON public.delivery_companies;
CREATE POLICY "Staff can view own company" ON public.delivery_companies
  FOR SELECT TO authenticated
  USING (public.get_delivery_company_staff_role((select auth.uid()), id) IS NOT NULL);

CREATE OR REPLACE FUNCTION public.get_delivery_company_public(_company_id uuid)
RETURNS TABLE (id uuid, name text, slug text, logo_url text, city text, state text, is_verified boolean, is_active boolean)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT dc.id, dc.name, dc.slug, dc.logo_url, dc.city, dc.state, dc.is_verified, dc.is_active
  FROM public.delivery_companies dc
  WHERE dc.id = _company_id
$$;
REVOKE EXECUTE ON FUNCTION public.get_delivery_company_public(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_delivery_company_public(uuid) TO authenticated, service_role;

-- reviews: full rows only for participants; public store pages use a limited lookup
DROP POLICY IF EXISTS "Anyone can view reviews" ON public.reviews;
CREATE POLICY "Participants can view reviews" ON public.reviews
  FOR SELECT TO authenticated
  USING (
    user_id = (select auth.uid())
    OR rider_id = (select auth.uid())
    OR public.owns_vendor((select auth.uid()), vendor_id)
    OR (select public.has_role((select auth.uid()), 'admin'::public.app_role))
  );

CREATE OR REPLACE FUNCTION public.get_vendor_public_reviews(_vendor_id uuid, _limit integer DEFAULT 5)
RETURNS TABLE (id uuid, vendor_rating integer, comment text, created_at timestamptz)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT r.id, r.vendor_rating, r.comment, r.created_at
  FROM public.reviews r
  WHERE r.vendor_id = _vendor_id AND r.vendor_rating IS NOT NULL
  ORDER BY r.created_at DESC
  LIMIT LEAST(GREATEST(COALESCE(_limit, 5), 1), 50)
$$;
REVOKE EXECUTE ON FUNCTION public.get_vendor_public_reviews(uuid, integer) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_vendor_public_reviews(uuid, integer) TO anon, authenticated, service_role;

CREATE INDEX IF NOT EXISTS reviews_vendor_created_idx ON public.reviews (vendor_id, created_at DESC);

-- event_seats: seat holder and the event's organizer (admins keep their existing policy)
DROP POLICY IF EXISTS "Public can view seats" ON public.event_seats;
CREATE POLICY "Holders and organizers can view seats" ON public.event_seats
  FOR SELECT TO authenticated
  USING (
    held_by_user_id = (select auth.uid())
    OR event_id IN (
      SELECT e.id FROM public.events e
      WHERE e.organizer_user_id = (select auth.uid())
         OR e.organizer_id IN (SELECT eo.id FROM public.event_organizers eo WHERE eo.owner_user_id = (select auth.uid()))
    )
  );