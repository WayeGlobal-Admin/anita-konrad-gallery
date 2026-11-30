import { adminConfigured, requestOrigin, signIn, signedIn, signOut } from '../../../lib/gallery-auth';
import { GalleryError, updateGallery } from '../../../lib/gallery-store';

const maxBody = 16 * 1024 * 1024;
const json = (data, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });

async function formData(request, limit) {
  if (Number(request.headers.get('content-length')) > limit) throw new GalleryError('The upload is too large.', 413);
  if (!request.body) throw new GalleryError('A form body is required.');
  const reader = request.body.getReader();
  const chunks = [];
  let received = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      received += value.length;
      if (received > limit) {
        await reader.cancel();
        throw new GalleryError('The upload is too large.', 413);
      }
      chunks.push(value);
    }
    return await new Response(Buffer.concat(chunks), { headers: { 'Content-Type': request.headers.get('content-type') || '' } }).formData();
  } catch (error) {
    if (error instanceof GalleryError) throw error;
    throw new GalleryError('The form could not be read.');
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request) {
  const origin = requestOrigin(request);
  if (!origin) return json({ error: 'Open the admin page on the configured gallery address.' }, 403);
  const action = new URL(request.url).searchParams.get('action');
  try {
    if (action === 'login') {
      if (!adminConfigured()) return json({ error: 'The administrator password has not been configured.' }, 503);
      const data = await formData(request, 4096);
      const status = await signIn(data.get('password'), origin.startsWith('https:'));
      if (status === 200) return json({ ok: true });
      return json({ error: status === 429 ? 'Too many attempts. Wait a minute and try again.' : 'Incorrect password.' }, status);
    }
    if (!(await signedIn())) return json({ error: 'Sign in to manage the gallery.' }, 401);
    if (action === 'logout') {
      await signOut();
      return json({ ok: true });
    }
    const data = await formData(request, maxBody);
    let change;
    try {
      change = JSON.parse(data.get('change'));
    } catch {
      return json({ error: 'The gallery change could not be read.' }, 400);
    }
    if (!change || typeof change !== 'object') return json({ error: 'The gallery change is missing.' }, 400);
    return json(await updateGallery(change, data.get('image')));
  } catch (error) {
    if (error instanceof GalleryError) return json({ error: error.message }, error.status);
    console.error('Gallery write failed', error.code || error.name);
    return json({ error: 'The gallery could not be saved. Check persistent storage and try again.' }, 500);
  }
}
