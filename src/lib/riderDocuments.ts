import { supabase } from '@/integrations/supabase/client';

const BUCKET = 'rider-documents';

/**
 * `rider_profiles.id_document_url` holds either the storage path
 * ("<rider user id>/nin-document.jpg", new uploads) or an old public URL
 * (".../storage/v1/object/public/rider-documents/<path>", older rows).
 * The bucket is private, so both are turned into the storage path here.
 */
export function riderDocumentPath(value: string | null | undefined): string | null {
  if (!value) return null;
  const marker = `/${BUCKET}/`;
  const idx = value.indexOf(marker);
  const raw = idx >= 0 ? value.slice(idx + marker.length) : value;
  const path = decodeURIComponent(raw.split('?')[0]).replace(/^\/+/, '');
  return path || null;
}

/** Short-lived private link to a rider's ID document (owner or admin only, enforced by storage rules). */
export async function getRiderDocumentSignedUrl(
  value: string | null | undefined,
  expiresInSeconds = 600,
): Promise<string | null> {
  const path = riderDocumentPath(value);
  if (!path) return null;
  const { data, error } = await supabase.storage.from(BUCKET).createSignedUrl(path, expiresInSeconds);
  if (error || !data?.signedUrl) return null;
  return data.signedUrl;
}
