import Link from 'next/link';
import { artworkPath, inches, origin, size } from '../../../lib/site';
import { Card, Painting } from '../../gallery';
import { Inquiry, Zoom } from './actions';

export default function ArtworkDetail({ art, related = [], description, email, preview = false }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'VisualArtwork',
    name: art.title,
    description,
    url: new URL(artworkPath(art), origin).href,
    image: new URL(art.src, origin).href,
    ...(art.credit ? { creditText: art.credit } : { creator: { '@type': 'Person', name: 'Anita Konrad' } }),
    ...(art.technique ? { artMedium: art.technique } : {}),
  };
  return <div className="shell section artwork">
    {!preview && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll('<', '\\u003c') }} />}
    <nav className="breadcrumb" aria-label="Breadcrumb">
      {preview ? <Link href="/admin">← Gallery admin</Link> : <Link href="/artworks">← All works</Link>}
      <span>{preview ? 'Private preview' : art.category}</span>
    </nav>
    <div className="detail">
      <Zoom art={art}><Painting art={art} sizes="(max-width: 760px) 88vw, 50vw" preload /></Zoom>
      <div className="detail-copy">
        <p className="eyebrow">{art.category}</p><h1>{art.title}</h1><p className="muted">{art.credit || 'Anita Konrad'}</p>
        <dl>
          <div><dt>Size</dt><dd>{size(art)} <span className="muted">/ {inches(art)}</span>{art.dimensionsFromFilename && <small>Dimensions from the archive filename.</small>}</dd></div>
          {art.technique && <div><dt>Technique</dt><dd>{art.technique}</dd></div>}
          {art.inspiration && <div><dt>Inspiration</dt><dd>{art.inspiration}</dd></div>}
        </dl>
        {!preview && <Inquiry email={email} title={art.title} />}
      </div>
    </div>
    {related.length > 0 && <section className="related">
      <div className="section-head"><h2>More {art.category.toLowerCase()}</h2><Link className="text-link" href="/artworks">All works ↗</Link></div>
      <div className="grid">{related.map((item) => <Card art={item} key={item.slug} />)}</div>
    </section>}
  </div>;
}
