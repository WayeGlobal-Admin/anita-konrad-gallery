import { categoryName, localPath } from '../lib/language';
import { localizeArtwork } from '../lib/artwork-german';
import ArtworkImage from './artwork-image';
import ArtworkZoom from './artwork-zoom';
import Link from 'next/link';
import { artworkPath } from '../lib/site';

// Thumbnails are at most 900px on their longest side (see storeImage in lib/gallery-store.js).
const thumbnailEdge = 900;

export function Painting({ art, sizes, preload = false, lang = 'en' }) {
  if (preload) return <ArtworkImage src={art.src} alt={art.alt} width={art.width} height={art.height} sizes={sizes} preload lang={lang} />;
  // Offer the thumbnail and the full image so large and high-density screens get a sharp copy.
  const scale = art.width && art.height ? Math.min(1, thumbnailEdge / Math.max(art.width, art.height)) : 1;
  const srcSet = scale < 1 ? `${art.src}?size=thumb ${Math.round(art.width * scale)}w, ${art.src} ${art.width}w` : undefined;
  return <ArtworkImage src={art.src + '?size=thumb'} srcSet={srcSet} alt={art.alt} width={art.width} height={art.height} sizes={sizes} lang={lang} />;
}

// subject: the chapter name to show under the title; defaults to the painting's category.
export function Card({ art, lang = 'en', subject }) {
  const display = localizeArtwork(art, lang);
  return <article>
    <ArtworkZoom art={display} lang={lang}>
      <Link className="card" href={localPath(artworkPath(art), lang)}>
        <div className="mount"><Painting art={display} lang={lang} sizes="(max-width: 635px) calc(100vw - 40px), (max-width: 951px) calc(50vw - 38px), min(calc(33vw - 38px), 376px)" /></div>
        <div className="caption"><div><h3>{display.title}</h3>{(subject || art.category) && <p>{subject || categoryName(art.category, lang)}</p>}</div></div>
      </Link>
    </ArtworkZoom>
  </article>;
}
