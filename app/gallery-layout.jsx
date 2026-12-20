import { Suspense } from 'react';
import { headers } from 'next/headers';
import Link from 'next/link';
import { description, name, origin } from '../lib/site';
import { localPath } from '../lib/language';
import Navigation from './navigation';
import { themeScript } from '../lib/theme';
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

export default async function GalleryLayout({ children, lang }) {
  // The CSP only lets inline scripts with this request's nonce run (see proxy.js).
  const nonce = (await headers()).get('x-gallery-nonce') || undefined;
  return <html lang={lang} translate="no" className="notranslate" suppressHydrationWarning>
    <head>
      <script nonce={nonce} dangerouslySetInnerHTML={{ __html: themeScript }} />
      <meta name="google" content="notranslate" />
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
      <footer className="site-footer">
        <p>© 2026 Waye Global LLC <span aria-hidden="true">·</span> {lang === 'de' ? 'Alle Rechte vorbehalten' : 'All rights reserved'}</p>
        <Link className="text-link" href={localPath('/terms', lang)}>{lang === 'de' ? 'Geschäftsbedingungen' : 'Terms and Conditions'}</Link>
      </footer>
    </body>
  </html>;
}
