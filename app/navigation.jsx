'use client';

import Link from 'next/link';
import LanguageSwitch from './language-switch';
import ThemeToggle from './theme-toggle';
import { useLayoutEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { localPath, nav } from '../lib/language';

const icons = {
  '/': 'm3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
  '/artworks': 'M3 4h18v16H3z M3 17l5-5 4 4 3-3 6 6 M16.5 9h.01',
  '/artist': 'M20 21v-2a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v2 M12 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  '/ripple-record': 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10z M12 12h.01',
  '/enquiry': 'M3 5h18v14H3z m0 0 9 7 9-7',
};

export default function Navigation({ lang }) {
  const navigation = useRef(null);
  const pathname = usePathname();
  const query = useSearchParams().toString();
  const base = pathname.replace(/^\/de(?=\/|$)/, '') || '/';
  const links = nav(lang);
  const inCollection = base.startsWith('/artworks/');
  const switchable = inCollection || base === '/terms' || links.some(([path]) => path === base);

  useLayoutEffect(() => {
    const element = navigation.current;
    const active = element.querySelector('[aria-current]');
    if (!active) {
      delete element.dataset.indicator;
      return;
    }
    function alignIndicator() {
      const navRect = element.getBoundingClientRect();
      const rect = active.getBoundingClientRect();
      element.style.setProperty('--nav-x', (rect.left - navRect.left - element.clientLeft) + 'px');
      element.style.setProperty('--nav-y', (rect.top - navRect.top - element.clientTop) + 'px');
      element.style.setProperty('--nav-width', rect.width + 'px');
      element.style.setProperty('--nav-height', rect.height + 'px');
      element.dataset.indicator = 'ready';
    }
    alignIndicator();
    const observer = new ResizeObserver(alignIndicator);
    observer.observe(element);
    element.querySelectorAll('a').forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [base, lang]);

  return <>
    <nav ref={navigation} aria-label={lang === 'de' ? 'Hauptnavigation' : 'Main navigation'}>
      <span className="nav-indicator" aria-hidden="true" />
      {links.map(([path, label]) => (
        <Link key={path} href={localPath(path, lang)}
          aria-current={base === path ? 'page' : path === '/artworks' && inCollection ? 'location' : undefined}>
          <svg className="nav-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
            <path d={icons[path]} />
          </svg>
          <span>{label}</span>
        </Link>
      ))}
    </nav>
    <div className="header-tools">
      {switchable && <LanguageSwitch lang={lang} path={base} query={query} />}
      <ThemeToggle lang={lang} />
    </div>
  </>;
}
