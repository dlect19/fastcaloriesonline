/**
 * Shrinks a phone photo before upload so vendors can snap menu photos
 * straight from the camera (modern phone photos are often 5–15 MB).
 *
 * - Longest side is capped at `maxDimension` px and re-encoded as JPEG.
 * - Small images (already under `skipBelowBytes`) are returned untouched.
 * - If the browser cannot decode the file (e.g. HEIC on some Android
 *   browsers), the original file is returned and the caller decides.
 */
export async function compressImage(
  file: File,
  { maxDimension = 1600, quality = 0.82, skipBelowBytes = 600 * 1024 } = {},
): Promise<{ file: File; compressed: boolean }> {
  if (!file.type.startsWith('image/') || file.type === 'image/gif' || file.type === 'image/svg+xml') {
    return { file, compressed: false };
  }
  if (file.size <= skipBelowBytes) return { file, compressed: false };

  let source: ImageBitmap | HTMLImageElement;
  try {
    source = await loadImage(file);
  } catch {
    return { file, compressed: false };
  }

  const width = 'naturalWidth' in source ? source.naturalWidth : source.width;
  const height = 'naturalHeight' in source ? source.naturalHeight : source.height;
  if (!width || !height) return { file, compressed: false };

  const scale = Math.min(1, maxDimension / Math.max(width, height));
  const targetW = Math.round(width * scale);
  const targetH = Math.round(height * scale);

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  if (!ctx) return { file, compressed: false };
  // White background so transparent PNGs don't turn black as JPEG.
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, targetW, targetH);
  ctx.drawImage(source, 0, 0, targetW, targetH);
  if ('close' in source && typeof source.close === 'function') source.close();

  const blob: Blob | null = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality));
  if (!blob || blob.size >= file.size) return { file, compressed: false };

  const baseName = file.name.replace(/\.[^.]+$/, '') || 'photo';
  return {
    file: new File([blob], `${baseName}.jpg`, { type: 'image/jpeg', lastModified: Date.now() }),
    compressed: true,
  };
}

async function loadImage(file: File): Promise<ImageBitmap | HTMLImageElement> {
  if (typeof createImageBitmap === 'function') {
    try {
      // imageOrientation keeps portrait phone photos the right way up.
      return await createImageBitmap(file, { imageOrientation: 'from-image' } as ImageBitmapOptions);
    } catch {
      /* fall through to <img> decoding */
    }
  }
  const url = URL.createObjectURL(file);
  try {
    return await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('decode failed'));
      img.src = url;
    });
  } finally {
    // Safe to revoke after decode; the canvas draw happens on the decoded image.
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }
}
