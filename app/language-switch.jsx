'use client';

import { useEffect, useRef, useState } from 'react';
import { localPath } from '../lib/language';

export default function LanguageSwitch({ lang, path, query }) {
  const [pending, setPending] = useState(null);
  const timer = useRef(null);

  useEffect(() => {
    function reset() {
      window.clearTimeout(timer.current);
      setPending(null);
    }
    window.addEventListener('pageshow', reset);
    return () => {
      window.removeEventListener('pageshow', reset);
      window.clearTimeout(timer.current);
    };
  }, []);

  function choose(event, language) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.clearTimeout(timer.current);
    if (language === lang) {
      setPending(null);
      return;
    }
    const destination = event.currentTarget.href;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.location.assign(destination);
      return;
    }
    setPending(language);
    timer.current = window.setTimeout(() => window.location.assign(destination), 220);
  }

  return <div className="language-switch" role="group" aria-label={lang === 'de' ? 'Sprache' : 'Language'} data-language={pending || lang}>
    {[[ 'en', 'English' ], [ 'de', 'Deutsch' ]].map(([language, label]) => (
      <a key={language} href={localPath(path, language) + (query ? '?' + query : '')} hrefLang={language} lang={language}
        aria-current={language === lang ? 'true' : undefined} onClick={(event) => choose(event, language)}>{label}</a>
    ))}
  </div>;
}
