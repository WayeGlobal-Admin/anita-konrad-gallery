'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { localPath, nav } from '../lib/language';

export default function Navigation({ lang }) {
  const pathname = usePathname();
  const query = useSearchParams().toString();
  const base = pathname.replace(/^\/de(?=\/|$)/, '') || '/';
  const switchable = base === '/' || nav(lang).some(([path]) => path === base) || base.startsWith('/artworks/');
  const other = lang === 'de' ? 'en' : 'de';
  const enquiryLabel = lang === 'de' ? 'Anfrage' : 'Enquire';

  return <>
    <nav aria-label={lang === 'de' ? 'Hauptnavigation' : 'Main navigation'}>
      {nav(lang).map(([path, label]) => <a key={path} className={path === '/enquiry' ? 'nav-enquiry' : undefined} href={localPath(path, lang)} aria-current={base === path ? 'page' : undefined}>{label}</a>)}
    </nav>
    <div className="nav-utility">
      <a className="nav-collection text-link" href={localPath('/artworks', lang)}>{lang === 'de' ? 'Sammlung entdecken' : 'Explore the collection'} ↗</a>
      <a className="nav-enquiry-mobile" href={localPath('/enquiry', lang)} aria-current={base === '/enquiry' ? 'page' : undefined}>{enquiryLabel}</a>
      {switchable && <a className="language-switch" href={localPath(switchable ? base : '/', other) + (switchable && query ? '?' + query : '')}
      hrefLang={other} aria-label={other === 'de' ? 'Switch to German' : 'Zu Englisch wechseln'}>
      <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg>
      {other.toUpperCase()}
      </a>}
    </div>
  </>;
}
