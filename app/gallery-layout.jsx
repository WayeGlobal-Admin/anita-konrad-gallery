import { Suspense } from 'react';
import { description, name, origin } from '../lib/site';
import { localPath } from '../lib/language';
import Navigation from './navigation';
import './gallery.css';

export const metadata = {
  metadataBase: new URL(origin),
  title: { default: name, template: '%s | ' + name },
  description,
  robots: process.env.SITE_URL ? undefined : { index: false, follow: false },
};

function Brand({ lang }) {
  return <a className="brand" href={localPath('/', lang)}>Anita Konrad<span>{lang === 'de' ? 'KUNSTGALERIE' : 'ART GALLERY'}</span></a>;
}

export default function GalleryLayout({ children, lang }) {
  return <html lang={lang}>
    <head>
      <link rel="describedby" href="/llms.txt" />
      <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
    </head>
    <body>
    <a className="skip" href="#main">{lang === 'de' ? 'Zum Inhalt' : 'Skip to content'}</a>
    <header className="bar gallery-nav">
      <Brand lang={lang} />
      <Suspense fallback={null}><Navigation lang={lang} /></Suspense>
    </header>
    <main id="main">{children}</main>
    <footer className="bar footer"><Brand lang={lang} /><a className="text-link" href={localPath('/enquiry', lang)}>{lang === 'de' ? 'Anfrage' : 'Enquire'} ↗</a></footer>
  </body></html>;
}
