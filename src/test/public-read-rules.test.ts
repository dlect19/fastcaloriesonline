// @vitest-environment node
// Policy tests for migration 0048: delivery companies, reviews, event seats and the
// distance cache are no longer readable by everyone.
import { PGlite } from '@electric-sql/pglite';
import { readFileSync } from 'node:fs';
import { beforeAll, afterAll, it, expect } from 'vitest';

const db = new PGlite();

const ADMIN = '00000000-0000-0000-0000-0000000000a1';
const CUSTOMER = '00000000-0000-0000-0000-0000000000c1';
const VENDOR_OWNER = '00000000-0000-0000-0000-0000000000b1';
const RIDER = '00000000-0000-0000-0000-0000000000d1';
const COMPANY_OWNER = '00000000-0000-0000-0000-0000000000e1';
const COMPANY_STAFF = '00000000-0000-0000-0000-0000000000e2';
const ORGANIZER = '00000000-0000-0000-0000-0000000000e3';
const OTHER = '00000000-0000-0000-0000-0000000000f1';
const VENDOR = '00000000-0000-0000-0000-000000002002';
const COMPANY = '00000000-0000-0000-0000-000000004004';
const EVENT = '00000000-0000-0000-0000-000000005005';

beforeAll(async () => {
  await db.exec(`
CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role;
CREATE SCHEMA auth;
CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS
  $$ SELECT NULLIF(current_setting('test.uid', true), '')::uuid $$;
CREATE TYPE app_role AS ENUM ('customer','vendor','rider','admin','delivery_company','event_organizer');
CREATE TYPE delivery_company_staff_role AS ENUM ('owner','manager','dispatcher');

CREATE TABLE user_roles(user_id uuid, role app_role);
INSERT INTO user_roles VALUES ('${ADMIN}','admin');
CREATE TABLE vendor_owners(user_id uuid, vendor_id uuid);
INSERT INTO vendor_owners VALUES ('${VENDOR_OWNER}','${VENDOR}');
CREATE FUNCTION has_role(_user_id uuid, _role app_role) RETURNS boolean
  LANGUAGE sql STABLE SECURITY DEFINER AS
  $$ SELECT EXISTS (SELECT 1 FROM user_roles WHERE user_id=_user_id AND role=_role) $$;
CREATE FUNCTION owns_vendor(_user_id uuid, _vendor_id uuid) RETURNS boolean
  LANGUAGE sql STABLE SECURITY DEFINER AS
  $$ SELECT EXISTS (SELECT 1 FROM vendor_owners WHERE user_id=_user_id AND vendor_id=_vendor_id) $$;

CREATE TABLE delivery_company_staff(delivery_company_id uuid, user_id uuid, role delivery_company_staff_role, is_active boolean);
INSERT INTO delivery_company_staff VALUES ('${COMPANY}','${COMPANY_STAFF}','dispatcher',true);
CREATE FUNCTION get_delivery_company_staff_role(_user_id uuid, _company_id uuid) RETURNS delivery_company_staff_role
  LANGUAGE sql STABLE SECURITY DEFINER AS
  $$ SELECT role FROM delivery_company_staff WHERE user_id=_user_id AND delivery_company_id=_company_id AND is_active LIMIT 1 $$;

CREATE TABLE delivery_companies(id uuid PRIMARY KEY, user_id uuid, name text, slug text, logo_url text, city text, state text,
  is_verified boolean, is_active boolean, phone text, bank_account_number text);
INSERT INTO delivery_companies VALUES ('${COMPANY}','${COMPANY_OWNER}','Swift','swift',NULL,'Ikeja','Lagos',true,true,'0800','0123456789');
ALTER TABLE delivery_companies ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view delivery companies" ON delivery_companies FOR SELECT USING (true);
CREATE POLICY "Owners can manage own company" ON delivery_companies FOR ALL USING (user_id = auth.uid());
CREATE POLICY "Admins can manage all delivery companies" ON delivery_companies FOR ALL USING (has_role(auth.uid(),'admin'));

CREATE TABLE delivery_distance_cache(id uuid PRIMARY KEY DEFAULT gen_random_uuid(), distance_km numeric);
INSERT INTO delivery_distance_cache(distance_km) VALUES (3);
ALTER TABLE delivery_distance_cache ENABLE ROW LEVEL SECURITY;
CREATE POLICY "authenticated read cache" ON delivery_distance_cache FOR SELECT TO authenticated USING (true);

CREATE TABLE reviews(id uuid PRIMARY KEY DEFAULT gen_random_uuid(), order_id uuid, user_id uuid, vendor_id uuid, rider_id uuid,
  vendor_rating integer, rider_rating integer, comment text, created_at timestamptz DEFAULT now());
INSERT INTO reviews(order_id,user_id,vendor_id,rider_id,vendor_rating,comment)
  VALUES (gen_random_uuid(),'${CUSTOMER}','${VENDOR}','${RIDER}',5,'Great');
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can view reviews" ON reviews FOR SELECT USING (true);

CREATE TABLE event_organizers(id uuid PRIMARY KEY, owner_user_id uuid);
CREATE TABLE events(id uuid PRIMARY KEY, organizer_user_id uuid, organizer_id uuid);
INSERT INTO events VALUES ('${EVENT}','${ORGANIZER}',NULL);
CREATE TABLE event_seats(id uuid PRIMARY KEY DEFAULT gen_random_uuid(), event_id uuid, held_by_user_id uuid);
INSERT INTO event_seats(event_id, held_by_user_id) VALUES ('${EVENT}','${CUSTOMER}');
ALTER TABLE event_seats ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can view seats" ON event_seats FOR SELECT USING (true);

GRANT USAGE ON SCHEMA public, auth TO anon, authenticated;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon, authenticated;
`);
  await db.exec(readFileSync('drizzle/migrations/0048_tighten_public_read_rules.sql', 'utf8'));
});

afterAll(async () => { await db.close(); });

async function countAs(role: 'anon' | 'authenticated', uid: string | null, sql: string) {
  await db.exec(`RESET ROLE; SELECT set_config('test.uid', '${uid ?? ''}', false); SET ROLE ${role};`);
  try {
    const r = await db.query<{ n: number }>(`SELECT count(*)::int AS n FROM (${sql}) q`);
    return r.rows[0].n;
  } finally {
    await db.exec('RESET ROLE');
  }
}

it('delivery company records are readable only by owner, staff and admin', async () => {
  const q = 'SELECT * FROM delivery_companies';
  expect(await countAs('anon', null, q)).toBe(0);
  expect(await countAs('authenticated', OTHER, q)).toBe(0);
  expect(await countAs('authenticated', RIDER, q)).toBe(0);
  expect(await countAs('authenticated', COMPANY_OWNER, q)).toBe(1);
  expect(await countAs('authenticated', COMPANY_STAFF, q)).toBe(1);
  expect(await countAs('authenticated', ADMIN, q)).toBe(1);
});

it('riders get only the limited company details, and signed-out visitors get nothing', async () => {
  await db.exec(`SELECT set_config('test.uid', '${RIDER}', false); SET ROLE authenticated;`);
  const r = await db.query(`SELECT * FROM get_delivery_company_public('${COMPANY}')`);
  await db.exec('RESET ROLE');
  expect(r.rows).toHaveLength(1);
  expect(Object.keys(r.rows[0] as object).sort()).toEqual(
    ['city', 'id', 'is_active', 'is_verified', 'logo_url', 'name', 'slug', 'state']);
  await expect(countAs('anon', null, `SELECT * FROM get_delivery_company_public('${COMPANY}')`)).rejects.toThrow();
});

it('full reviews are readable only by reviewer, rider, vendor and admin', async () => {
  const q = 'SELECT * FROM reviews';
  expect(await countAs('anon', null, q)).toBe(0);
  expect(await countAs('authenticated', OTHER, q)).toBe(0);
  expect(await countAs('authenticated', CUSTOMER, q)).toBe(1);
  expect(await countAs('authenticated', RIDER, q)).toBe(1);
  expect(await countAs('authenticated', VENDOR_OWNER, q)).toBe(1);
  expect(await countAs('authenticated', ADMIN, q)).toBe(1);
});

it('store pages still get ratings and comments without reviewer or order identity', async () => {
  await db.exec('SET ROLE anon');
  const r = await db.query(`SELECT * FROM get_vendor_public_reviews('${VENDOR}', 5)`);
  await db.exec('RESET ROLE');
  expect(r.rows).toHaveLength(1);
  expect(Object.keys(r.rows[0] as object).sort()).toEqual(['comment', 'created_at', 'id', 'vendor_rating']);
});

it('event seats are readable only by the holder and the organizer', async () => {
  const q = 'SELECT * FROM event_seats';
  expect(await countAs('anon', null, q)).toBe(0);
  expect(await countAs('authenticated', OTHER, q)).toBe(0);
  expect(await countAs('authenticated', CUSTOMER, q)).toBe(1);
  expect(await countAs('authenticated', ORGANIZER, q)).toBe(1);
});

it('the distance cache is not readable by signed-in users', async () => {
  expect(await countAs('authenticated', OTHER, 'SELECT * FROM delivery_distance_cache')).toBe(0);
});
