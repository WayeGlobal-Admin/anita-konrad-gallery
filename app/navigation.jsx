'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { localPath, nav } from '../lib/language';

export default function Navigation({ lang }) {
  const pathname = usePathname();
  const query = useSearchParams().toString();
  const base = pathname.replace(/^\/de(?=\/|$)/, '') || '/';
  const links = nav(lang);
  const inCollection = base.startsWith('/artworks/');
  const switchable = inCollection || links.some(([path]) => path === base);
  const other = lang === 'de' ? 'en' : 'de';

  return <>
    <nav aria-label={lang === 'de' ? 'Hauptnavigation' : 'Main navigation'}>
      {links.map(([path, label]) => (
        <a key={path} href={localPath(path, lang)}
          aria-current={base === path ? 'page' : path === '/artworks' && inCollection ? 'location' : undefined}>
          {label}
        </a>
      ))}
    </nav>
    {switchable && <a className="language-switch" href={localPath(base, other) + (query ? '?' + query : '')}
      hrefLang={other} aria-label={other === 'de' ? 'Switch to German' : 'Zu Englisch wechseln'}>
      <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" />
      </svg>
      {other.toUpperCase()}
    </a>}
  </>;
}
