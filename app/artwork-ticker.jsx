import Link from 'next/link';
import { artworkPath } from '../lib/site';
import { localPath } from '../lib/language';

export default function ArtworkTicker({ works, lang }) {
  return <nav className="artwork-ticker" aria-label={lang === "de" ? "Gemälde entdecken" : "Explore artworks"}>
    <div className="artwork-ticker-track">
      {[0, 1].map((copy) => <div className="artwork-ticker-line" key={copy} aria-hidden={copy === 1 ? true : undefined}>
        {works.map((art) => <Link className="artwork-ticker-item" key={art.slug}
          href={localPath(artworkPath(art), lang)} prefetch={false} tabIndex={copy === 1 ? -1 : undefined}>
          {art.title}
        </Link>)}
      </div>)}
    </div>
  </nav>;
}
