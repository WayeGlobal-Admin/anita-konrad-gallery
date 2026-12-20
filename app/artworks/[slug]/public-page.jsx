import { localizeArtwork } from '../../../lib/artwork-german';
import { alternates, localPath } from '../../../lib/language';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { artworkPath, name } from '../../../lib/site';
import { readPublished } from '../../../lib/gallery-store';
import ArtworkDetail from './detail';


const loadArtwork = cache(async (slug) => {
  const { artworks } = await readPublished();
  const art = artworks.find((item) => item.slug === slug);
  if (!art) notFound();
  const related = artworks.filter((item) => item.category === art.category && item.slug !== art.slug).slice(0, 3);
  return { art, related };
});

function artworkDescription(art, lang) {
  return art.description || art.inspiration || art.alt + (lang === 'de' ? ' aus dem Archiv von Anita Konrad.' : ' from the Art by Anita Konrad archive.');
}

export async function pageMetadata({ params }, lang = 'en') {
    const { art } = await loadArtwork((await params).slug);
  const display = localizeArtwork(art, lang);
  const localizedDescription = artworkDescription(display, lang);
  return {
    title: display.title,
    description: localizedDescription,
    alternates: alternates(artworkPath(art), lang),
    openGraph: {
      title: display.title + ' | ' + (lang === 'de' ? 'Kunst von Anita Konrad' : name),
      description: localizedDescription,
      url: localPath(artworkPath(art), lang),
      images: [{ url: art.src, alt: display.alt, width: art.width, height: art.height }],
    },
  };
}

export default async function ArtworkPage({ params }, lang = 'en') {
  const artwork = await loadArtwork((await params).slug);
    const display = localizeArtwork(artwork.art, lang);
  return <ArtworkDetail art={display} related={artwork.related} lang={lang} description={artworkDescription(display, lang)} />;
}
