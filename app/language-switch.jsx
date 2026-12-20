'use client';

import { useEffect, useRef, useState } from 'react';
import { localPath } from '../lib/language';

const loadingMessage = { en: 'Loading English…', de: 'Deutsch wird geladen …' };

export default function LanguageSwitch({ lang, path, query }) {
  const [pending, setPending] = useState(null);
  const timer = useRef(null);

  useEffect(() => {
    function reset(event) {
      if (!event.persisted) return;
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
    if (language === pending) return;
    window.clearTimeout(timer.current);
    if (language === lang) {
      setPending(null);
      return;
    }
    const destination = event.currentTarget.href;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPending(language);
    // Give the loading message a frame to paint even when the slider animation is disabled.
    timer.current = window.setTimeout(() => window.location.assign(destination), reduceMotion ? 40 : 220);
  }

  return <>
    <div className="language-switch" role="group" aria-label={lang === 'de' ? 'Sprache' : 'Language'} data-language={pending || lang}>
      {[[ 'en', 'English' ], [ 'de', 'Deutsch' ]].map(([language, label]) => (
        <a key={language} href={localPath(path, language) + (query ? '?' + query : '')} hrefLang={language} lang={language} aria-label={label}
          aria-current={language === lang ? 'true' : undefined} onClick={(event) => choose(event, language)}>{language.toUpperCase()}</a>
      ))}
    </div>
    <div className="language-switch-status" role="status">
      {pending && <span className="language-switch-message" lang={pending}>
        <span className="language-switch-spinner" aria-hidden="true" />
        {loadingMessage[pending]}
      </span>}
    </div>
  </>;
}
