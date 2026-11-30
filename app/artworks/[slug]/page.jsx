import { notFound } from 'next/navigation';
import { cache } from 'react';
import { artworkPath, name } from '../../../lib/site';
import { readPublished } from '../../../lib/gallery-store';
import ArtworkDetail from './detail';

export const dynamic = 'force-dynamic';

const loadArtwork = cache(async (slug) => {
  const { artworks } = await readPublished();
  const art = artworks.find((item) => item.slug === slug);
  if (!art) notFound();
  const related = artworks.filter((item) => item.category === art.category && item.slug !== art.slug).slice(0, 3);
  const description = art.inspiration || art.alt + ' from the Art by Anita Konrad archive.';
  return { art, related, description };
});

export async function generateMetadata({ params }) {
  const { art, description } = await loadArtwork((await params).slug);
  return {
    title: art.title,
    description,
    alternates: { canonical: artworkPath(art) },
    openGraph: {
      title: art.title + ' | ' + name,
      description,
      url: artworkPath(art),
      images: [{ url: art.src, alt: art.alt, width: art.width, height: art.height }],
    },
  };
}

export default async function ArtworkPage({ params }) {
  const artwork = await loadArtwork((await params).slug);
  return <ArtworkDetail {...artwork} email={process.env.GALLERY_INQUIRY_EMAIL} />;
}
