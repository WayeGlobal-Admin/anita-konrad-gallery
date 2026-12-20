import Link from 'next/link';

export default function NotFound() {
  return <section className="shell editorial section">
    <h1>Seite nicht gefunden</h1>
    <p className="intro">Entdecken Sie die Gemälde in der Sammlung.</p>
    <Link className="button" href="/de/artworks">Alle Werke ansehen <span className="link-arrow" aria-hidden="true" /></Link>
  </section>;
}
