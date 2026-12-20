import { localizeArtwork } from '../lib/artwork-german';
import { alternates, localPath } from '../lib/language';
import Link from 'next/link';
import { name } from '../lib/site';
import { readPublished } from '../lib/gallery-store';
import { Card } from './gallery';
import HeroArtwork from './hero-artwork';
import ArtworkTicker from './artwork-ticker';


const home = {
  en: {
    eyebrow: 'Original paintings from Bavaria',
    statement: 'Colour built up until it casts a shadow. Gold laid down by hand. Paper folded into light.',
    description: 'Landscapes, figures, florals and abstract works, each painted by hand and each the only one of its kind.',
    collection: 'Enter the collection',
    enquiry: 'Private enquiry',
    practice: 'How she paints',
    convictions: 'Six convictions behind every canvas',
    principles: [
      'Paint until it casts a shadow.', 'Gold is laid by hand.', 'Let the ink fall where it wants.',
      'Paper can learn to dance.', 'Every sky is a mood.', 'Every work is the only one.',
    ],
  },
  de: {
    eyebrow: 'Originalgemälde aus Bayern',
    statement: 'Farbe, aufgebaut, bis sie Schatten wirft. Gold, von Hand gelegt. Papier, gefaltet zu Licht.',
    description: 'Landschaften, Figuren, Blumen und abstrakte Werke, jedes von Hand gemalt und jedes ein Unikat.',
    collection: 'Zur Sammlung',
    enquiry: 'Private Anfrage',
    practice: 'Wie sie malt',
    convictions: 'Sechs Überzeugungen hinter jeder Leinwand',
    principles: [
      'Malen, bis es Schatten wirft.', 'Gold wird von Hand gelegt.', 'Die Tusche fallen lassen, wo sie will.',
      'Papier kann tanzen lernen.', 'Jeder Himmel ist eine Stimmung.', 'Jedes Werk gibt es nur einmal.',
    ],
  },
};

const heroSlugs = ['dance-among-the-stars', 'bavarian-deer', 'autumn-skyline'];

export async function pageMetadata(props, lang = 'en') {
  const { artworks } = await readPublished();
  const hero = heroSlugs.map((slug) => artworks.find((art) => art.slug === slug)).find(Boolean);
  const display = hero && localizeArtwork(hero, lang);
    return {
    alternates: alternates('/', lang),
    openGraph: { title: lang === 'de' ? 'Kunst von Anita Konrad' : name, description: home[lang].description, url: localPath('/', lang), images: hero ? [{ url: hero.src, alt: display.alt }] : [] },
  };
}

export default async function Home(props, lang = 'en') {
  const { artworks, featured } = await readPublished();
  const bySlug = new Map(artworks.map((art) => [art.slug, art]));
  const slides = heroSlugs.flatMap((slug) => {
    const art = bySlug.get(slug);
    return art ? [localizeArtwork(art, lang)] : [];
  });
  const t = home[lang];
    const de = lang === 'de';
  return <>
    <section className="hero">
      <div className="shell hero-inner">
        <div>
          <p className="hero-kicker">{t.eyebrow}</p>
          <h1>Anita<br /> <em>Konrad</em></h1>
          <p className="hero-statement">{t.statement}</p>
          <p className="intro">{t.description}</p>
          <div className="hero-actions">
            <Link className="button" href={localPath("/artworks", lang)}>{t.collection}</Link>
            <Link className="button hero-enquiry" href={localPath("/enquiry", lang)}>{t.enquiry}</Link>
          </div>
        </div>
        {slides.length > 0 && <HeroArtwork works={slides} lang={lang} />}
      </div>
    </section>
    {artworks.length >= 5 && <ArtworkTicker lang={lang} works={artworks.map((art) => ({
      slug: art.slug, title: localizeArtwork(art, lang).title,
    }))} />}
    <section className="shell section home-practice" aria-labelledby="home-practice-title">
      <p className="eyebrow">{t.practice}</p>
      <h2 id="home-practice-title">{t.convictions}</h2>
      <ol>{t.principles.map((principle, index) => <li key={principle}>
        <span aria-hidden="true">{["i", "ii", "iii", "iv", "v", "vi"][index]}</span>{principle}
      </li>)}</ol>
    </section>
    {featured.length > 0 && <section id="exhibition" className="shell section">
      <div className="section-head">
        <div><p className="eyebrow">{de ? 'DIE AUSSTELLUNG' : 'THE EXHIBITION'}</p><h2>{de ? 'Ausgewählte Werke' : 'Selected works'}</h2></div>
        <Link className="text-link" href={localPath('/artworks', lang)}>{de ? 'Alle Werke ansehen' : 'View all works'}</Link>
      </div>
      <div className="grid">{featured.map((art) => <Card lang={lang} art={art} key={art.slug} />)}</div>
    </section>}
    <section id="artist" className="artist"><div className="shell section artist-inner">
      <p className="eyebrow">{de ? 'ÜBER DIE KÜNSTLERIN' : 'ABOUT THE ARTIST'}</p>
      <div><h2>Anita Konrad</h2><Link className="text-link" href={localPath('/artist', lang)}>{de ? 'Über die Künstlerin' : 'About the artist'}</Link></div>
    </div></section>
  </>;
}
