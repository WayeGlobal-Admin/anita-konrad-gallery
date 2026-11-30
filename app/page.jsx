import Link from 'next/link';
import { artworkPath, description, name, size } from '../lib/site';
import { readPublished } from '../lib/gallery-store';
import { Card, Painting } from './gallery';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const { hero } = await readPublished();
  return {
    alternates: { canonical: '/' },
    openGraph: { title: name, description, url: '/', images: hero ? [{ url: hero.src, alt: hero.alt }] : [] },
  };
}

export default async function Home() {
  const { hero, featured } = await readPublished();
  return <>
    <section className="hero">
      <div className="shell hero-inner">
        <div>
          <p className="eyebrow">ART BY ANITA KONRAD</p>
          <h1>Between colour<br />and <em>texture.</em></h1>
          <p className="intro">Paintings shaped by layered surfaces, changing seasons and memories of places.</p>
          <Link className="button" href="/artworks">Explore the collection <span aria-hidden="true">↗</span></Link>
        </div>
        {hero && <figure className="hero-art">
          <Link className="framed" href={artworkPath(hero)}><Painting art={hero} preload sizes="(max-width: 700px) 90vw, 55vw" /></Link>
          <figcaption><Link href={artworkPath(hero)}>{hero.title}</Link><span>{size(hero)}</span></figcaption>
        </figure>}
      </div>
    </section>
    {featured.length > 0 && <section id="exhibition" className="shell section">
      <div className="section-head">
        <div><p className="eyebrow">THE EXHIBITION</p><h2>Selected works</h2></div>
        <Link className="text-link" href="/artworks">View all works ↗</Link>
      </div>
      <div className="grid">{featured.map((art) => <Card art={art} key={art.slug} />)}</div>
    </section>}
    <section id="artist" className="artist"><div className="shell section artist-inner">
      <p className="eyebrow">ABOUT THE ARTIST</p>
      <div><h2>Anita Konrad</h2><p className="intro">Alpine seasons, city reflections and memories of childhood recur in Anita Konrad’s paintings. Palette knives, modelling paste and metallic acrylic give these subjects their texture and depth.</p></div>
    </div></section>
  </>;
}
