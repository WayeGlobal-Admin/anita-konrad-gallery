import { notFound } from 'next/navigation';
import { signedIn } from '../../../../../lib/gallery-auth';
import { readGallery } from '../../../../../lib/gallery-store';
import ArtworkDetail from '../../../../artworks/[slug]/detail';

export const metadata = { title: 'Private artwork preview', robots: { index: false, follow: false } };

export default async function Preview({ params }) {
  if (!(await signedIn())) notFound();
  const { slug } = await params;
  const gallery = await readGallery();
  const art = gallery.artworks.find((item) => item.slug === slug);
  if (!art) notFound();
  return <ArtworkDetail art={art} preview />;
}
