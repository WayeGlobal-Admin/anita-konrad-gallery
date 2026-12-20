import { categoryName, localPath } from '../../../lib/language';
import Link from 'next/link';
import { headers } from 'next/headers';
import { artworkPath, origin } from '../../../lib/site';
import { Card, Painting } from '../../gallery';
import ArtworkZoom from '../../artwork-zoom';

export default async function ArtworkDetail({ art, related = [], description, lang = 'en', preview = false }) {
  const de = lang === 'de';
  const nonce = (await headers()).get('x-gallery-nonce') || undefined;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'VisualArtwork',
    name: art.title,
    description,
    url: new URL(localPath(artworkPath(art), lang), origin).href,
    image: new URL(art.src, origin).href,
    ...(art.credit ? { creditText: art.credit } : { creator: { '@type': 'Person', name: 'Anita Konrad' } }),
    ...(art.code ? { identifier: art.code } : {}),
    ...(art.technique ? { artMedium: art.technique } : {}),
  };
  return <div className="shell section artwork">
    {!preview && <script nonce={nonce} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll('<', '\\u003c') }} />}
    <nav className="breadcrumb" aria-label={de ? 'Brotkrumennavigation' : 'Breadcrumb'}>
      {preview ? <Link href="/admin">← Gallery admin</Link> : <Link href={localPath('/artworks', lang)}>← {de ? 'Alle Werke' : 'All works'}</Link>}
      <span>{preview ? 'Private preview' : categoryName(art.category, lang)}</span>
    </nav>
    <div className="detail">
      <figure><ArtworkZoom art={art} lang={lang} openOnImage>
        <Painting art={art} lang={lang} sizes="(max-width: 760px) 88vw, 50vw" preload />
      </ArtworkZoom></figure>
      <div className="detail-copy">
        {art.code && <p className="eyebrow">{art.code}</p>}
        <h1>{art.title}</h1><p className="muted">{art.credit || 'Anita Konrad'}</p>
        {art.description && <p className="intro">{art.description}</p>}
        {(art.technique || art.inspiration) && <dl>
          {art.technique && <div><dt>{de ? 'Technik' : 'Technique'}</dt><dd>{art.technique}</dd></div>}
          {art.inspiration && <div><dt>Inspiration</dt><dd>{art.inspiration}</dd></div>}
        </dl>}
        {!preview && <Link className="button" href={localPath('/enquiry', lang) + '?artwork=' + encodeURIComponent(art.slug)}>{de ? 'Zu diesem Gemälde anfragen' : 'Enquire about this artwork'} <span className="link-arrow" aria-hidden="true" /></Link>}
      </div>
    </div>
    {related.length > 0 && <section className="related">
      <div className="section-head"><h2>{de ? 'Weitere Werke' : 'More ' + art.category.toLowerCase()}</h2><Link className="text-link" href={localPath('/artworks', lang)}>{de ? 'Alle Werke' : 'All works'} <span className="link-arrow" aria-hidden="true" /></Link></div>
      <div className="grid">{related.map((item) => <Card lang={lang} art={item} key={item.slug} />)}</div>
    </section>}
  </div>;
}
