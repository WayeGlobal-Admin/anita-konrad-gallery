import { alternates } from '../../lib/language';
import { readPublished } from '../../lib/gallery-store';
import { Card } from '../gallery';
import Filters from './filters';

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
  return <section className="shell section">
    <header className="story-header collection-header">
    <p className="eyebrow">{de ? 'DIE SAMMLUNG' : 'THE COLLECTION'}</p><h1>{de ? 'Alle Werke' : 'All works'}</h1>
    <p className="intro">{de ? 'Filtern Sie nach Motiv oder öffnen Sie ein Gemälde für eine nähere Ansicht.' : 'Browse the archive by subject or open a painting for a closer look.'}</p>
    </header>
    {artworks.length ? <Filters lang={lang} groups={artworks.map((art) => art.category)}>{artworks.map((art) => <Card lang={lang} key={art.slug} art={art} />)}</Filters>
      : <p className="intro">{de ? 'Derzeit sind keine Gemälde ausgestellt.' : 'No paintings are currently on display.'}</p>}
  </section>;
}
