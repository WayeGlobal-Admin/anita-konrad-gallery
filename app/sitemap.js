import { artworkPath, origin } from '../lib/site';
import { readPublished } from '../lib/gallery-store';

export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const { artworks } = await readPublished();
  return [
    ...['/', '/artworks'].map((path) => ({ url: new URL(path, origin).href })),
    ...artworks.map((art) => ({ url: new URL(artworkPath(art), origin).href, images: [new URL(art.src, origin).href] })),
  ];
}
