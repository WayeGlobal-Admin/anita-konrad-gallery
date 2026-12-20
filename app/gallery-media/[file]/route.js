import { isGalleryImageName } from '../../../lib/gallery-security';
import { signedIn } from '../../../lib/gallery-auth';
import { readGallery, readImage } from '../../../lib/gallery-store';

export const dynamic = 'force-dynamic';

export async function GET(request, { params }) {
  const { file } = await params;
  if (!isGalleryImageName(file)) return new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store' } });
  const gallery = await readGallery();
  const art = gallery.artworks.find((item) => item.image === file);
  if (!art || (art.status !== 'published' && !(await signedIn()))) {
    return new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store' } });
  }

  try {
    const thumbnail = new URL(request.url).searchParams.get('size') === 'thumb';
    const data = await readImage(art, thumbnail);
    return new Response(data, { headers: {
      'Content-Type': !thumbnail && file.endsWith('.jpg') ? 'image/jpeg' : 'image/webp',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': art.status === 'published' ? 'public, max-age=0, must-revalidate' : 'private, no-store',
    } });
  } catch (error) {
    if (error.code === 'ENOENT') return new Response(null, { status: 404 });
    throw error;
  }
}
