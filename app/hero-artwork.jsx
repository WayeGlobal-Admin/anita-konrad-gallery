'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import ArtworkImage from './artwork-image';
import { artworkPath } from '../lib/site';
import { localPath } from '../lib/language';

const rotationDelay = 8000;

export default function HeroArtwork({ works, lang }) {
  const [active, setActive] = useState(0);
  const figure = useRef(null);
  const art = works[active] || works[0];
  const href = localPath(artworkPath(art), lang);
  const canRotate = works.length > 1;

  useEffect(() => {
    if (!canRotate) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const timer = window.setInterval(() => {
      const element = figure.current;
      if (motion.matches || document.hidden || element.matches(':focus-within')) return;
      setActive((index) => (index + 1) % works.length);
    }, rotationDelay);
    return () => window.clearInterval(timer);
  }, [canRotate, works.length]);

  return <figure className="hero-art" ref={figure}>
    <div className="hero-art-stage">
      <Link className="hero-art-link" href={href} prefetch={false}>
        <ArtworkImage src={art.src} alt={art.alt || art.title} width={art.width} height={art.height}
          preload={art === works[0]} loading={art === works[0] ? undefined : 'eager'}
          sizes="(max-width: 760px) 90vw, 55vw" lang={lang} />
      </Link>
    </div>
  </figure>;
}
