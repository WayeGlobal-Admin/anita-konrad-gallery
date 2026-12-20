import { readPublished } from '../../lib/gallery-store';
import { alternates, localPath } from '../../lib/language';
import { enquiryTerms } from '../../lib/enquiry-terms';
import { localizeArtwork } from '../../lib/artwork-german';
import EnquiryForm from './form';
import ArtworkNotice from './artwork-notice';
import AcquisitionWorkflow from './acquisition-workflow';
import { artworkLabel, artworkPath, galleryEmail } from '../../lib/site';

const copy = {
  en: { eyebrow: 'Private Enquiry', title: 'A painting for your space', write: 'Write to us',
    intro: 'Whether it is for a private residence, an office, a hotel or a public space, every acquisition is handled personally. Tell us which painting you would like and where it will be placed, and we will arrange delivery wherever it needs to go.' },
  de: { eyebrow: 'Persönliche Anfrage', title: 'Ein Gemälde für Ihren Raum', write: 'Schreiben Sie uns',
    intro: 'Ob für ein privates Zuhause, ein Büro, ein Hotel oder einen öffentlichen Raum: Wir betreuen jeden Erwerb persönlich. Teilen Sie uns mit, welches Gemälde Sie sich wünschen und wo es seinen Platz finden soll. Wir kümmern uns um die Lieferung an den gewünschten Ort.' },
};

export async function pageMetadata(props, lang = 'en') {
  const t = copy[lang];
  return { title: t.title, description: t.intro, alternates: alternates('/enquiry', lang) };
}

export default async function Enquiry({ searchParams }, lang = 'en') {
  const [{ artworks }, query] = await Promise.all([readPublished(), searchParams]);
  const selected = artworks.some((art) => art.slug === query.artwork) ? query.artwork : '';
  const t = copy[lang];
  const terms = enquiryTerms();
  return <>
    <AcquisitionWorkflow lang={lang} />
    <section className="shell section enquiry-page">
    <div className="editorial">
      <p className="eyebrow">{t.eyebrow}</p><h2>{t.title}</h2>
      <p className="intro">{t.intro}</p>
      <div className="enquiry-address"><p className="eyebrow">{t.write}</p><a className="text-link" href={'mailto:' + galleryEmail}>{galleryEmail}</a></div>
    </div>
    <EnquiryForm lang={lang} works={artworks.map((art) => {
      const title = artworkLabel(localizeArtwork(art, lang));
      return { slug: art.slug, title, href: localPath(artworkPath(art), lang), thumbnail: art.src + '?size=thumb' };
    })} selected={selected} termsVersion={terms.version}>
      <ArtworkNotice terms={terms} />
    </EnquiryForm>
    </section>
  </>;
}
