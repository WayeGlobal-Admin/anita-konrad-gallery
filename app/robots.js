import { origin } from '../lib/site';

export default function robots() {
  if (!process.env.SITE_URL) return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api/gallery-admin'] }, sitemap: new URL('/sitemap.xml', origin).href };
}
