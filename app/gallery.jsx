import { categoryName, localPath } from '../lib/language';
import { localizeArtwork } from '../lib/artwork-german';
import ArtworkImage from './artwork-image';
import ArtworkZoom from './artwork-zoom';
import Link from 'next/link';
import { artworkPath, size } from '../lib/site';

export function Painting({ art, sizes, preload = false, lang = 'en' }) {
  return <ArtworkImage src={preload ? art.src : art.src + '?size=thumb'} alt={art.alt} width={art.width} height={art.height} sizes={sizes} preload={preload} lang={lang} />;
}

export function Card({ art, lang = 'en' }) {
  const display = localizeArtwork(art, lang);
  return <article>
    <ArtworkZoom art={display} lang={lang}>
      <Link className="card" href={localPath(artworkPath(art), lang)}>
        <div className="mount"><Painting art={display} lang={lang} sizes="(max-width: 560px) 86vw, (max-width: 900px) 42vw, 28vw" /></div>
        <div className="caption"><div><h3>{display.title}</h3><p>{categoryName(art.category, lang)} · {size(art, lang)}</p></div><span className="link-arrow" aria-hidden="true" /></div>
      </Link>
    </ArtworkZoom>
  </article>;
}
