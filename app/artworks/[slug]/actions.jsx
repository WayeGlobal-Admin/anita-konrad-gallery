'use client';
import { useRef, useState } from 'react';
import ArtworkImage from '../../artwork-image';

export function Zoom({ art, children, lang }) {
  const dialog = useRef(null);
  const [opened, setOpened] = useState(false);
  return <figure>
    <button className="zoom-trigger" type="button" aria-label={(lang === 'de' ? 'Vergrößern: ' : 'Enlarge ') + art.title} onClick={() => {
      setOpened(true);
      dialog.current.showModal();
    }}>{children}<span className="zoom-label">{lang === 'de' ? 'Vergrößern' : 'Enlarge'} ↗</span></button>
    <dialog className="zoom" ref={dialog} aria-label={art.title}>
      <form method="dialog"><span>{art.title}</span><button autoFocus>{lang === 'de' ? 'Schließen' : 'Close'} ×</button></form>
      {opened && <a href={art.src} target="_blank" rel="noreferrer" aria-label={lang === 'de' ? 'Bild in voller Auflösung öffnen' : 'Open full-resolution image'}>
        <ArtworkImage lang={lang} src={art.src} alt={art.alt} width={art.width} height={art.height} />
      </a>}
    </dialog>
  </figure>;
}
