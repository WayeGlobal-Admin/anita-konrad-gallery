'use client';
import { useRef, useState } from 'react';
import ArtworkImage from '../../artwork-image';

export function Zoom({ art, children }) {
  const dialog = useRef(null);
  const [opened, setOpened] = useState(false);
  return <figure>
    <button className="zoom-trigger" type="button" aria-label={'Enlarge ' + art.title} onClick={() => {
      setOpened(true);
      dialog.current.showModal();
    }}>{children}<span className="zoom-label">Enlarge ↗</span></button>
    <dialog className="zoom" ref={dialog} aria-label={art.title}>
      <form method="dialog"><span>{art.title}</span><button autoFocus>Close ×</button></form>
      {opened && <a href={art.src} target="_blank" rel="noreferrer" aria-label="Open full-resolution image">
        <ArtworkImage src={art.src} alt={art.alt} width={art.width} height={art.height} />
      </a>}
    </dialog>
  </figure>;
}

export function Inquiry({ email, title }) {
  return <details className="inquiry">
    <summary className="button">Inquire about this artwork ↗</summary>
    {email ? <form onSubmit={(event) => {
      event.preventDefault();
      const fields = new FormData(event.currentTarget);
      const body = [
        'Hello, I’m interested in ' + title + '.',
        'Name: ' + fields.get('name'),
        'Country or region: ' + fields.get('country'),
        fields.get('message'),
      ].join('\n\n');
      window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent('Artwork inquiry: ' + title) + '&body=' + encodeURIComponent(body);
    }}>
      <p>This opens a draft in your email app.</p>
      <label>Your name<input name="name" autoComplete="name" maxLength={100} required /></label>
      <label>Country or region<input name="country" autoComplete="country-name" maxLength={100} required /></label>
      <label>Message (optional)<textarea name="message" rows={3} maxLength={1500} /></label>
      <button className="button" type="submit">Open email draft ↗</button>
    </form> : <p>Collector inquiries are currently unavailable.</p>}
  </details>;
}
