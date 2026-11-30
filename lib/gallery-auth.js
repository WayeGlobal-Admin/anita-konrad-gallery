import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

const cookieName = 'gallery_admin_session';
const sessionDuration = 8 * 60 * 60;
const state = globalThis.__anitaGalleryAuth ??= { sessions: new Map(), attempts: [] };
const hash = (value) => createHash('sha256').update(value).digest();
export const adminConfigured = () => (process.env.GALLERY_ADMIN_PASSWORD?.length || 0) >= 20;

export async function signedIn() {
  if (!adminConfigured()) return false;
  const token = (await cookies()).get(cookieName)?.value;
  return Boolean(token && state.sessions.get(token) > Date.now());
}

export async function signIn(password, secure) {
  if (!adminConfigured()) return 503;
  const now = Date.now();
  state.attempts = state.attempts.filter((time) => now - time < 60_000);
  if (state.attempts.length >= 8) return 429;
  state.attempts.push(now);
  if (typeof password !== 'string' || !timingSafeEqual(hash(password), hash(process.env.GALLERY_ADMIN_PASSWORD))) return 401;

  const token = randomBytes(32).toString('base64url');
  const jar = await cookies();
  for (const [key, expires] of state.sessions) if (expires <= now) state.sessions.delete(key);
  state.sessions.delete(jar.get(cookieName)?.value);
  state.sessions.set(token, now + sessionDuration * 1000);
  jar.set(cookieName, token, { maxAge: sessionDuration, httpOnly: true, secure, sameSite: 'strict', path: '/' });
  return 200;
}

export async function signOut() {
  const jar = await cookies();
  state.sessions.delete(jar.get(cookieName)?.value);
  jar.delete(cookieName);
}

export function requestOrigin(request) {
  const origin = request.headers.get('origin');
  if (!origin) return null;
  if (origin.startsWith('https://') && process.env.SITE_URL && origin === new URL(process.env.SITE_URL).origin) return origin;
  const local = /^(?:http|https):\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/.test(origin);
  if (!local || new URL(origin).host !== request.headers.get('host')) return null;
  return origin;
}
