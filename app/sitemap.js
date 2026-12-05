import { localPath } from '../lib/language';
import { artworkPath, origin } from '../lib/site';
import { readPublished } from '../lib/gallery-store';

export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const { artworks } = await readPublished();
  return [
    ...['/', '/artworks', '/artist', '/ripple-record', '/enquiry'].flatMap((path) => ['en', 'de'].map((lang) => ({ url: new URL(localPath(path, lang), origin).href }))),
    ...artworks.flatMap((art) => ['en', 'de'].map((lang) => ({ url: new URL(localPath(artworkPath(art), lang), origin).href, images: [new URL(art.src, origin).href] }))),
  ];
}
