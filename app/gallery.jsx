import ArtworkImage from './artwork-image';
import Link from 'next/link';
import { artworkPath, size } from '../lib/site';

export function Painting({ art, sizes, preload = false }) {
  return <ArtworkImage src={preload ? art.src : art.src + '?size=thumb'} alt={art.alt} width={art.width} height={art.height} sizes={sizes} preload={preload} />;
}

export function Card({ art }) {
  return <article>
    <Link className="card" href={artworkPath(art)}>
      <div className="mount"><Painting art={art} sizes="(max-width: 560px) 86vw, (max-width: 900px) 42vw, 28vw" /></div>
      <div className="caption"><div><h3>{art.title}</h3><p>{art.category} · {size(art)}</p></div><span aria-hidden="true">↗</span></div>
    </Link>
  </article>;
}
