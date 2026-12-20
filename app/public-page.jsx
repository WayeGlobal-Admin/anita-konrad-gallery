import { localizeArtwork } from '../lib/artwork-german';
import { alternates, localPath } from '../lib/language';
import Link from 'next/link';
import { artworkPath, description, name } from '../lib/site';
import { readPublished } from '../lib/gallery-store';
import { Card, Painting } from './gallery';
import ArtworkZoom from './artwork-zoom';
import ArtworkTicker from './artwork-ticker';


export async function pageMetadata(props, lang = 'en') {
  const { hero } = await readPublished();
  const display = hero && localizeArtwork(hero, lang);
    return {
    alternates: alternates('/', lang),
    openGraph: { title: lang === 'de' ? 'Kunst von Anita Konrad' : name, description: lang === 'de' ? 'Entdecken Sie die Gemälde von Anita Konrad.' : description, url: localPath('/', lang), images: hero ? [{ url: hero.src, alt: display.alt }] : [] },
  };
}

export default async function Home(props, lang = 'en') {
  const { artworks, hero, featured } = await readPublished();
  const display = hero && localizeArtwork(hero, lang);
    const de = lang === 'de';
  return <>
    <section className="hero">
      <div className="shell hero-inner">
        <div>
          <p className="eyebrow">{de ? 'KUNST VON ANITA KONRAD' : 'ART BY ANITA KONRAD'}</p>
          <h1>{de ? <>Zwischen Farbe<br />und <em>Struktur.</em></> : <>Between colour<br />and <em>texture.</em></>}</h1>
          <p className="intro">{de ? 'Gemälde, geprägt von vielschichtigen Oberflächen, wechselnden Jahreszeiten und Erinnerungen an Orte.' : 'Paintings shaped by layered surfaces, changing seasons and memories of places.'}</p>
          <Link className="button" href={localPath('/artworks', lang)}>{de ? 'Sammlung entdecken' : 'Explore the collection'} <span className="link-arrow" aria-hidden="true" /></Link>
        </div>
        {hero && <figure className="hero-art">
          <ArtworkZoom art={display} lang={lang}>
            <Link className="framed" href={localPath(artworkPath(hero), lang)}><Painting art={display} lang={lang} preload sizes="(max-width: 700px) 90vw, 55vw" /></Link>
          </ArtworkZoom>
          <figcaption><Link href={localPath(artworkPath(hero), lang)}>{display.title}</Link>{hero.code && <span>{hero.code}</span>}</figcaption>
        </figure>}
      </div>
    </section>
    {artworks.length >= 5 && <ArtworkTicker works={artworks.map((art) => ({
      slug: art.slug, code: art.code, title: localizeArtwork(art, lang).title,
    }))} />}
    {featured.length > 0 && <section id="exhibition" className="shell section">
      <div className="section-head">
        <div><p className="eyebrow">{de ? 'DIE AUSSTELLUNG' : 'THE EXHIBITION'}</p><h2>{de ? 'Ausgewählte Werke' : 'Selected works'}</h2></div>
        <Link className="text-link" href={localPath('/artworks', lang)}>{de ? 'Alle Werke ansehen' : 'View all works'} <span className="link-arrow" aria-hidden="true" /></Link>
      </div>
      <div className="grid">{featured.map((art) => <Card lang={lang} art={art} key={art.slug} />)}</div>
    </section>}
    <section id="artist" className="artist"><div className="shell section artist-inner">
      <p className="eyebrow">{de ? 'ÜBER DIE KÜNSTLERIN' : 'ABOUT THE ARTIST'}</p>
      <div><h2>Anita Konrad</h2><Link className="text-link" href={localPath('/artist', lang)}>{de ? 'Über die Künstlerin' : 'About the artist'} <span className="link-arrow" aria-hidden="true" /></Link></div>
    </div></section>
  </>;
}
