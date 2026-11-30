import { readPublished } from '../../lib/gallery-store';
import { Card } from '../gallery';
import Filters from './filters';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'All artworks',
  description: 'Browse the complete painting collection by Anita Konrad, including landscapes, cityscapes, florals and abstract works.',
  alternates: { canonical: '/artworks' },
};

export default async function Collection() {
  const { artworks } = await readPublished();
  return <section className="shell section">
    <p className="eyebrow">THE COLLECTION</p><h1>All works</h1>
    <p className="intro">Browse the archive by subject or open a painting for a closer look.</p>
    {artworks.length ? <Filters groups={artworks.map((art) => art.category)}>{artworks.map((art) => <Card key={art.slug} art={art} />)}</Filters>
      : <p className="intro">No paintings are currently on display.</p>}
  </section>;
}
