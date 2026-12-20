import Link from 'next/link';

export default function NotFound() {
  return <section className="shell section"><h1>Artwork not found</h1><p className="intro"><Link className="text-link" href="/artworks">Browse all works <span className="link-arrow" aria-hidden="true" /></Link></p></section>;
}
