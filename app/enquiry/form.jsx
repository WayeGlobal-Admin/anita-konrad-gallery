'use client';

import { useRef, useState } from 'react';
import PaintingPicker, { PaintingLink, PaintingThumbnail } from './painting-picker';

import { galleryEmail as emailAddress } from '../../lib/site';
const copy = {
  en: {
    name: 'Name', email: 'Email', painting: 'Painting', several: 'Several paintings', general: 'General enquiry', choose: 'Choose the paintings', viewArtwork: 'Open artwork in a new tab:' ,
    country: 'Delivery country', message: 'Message', placeholder: 'Add comments', accept: 'I have read and accept the', terms: 'Artwork Notice and Terms of Enquiry',
    prepare: 'Prepare enquiry', privacy: 'Your details are used only to reply to you.', ready: 'Your enquiry is ready', copy: 'Copy enquiry',
    copied: 'Enquiry copied.', copyError: 'Select and copy the text in the box below.', to: 'Send it to', close: 'Close',
    invalid: 'Please add your name, a valid email address and a short message.',
    requireTerms: 'Please read and accept the Artwork Notice and Terms of Enquiry.',
    send: 'Send from this page', sending: 'Sending…', sent: 'Your enquiry was sent for email delivery.',
    saved: 'Your enquiry is saved in the gallery inbox.', failed: 'The form could not send your enquiry. You can retry or email the prepared text.',
  },
  de: {
    name: 'Name', email: 'E-Mail', painting: 'Gemälde', several: 'Mehrere Gemälde', general: 'Allgemeine Anfrage', choose: 'Gemälde auswählen', viewArtwork: 'Gemälde in einem neuen Tab öffnen:',
    country: 'Lieferland', message: 'Nachricht', placeholder: 'Kommentar hinzufügen', accept: 'Ich habe den folgenden Hinweis gelesen und akzeptiere die Bedingungen:',
    terms: 'Hinweise zu den Kunstwerken und Anfragebedingungen',
    prepare: 'Anfrage vorbereiten', privacy: 'Wir verwenden Ihre Angaben ausschließlich, um Ihnen zu antworten.',
    ready: 'Ihre Anfrage ist bereit', copy: 'Anfrage kopieren', copied: 'Anfrage kopiert.',
    copyError: 'Markieren und kopieren Sie den Text im Feld unten.', to: 'Senden Sie Ihre Anfrage an', close: 'Schließen',
    invalid: 'Bitte geben Sie Ihren Namen, eine gültige E-Mail-Adresse und eine kurze Nachricht ein.',
    requireTerms: 'Bitte lesen und akzeptieren Sie die Hinweise zu den Kunstwerken und die Anfragebedingungen.',
    send: 'Direkt von dieser Seite senden', sending: 'Wird gesendet …', sent: 'Ihre Anfrage wurde zum E-Mail-Versand weitergegeben.',
    saved: 'Ihre Anfrage wurde im Postfach der Galerie gespeichert.', failed: 'Die Anfrage konnte über das Formular nicht gesendet werden. Versuchen Sie es erneut oder senden Sie den vorbereiteten Text per E-Mail.',
  },
};

export default function EnquiryForm({ lang, works, selected, termsVersion, children }) {
  const t = copy[lang];
  const dialog = useRef(null);
  const ready = useRef(null);
  const [painting, setPainting] = useState(selected || 'general');
  const [draft, setDraft] = useState(null);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  function clearDraft() {
    if (draft) { setDraft(null); setFeedback(''); setSent(false); }
  }

  function prepare(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const fields = Object.fromEntries(['name', 'email', 'country', 'message', 'website'].map((key) => [key, String(data.get(key) || '').trim()]));
    setError('');
    if (!fields.name || !fields.message || !fields.email || !form.elements.email.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
      setError(t.invalid);
      return;
    }
    if (!data.has('accept')) {
      setError(t.requireTerms);
      return;
    }
    const artworks = painting === 'several' ? data.getAll('artworks') : painting === 'general' ? [] : [painting];
    const titles = works.filter(({ slug }) => artworks.includes(slug)).map(({ title }) => title);
    const paintingText = titles.length ? titles.join(', ') : painting === 'several' ? t.several : t.general;
    const text = [t.name + ': ' + fields.name, t.email + ': ' + fields.email, t.painting + ': ' + paintingText,
      t.country + ': ' + fields.country, '', fields.message].join('\n');
    setDraft({ text, payload: { ...fields, topic: painting === 'general' ? 'general' : 'art', artworks, lang, termsVersion, several: painting === 'several' } });
    setFeedback('');
    setSent(false);
    requestAnimationFrame(() => ready.current?.focus());
  }

  async function send() {
    setBusy(true);
    setFeedback('');
    try {
      const response = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(draft.payload) });
      if (!response.ok) throw new Error();
      const result = await response.json();
      setSent(true);
      setFeedback((result.emailed ? t.sent : t.saved) + ' ' + result.reference);
    } catch {
      setFeedback(t.failed);
    } finally {
      setBusy(false);
    }
  }

  return <>
    <form className="enquiry-form" method="post" action="/api/enquiry" onSubmit={prepare} noValidate onChange={clearDraft}>
      <fieldset disabled={busy}>
        <div className="enquiry-contact">
          <label>{t.name}<input name="name" autoComplete="name" maxLength={120} required /></label>
          <label>{t.email}<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
        </div>
        <PaintingPicker works={works} value={painting} labels={t} onChange={(value) => {
          setPainting(value);
          clearDraft();
        }} />
        {painting === 'several' && works.length > 0 && <fieldset className="enquiry-works">
          <legend>{t.choose}</legend>
          <div className="enquiry-options">{works.map((work) => <div className="enquiry-work" key={work.slug}>
            <label><input type="checkbox" name="artworks" value={work.slug} /><PaintingThumbnail work={work} /><span>{work.title}</span></label>
            <PaintingLink work={work} label={t.viewArtwork} />
          </div>)}</div>
        </fieldset>}
        <label>{t.country}<input name="country" autoComplete="country-name" maxLength={100} /></label>
        <label>{t.message}<textarea name="message" placeholder={t.placeholder} rows={5} maxLength={4000} required /></label>
        <label className="enquiry-trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        <div className="terms-accept">
          <input name="accept" id="enquiry-accept" type="checkbox" required aria-describedby="enquiry-terms-link" />
          <div><label htmlFor="enquiry-accept">{t.accept}</label>{' '}
            <button id="enquiry-terms-link" type="button" className="text-link" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>{t.terms}</button></div>
        </div>
        <button className="button" type="submit">{t.prepare} <span className="link-arrow" aria-hidden="true" /></button>
        <small>{t.privacy}</small>
      </fieldset>
      {error && <p className="enquiry-feedback" role="alert">{error}</p>}
    </form>
    <dialog className="enquiry-dialog" ref={dialog} aria-labelledby="enquiry-terms-title">
      <div className="dialog-heading"><h2 id="enquiry-terms-title">{t.terms}</h2><form method="dialog"><button type="submit" autoFocus>{t.close} ×</button></form></div>
      {children}
    </dialog>
    {draft && <section className="prepared-enquiry" aria-labelledby="prepared-enquiry">
      <h2 id="prepared-enquiry" ref={ready} tabIndex={-1}>{t.ready}</h2>
      <div className="prepared-actions">
        <button type="button" className="button" onClick={async () => {
          try { await navigator.clipboard.writeText(draft.text); setFeedback(t.copied); }
          catch { setFeedback(t.copyError); }
        }}>{t.copy}</button>
        <button type="button" className="text-link" disabled={busy || sent} onClick={send}>{busy ? t.sending : t.send}</button>
      </div>
      <p>{t.to} <a className="text-link" href={'mailto:' + emailAddress + '?body=' + encodeURIComponent(draft.text)}>{emailAddress}</a></p>
      <textarea className="prepared-text" readOnly aria-label={t.ready} rows={5} value={draft.text} />
      {feedback && <p role="status" className="enquiry-feedback">{feedback}</p>}
    </section>}
  </>;
}
