import { alternates } from '../lib/language';
import { artworkPath, origin } from '../lib/site';
import { readPublished } from '../lib/gallery-store';

export const dynamic = 'force-dynamic';

function localizedEntries(path, image) {
  const { languages } = alternates(path, 'en');
  const urls = Object.fromEntries(Object.entries(languages).map(([lang, href]) => [lang, new URL(href, origin).href]));

  return ['en', 'de'].map((lang) => ({
    url: urls[lang],
    alternates: { languages: urls },
    ...(image && { images: [new URL(image, origin).href] }),
  }));
}

export default async function sitemap() {
  const { artworks } = await readPublished();
  return [
    ...['/', '/artworks', '/artist', '/ripple-record', '/enquiry', '/terms'].flatMap((path) => localizedEntries(path)),
    ...artworks.flatMap((art) => localizedEntries(artworkPath(art), art.src)),
  ];
}
