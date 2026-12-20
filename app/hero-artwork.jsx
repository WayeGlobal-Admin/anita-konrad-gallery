'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import ArtworkImage from './artwork-image';
import ArtworkZoom from './artwork-zoom';
import { artworkPath } from '../lib/site';
import { categoryName, localPath } from '../lib/language';

const rotationDelay = 8000;
const fadeDuration = 1100;

// Resolves once the image is downloaded and decoded, so a slide never appears half-loaded.
function preload(src) {
  const image = new Image();
  image.src = src;
  return (image.decode ? image.decode() : new Promise((resolve, reject) => { image.onload = resolve; image.onerror = reject; }));
}

function Slide({ art, lang, state, preloadImage, interactive }) {
  const ratio = art.width && art.height ? art.width / art.height : 0.75;
  const image = <ArtworkImage src={art.src} alt={interactive ? art.alt || art.title : ''} width={art.width} height={art.height}
    preload={preloadImage} loading="eager" sizes="(max-width: 760px) 90vw, 55vw" lang={lang} />;
  const caption = <figcaption className="hero-art-caption"><b>{art.title}</b>{art.category && <span>{categoryName(art.category, lang)}</span>}</figcaption>;
  if (!interactive) {
    return <figure className="hero-art-frame" data-state={state} style={{ '--art-ratio': ratio }} aria-hidden="true" inert>
      <div className="hero-art-viewer"><span className="hero-art-link">{image}</span></div>
      {caption}
    </figure>;
  }
  return <figure className="hero-art-frame" data-state={state} style={{ '--art-ratio': ratio }}>
    <ArtworkZoom art={art} lang={lang} className="hero-art-viewer">
      <Link className="hero-art-link" href={localPath(artworkPath(art), lang)} prefetch={false}>{image}</Link>
    </ArtworkZoom>
    {caption}
  </figure>;
}

export default function HeroArtwork({ works, lang }) {
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState(null);
  const [rotated, setRotated] = useState(false);
  const figure = useRef(null);
  const current = useRef(0);
  const art = works[active] || works[0];
  const canRotate = works.length > 1;

  useEffect(() => {
    if (!canRotate) return;
    const hover = window.matchMedia('(hover: hover)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let busy = false;
    let stopped = false;
    let fade;
    const timer = window.setInterval(() => {
      const element = figure.current;
      if (busy || document.hidden || element.matches(':focus-within') || (hover.matches && element.matches(':hover'))) return;
      busy = true;
      const previous = current.current;
      const next = (previous + 1) % works.length;
      // Switch only once the next painting is ready; a failed load just shows its placeholder.
      preload(works[next].src).catch(() => {}).then(() => {
        if (stopped) return;
        current.current = next;
        setRotated(true);
        setLeaving(motion.matches ? null : previous);
        setActive(next);
        fade = window.setTimeout(() => { setLeaving(null); busy = false; }, motion.matches ? 0 : fadeDuration);
      });
    }, rotationDelay);
    return () => { stopped = true; window.clearInterval(timer); window.clearTimeout(fade); };
  }, [canRotate, works]);

  return <div className="hero-art" ref={figure}>
    <div className="hero-art-stage">
      {leaving !== null && works[leaving] && <Slide key={'leave-' + works[leaving].slug} art={works[leaving]} lang={lang} state="leave" />}
      <Slide key={art.slug} art={art} lang={lang} state={rotated ? 'enter' : undefined} preloadImage={active === 0 && !rotated} interactive />
    </div>
  </div>;
}
