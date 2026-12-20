import { alternates } from '../../lib/language';
import { readPublished } from '../../lib/gallery-store';
import { Card } from '../gallery';
import Filters from './filters';

const groups = [
  { id: 'gold', number: 'I', codes: ['005', '006', '007', '008'], en: ['Gold', 'Light you can touch.'], de: ['Gold', 'Licht zum Anfassen.'] },
  { id: 'women', number: 'II', codes: ['001', '002', '003', '004'], en: ['Women', 'Figures who open, bloom and walk on.'], de: ['Frauen', 'Figuren, die sich öffnen, aufblühen und weitergehen.'] },
  { id: 'light-on-water', number: 'III', codes: ['009', '010', '011', '012', '013', '014'], en: ['Light on Water', 'Mountains, rivers and skies on fire.'], de: ['Licht auf Wasser', 'Berge, Flüsse und brennende Himmel.'] },
  { id: 'wild', number: 'IV', codes: ['015', '016', '017', '018', '019'], en: ['Wild', 'Creatures and meadows, seen up close.'], de: ['Wild', 'Tiere und Wiesen, ganz aus der Nähe.'] },
  { id: 'archive', number: 'V', en: ['From the Archive', 'More paintings by Anita Konrad.'], de: ['Aus dem Archiv', 'Weitere Gemälde von Anita Konrad.'] },
];
const groupByCode = new Map(groups.flatMap(({ id, codes = [] }) => codes.map((code) => ['AK ' + code, id])));

export async function pageMetadata(props, lang = 'en') {
  return {
    title: lang === 'de' ? 'Alle Werke' : 'All artworks',
    description: lang === 'de' ? 'Entdecken Sie die Gemäldesammlung von Anita Konrad.' : 'Browse the complete painting collection by Anita Konrad, including landscapes, cityscapes, florals and abstract works.',
    alternates: alternates('/artworks', lang),
  };
}

export default async function Collection(props, lang = 'en') {
  const { artworks } = await readPublished();
  const de = lang === 'de';
  const byGroup = new Map(groups.map(({ id }) => [id, []]));
  for (const art of artworks) byGroup.get(groupByCode.get(art.code) || 'archive').push(art);
  const sections = groups.flatMap((group) => {
    const works = byGroup.get(group.id);
    if (!works.length) return [];
    const [title, description] = group[lang];
    const ordered = group.codes ? [...works].sort((a, b) => a.code.localeCompare(b.code)) : works;
    return [{ ...group, title, description, works: ordered }];
  });

  return <section className="shell section">
    <header className="story-header collection-header">
      <p className="eyebrow">{de ? 'DIE SAMMLUNG' : 'THE COLLECTION'}</p>
      <h1>{de ? 'Alle Werke' : 'All works'}</h1>
    </header>
    {sections.length ? <Filters lang={lang} groups={sections.map(({ id, title, works }) => ({ id, title, count: works.length }))}>
      {sections.map(({ id, number, title, description, works }) => <section key={id} className="collection-group" aria-labelledby={'group-' + id}>
        <div className="collection-group-heading">
          <h2 id={'group-' + id}><span aria-hidden="true">{number}</span>{title}</h2>
          <p>{description}</p>
        </div>
        <div className="grid">{works.map((art) => <Card lang={lang} key={art.slug} art={art} />)}</div>
      </section>)}
    </Filters> : <p className="intro">{de ? 'Derzeit sind keine Gemälde ausgestellt.' : 'No paintings are currently on display.'}</p>}
  </section>;
}
