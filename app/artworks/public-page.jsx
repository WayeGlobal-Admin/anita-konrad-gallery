import { alternates } from '../../lib/language';
import { readPublished } from '../../lib/gallery-store';
import { Card } from '../gallery';
import Filters from './filters';

// Chapters and painting order follow the reference design (the #works section of the
// Anita Konrad site artifact). Paintings not in the reference go to "From the Archive".
const groups = [
  { id: 'figures', slugs: ['dance-among-the-stars', 'textured-blossoms', 'the-modern-woman', 'living-tradition', 'red-in-the-rain'],
    en: ['Figures', 'Women who open, bloom and dance.'], de: ['Figuren', 'Frauen, die sich öffnen, blühen und tanzen.'] },
  { id: 'landscapes', slugs: ['autumn-in-the-alps', 'spring-in-the-alps', 'ember-sky', 'the-birch-path', 'where-the-river-turns'],
    en: ['Landscapes', 'Mountains, lakes and skies on fire.'], de: ['Landschaften', 'Berge, Seen und brennende Himmel.'] },
  { id: 'cityscapes', slugs: ['autumn-skyline', 'old-city-modern-view'],
    en: ['Cityscapes', 'Old towns and skylines melting into water.'], de: ['Stadtansichten', 'Altstädte und Silhouetten, die im Wasser zerfließen.'] },
  { id: 'florals', slugs: ['abstract-blossom', 'spring-meadow'],
    en: ['Florals', 'Blossoms you want to touch.'], de: ['Blumen', 'Blüten, die man berühren möchte.'] },
  { id: 'abstract', slugs: ['elegance', 'brass-lines', 'a-symbol-of-freedom', 'king-eight'],
    en: ['Abstract', 'Gold, line, net and a crowned cat.'], de: ['Abstrakt', 'Gold, Linie, Netz und eine gekrönte Katze.'] },
  { id: 'wildlife', slugs: ['bavarian-stag', 'bavarian-deer'],
    en: ['Wildlife', 'Creatures of field and forest.'], de: ['Wildtiere', 'Tiere aus Feld und Wald.'] },
  { id: 'archive', en: ['From the Archive', 'More paintings by Anita Konrad.'], de: ['Aus dem Archiv', 'Weitere Gemälde von Anita Konrad.'] },
];
const groupBySlug = new Map(groups.flatMap(({ id, slugs = [] }) => slugs.map((slug) => [slug, id])));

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
  for (const art of artworks) byGroup.get(groupBySlug.get(art.slug) || 'archive').push(art);
  const sections = groups.flatMap((group) => {
    const works = byGroup.get(group.id);
    if (!works.length) return [];
    const [title, description] = group[lang];
    const ordered = group.slugs ? [...works].sort((a, b) => group.slugs.indexOf(a.slug) - group.slugs.indexOf(b.slug)) : works;
    return [{ ...group, title, description, works: ordered }];
  });

  return <section className="shell section">
    <header className="story-header collection-header">
      <p className="eyebrow">{de ? 'DIE SAMMLUNG' : 'THE COLLECTION'}</p>
      <h1>{de ? 'Alle Werke' : 'All works'}</h1>
    </header>
    {sections.length ? <Filters lang={lang} groups={sections.map(({ id, title, works }) => ({ id, title, count: works.length }))}>
      {sections.map(({ id, title, description, works }) => <section key={id} className="collection-group" aria-labelledby={'group-' + id}>
        <div className="collection-group-heading">
          <h2 id={'group-' + id}>{title}</h2>
          <p>{description}</p>
        </div>
        <div className="grid">{works.map((art) => <Card lang={lang} key={art.slug} art={art} subject={id === 'archive' ? undefined : title} />)}</div>
      </section>)}
    </Filters> : <p className="intro">{de ? 'Derzeit sind keine Gemälde ausgestellt.' : 'No paintings are currently on display.'}</p>}
  </section>;
}
