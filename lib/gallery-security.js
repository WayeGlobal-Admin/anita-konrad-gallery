import path from 'node:path';

const dataRoot = path.resolve(/*turbopackIgnore: true*/ process.env.GALLERY_DATA_DIR || '.gallery-data');
const fromPublic = path.relative(path.resolve('public'), dataRoot);
if (!fromPublic || (!path.isAbsolute(fromPublic) && fromPublic !== '..' && !fromPublic.startsWith('..' + path.sep))) {
  throw new Error('GALLERY_DATA_DIR must be outside the public directory.');
}
export const galleryDataRoot = dataRoot;

export function requestOrigin(request) {
  const origin = request.headers.get('origin');
  if (!origin || request.headers.get('sec-fetch-site') === 'cross-site') return null;
  if (origin.startsWith('https://') && process.env.SITE_URL && origin === new URL(process.env.SITE_URL).origin) return origin;
  const local = /^(?:http|https):\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/.test(origin);
  return local && new URL(origin).host === request.headers.get('host') ? origin : null;
}

export const isGalleryImageName = (name) => typeof name === 'string' && /^[a-z0-9][a-z0-9-]{0,150}\.(?:webp|jpg)$/.test(name);

export function imageFormat(bytes) {
  if (bytes.length < 12) return null;
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'jpeg';
  if (bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return 'png';
  if (bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP') return 'webp';
  return null;
}
