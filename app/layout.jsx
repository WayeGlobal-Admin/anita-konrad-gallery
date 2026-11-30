import Link from 'next/link';
import { description, name, origin } from '../lib/site';
import './gallery.css';

export const metadata = {
  metadataBase: new URL(origin),
  title: { default: name, template: '%s | ' + name },
  description,
  robots: process.env.SITE_URL ? undefined : { index: false, follow: false },
};

function Brand() {
  return <Link className="brand" href="/">Anita Konrad<span>ART GALLERY</span></Link>;
}

export default function Layout({ children }) {
  return <html lang="en"><body>
    <a className="skip" href="#main">Skip to content</a>
    <header className="bar">
      <Brand />
      <nav aria-label="Main navigation"><Link href="/#exhibition">Exhibition</Link><Link href="/artworks">All works</Link><Link href="/#artist">About</Link></nav>
      <Link className="header-action text-link" href="/artworks">Explore the collection ↗</Link>
    </header>
    <main id="main">{children}</main>
    <footer className="bar footer"><Brand /><Link className="text-link" href="/artworks">All works ↗</Link></footer>
  </body></html>;
}
