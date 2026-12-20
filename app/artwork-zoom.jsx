'use client';

import { artworkLabel } from '../lib/site';

import { useId, useRef, useState } from 'react';
import ArtworkImage from './artwork-image';
import './artwork-zoom.css';

const ZOOM_SCALE = 2;
const clamp = (value) => Math.min(100, Math.max(0, value));
const zoomStyle = { '--artwork-zoom-scale': ZOOM_SCALE };

const labels = {
  en: {
    open: 'Magnify', close: 'Close', fit: 'Fit painting', zoom: 'Zoom in',
    original: 'Open full-resolution image', region: 'Magnified painting',
    help: 'Drag the painting or use the arrow keys to explore.',
  },
  de: {
    open: 'Vergrößern', close: 'Schließen', fit: 'Ganzes Gemälde zeigen', zoom: 'Heranzoomen',
    original: 'Bild in voller Auflösung öffnen', region: 'Vergrößertes Gemälde',
    help: 'Ziehen Sie das Gemälde oder verwenden Sie die Pfeiltasten, um Details zu erkunden.',
  },
};

const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

function MagnifierIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
    <circle cx="10.5" cy="10.5" r="5.75" />
    <path d="m15 15 4.5 4.5M8 10.5h5m-2.5-2.5v5" />
  </svg>;
}

function Inspection({ art, lang, text }) {
  const [magnified, setMagnified] = useState(true);
  const surface = useRef(null);
  const position = useRef({ x: 50, y: 50 });
  const drag = useRef(null);
  const instructions = useId();

  function pan(x, y) {
    position.current = { x: clamp(x), y: clamp(y) };
    surface.current.style.setProperty('--pan-x', `${position.current.x}%`);
    surface.current.style.setProperty('--pan-y', `${position.current.y}%`);
  }

  function startDrag(event) {
    if (!magnified || event.button !== 0) return;
    const area = event.currentTarget;
    const { width, height } = area.getBoundingClientRect();
    if (!width || !height) return;
    drag.current = { pointer: event.pointerId, left: event.clientX, top: event.clientY, width, height, ...position.current };
    area.setPointerCapture(event.pointerId);
    area.dataset.dragging = '';
    area.focus({ preventScroll: true });
  }

  function moveDrag(event) {
    const start = drag.current;
    if (start?.pointer !== event.pointerId) return;
    const extraScale = ZOOM_SCALE - 1;
    pan(start.x - (event.clientX - start.left) * 100 / (start.width * extraScale),
      start.y - (event.clientY - start.top) * 100 / (start.height * extraScale));
  }

  return <>
    <div className="artwork-inspector-tools">
      <button type="button" onClick={() => setMagnified(!magnified)}>{magnified ? text.fit : text.zoom}</button>
      <a className="text-link" href={art.src} target="_blank" rel="noreferrer">{text.original} <span className="link-arrow" aria-hidden="true" /></a>
    </div>
    <div className="artwork-pan" ref={surface} data-magnified={magnified || undefined} role="region"
      aria-label={text.region} aria-describedby={magnified ? instructions : undefined} tabIndex={magnified ? 0 : -1}
      onDragStart={(event) => event.preventDefault()} onPointerDown={startDrag} onPointerMove={moveDrag}
      onLostPointerCapture={(event) => {
        if (drag.current?.pointer !== event.pointerId) return;
        drag.current = null;
        delete event.currentTarget.dataset.dragging;
      }}
      onKeyDown={(event) => {
        const direction = directions[event.key];
        if (!magnified || !direction) return;
        event.preventDefault();
        pan(position.current.x + direction[0] * 12.5, position.current.y + direction[1] * 12.5);
      }}>
      <ArtworkImage lang={lang} src={art.src} alt={art.alt} width={art.width} height={art.height} />
    </div>
    {magnified && <p className="artwork-inspector-help" id={instructions}>{text.help}</p>}
  </>;
}

export default function ArtworkZoom({ art, lang, openOnImage = false, children }) {
  const dialog = useRef(null);
  const loupe = useRef(null);
  const [opened, setOpened] = useState(false);
  const [requested, setRequested] = useState(false);
  const [ready, setReady] = useState(false);
  const text = labels[lang];
  const caption = `${text.open}: ${art.title}`;

  function hideLoupe() {
    delete loupe.current.dataset.active;
  }

  function follow(event) {
    const image = event.target;
    if (event.pointerType === 'touch' || !(image instanceof HTMLImageElement) || !image.complete || !image.naturalWidth) {
      hideLoupe();
      return;
    }

    const area = event.currentTarget.getBoundingClientRect();
    const bounds = image.getBoundingClientRect();
    const mask = loupe.current;
    mask.style.left = `${bounds.left - area.left}px`;
    mask.style.top = `${bounds.top - area.top}px`;
    mask.style.height = `${bounds.height}px`;
    mask.style.setProperty('--loupe-image-width', `${bounds.width}px`);
    mask.style.setProperty('--loupe-x', `${event.clientX - bounds.left}px`);
    mask.style.setProperty('--loupe-y', `${event.clientY - bounds.top}px`);
    mask.dataset.active = '';
    if (!requested) setRequested(true);
  }

  function open() {
    hideLoupe();
    setOpened(true);
    dialog.current.showModal();
  }

  return <>
    <div className="artwork-viewer" style={zoomStyle} onPointerMove={follow} onPointerLeave={hideLoupe}>
      {openOnImage ? <button className="artwork-zoom-picture" type="button" aria-label={caption} aria-haspopup="dialog" onClick={open}>
        {children}<span className="artwork-zoom-icon"><MagnifierIcon /></span>
      </button> : <>
        {children}
        <button className="artwork-zoom-icon" type="button" aria-label={caption} aria-haspopup="dialog" onClick={open}><MagnifierIcon /></button>
      </>}
      <div className="artwork-loupe" ref={loupe} data-ready={ready || undefined} aria-hidden="true">
        <div className="artwork-loupe-glass">{requested && <img src={art.src} alt="" draggable={false} onLoad={() => setReady(true)} />}</div>
      </div>
    </div>
    <dialog className="artwork-inspector" ref={dialog} style={zoomStyle} aria-label={art.title} onClose={() => setOpened(false)}>
      <header className="artwork-inspector-header">
        <span>{artworkLabel(art)}</span>
        <button className="artwork-inspector-close" type="button" aria-label={text.close} autoFocus onClick={() => dialog.current.close()}>×</button>
      </header>
      {opened && <Inspection art={art} lang={lang} text={text} />}
    </dialog>
  </>;
}
