'use client';

import Link from 'next/link';
import { germanFields } from '../../lib/artwork-german';
import ArtworkImage from '../artwork-image';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

async function post(data, action = '') {
  const response = await fetch('/api/gallery-admin' + (action ? '?action=' + action : ''), {
    method: 'POST',
    body: data,
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || 'The request failed. Please try again.');
  return result;
}

export function Login() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    try {
      await post(new FormData(event.currentTarget), 'login');
      router.refresh();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  return <form className="admin-form" method="post" action="/api/gallery-admin?action=login" onSubmit={submit}>
    <label>Administrator password<input type="password" name="password" autoComplete="current-password" maxLength={512} required /></label>
    <div><button className="button" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button></div>
    {message && <p role="alert">{message}</p>}
  </form>;
}

function ArtworkEditor({ art, categories, busy, onSave, onClose }) {
  const german = art ? germanFields(art) : {};
  const [filePreview, setFilePreview] = useState('');
  useEffect(() => () => { if (filePreview) URL.revokeObjectURL(filePreview); }, [filePreview]);

  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const fields = Object.fromEntries(
      ['title', 'code', 'category', 'status', 'alt', 'technique', 'inspiration', 'description', 'credit'].map((name) => [name, form.get(name)])
    );
    fields.german = Object.fromEntries(['title', 'alt', 'technique', 'inspiration', 'description', 'credit'].map((key) => [key, form.get('de-' + key)]));
    const dimensions = ['dimension1', 'dimension2'].map((name) => form.get(name));
    fields.size = dimensions.every((value) => value === '') ? null : dimensions.map(Number);
    onSave({ action: 'save', slug: art?.slug, fields }, form.get('image'));
  }

  return <section className="admin-editor" aria-label={art ? 'Edit artwork' : 'Add artwork'}>
    <div className="admin-row"><h2>{art ? 'Edit artwork' : 'Add artwork'}</h2><button type="button" className="admin-control" onClick={onClose}>Close editor</button></div>
    <form className="admin-edit-grid" method="post" onSubmit={submit}>
      <div>
        <div className="admin-image-preview">
          {filePreview || art ? <ArtworkImage src={filePreview || art.src + '?size=thumb'} alt={art?.alt || 'Selected artwork'} width={filePreview ? undefined : art?.width} height={filePreview ? undefined : art?.height} /> : <p>Upload a photo to preview it here.</p>}
        </div>
        <label>{art ? 'Replace image' : 'Artwork image'}<input name="image" type="file" accept="image/jpeg,image/png,image/webp" required={!art}
          onChange={(event) => setFilePreview(event.target.files?.[0] ? URL.createObjectURL(event.target.files[0]) : '')} /></label>
        <small>JPEG, PNG or WebP up to 15 MB.</small>
      </div>
      <div className="admin-form">
        <label>Title<input name="title" defaultValue={art?.title} maxLength={120} required /></label>
        <label>Artwork code<input name="code" defaultValue={art?.code} maxLength={24} /></label>
        <div className="admin-fields">
          <label>Category<select name="category" defaultValue={art?.category || categories[0]}>
            {categories.map((category) => <option key={category}>{category}</option>)}
          </select></label>
          <label>Status<select name="status" defaultValue={art?.status || 'draft'}>
            <option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option>
          </select></label>
        </div>
        <div className="admin-fields">
          <label>First dimension (cm)<input name="dimension1" type="number" min="0.01" max="10000" step="any" defaultValue={art?.size?.[0]} /></label>
          <label>Second dimension (cm)<input name="dimension2" type="number" min="0.01" max="10000" step="any" defaultValue={art?.size?.[1]} /></label>
        </div>
        <label>Image description<input name="alt" defaultValue={art?.alt} maxLength={250} required /></label>
        <label>Technique<textarea name="technique" defaultValue={art?.technique} maxLength={1500} rows={2} /></label>
        <label>Inspiration<textarea name="inspiration" defaultValue={art?.inspiration} maxLength={2500} rows={3} /></label>
        <label>About the artwork<textarea name="description" defaultValue={art?.description} maxLength={2500} rows={3} /></label>
        <label>Credit<input name="credit" defaultValue={art?.credit} maxLength={150} /></label>
        <fieldset className="artwork-translations"><legend>German catalog copy</legend>
          <label>German title<input name="de-title" defaultValue={german.title} maxLength={120} /></label>
          <label>German image description<input name="de-alt" defaultValue={german.alt} maxLength={250} /></label>
          <label>German technique<textarea name="de-technique" defaultValue={german.technique} maxLength={1500} rows={2} /></label>
          <label>German inspiration<textarea name="de-inspiration" defaultValue={german.inspiration} maxLength={2500} rows={3} /></label>
          <label>About the artwork in German<textarea name="de-description" defaultValue={german.description} maxLength={2500} rows={3} /></label>
          <label>German credit<input name="de-credit" defaultValue={german.credit} maxLength={150} /></label>
        </fieldset>
        <div className="admin-row"><button className="button" disabled={busy}>{busy ? 'Saving…' : 'Save artwork'}</button>{art && <Link className="text-link" href={'/admin/preview/' + art.slug} target="_blank" prefetch={false}>Preview saved artwork <span className="link-arrow" aria-hidden="true" /></Link>}</div>
      </div>
    </form>
  </section>;
}

function OrderList({ items, onMove, onEdit, onRemove, disabled = false }) {
  const [dragged, setDragged] = useState('');
  return <ol className="admin-order">
    {items.map((art, index) => <li key={art.slug} draggable={!disabled}
      onDragStart={(event) => {
        event.dataTransfer.setData('text/plain', art.slug);
        event.dataTransfer.effectAllowed = 'move';
        setDragged(art.slug);
      }}
      onDragEnd={() => setDragged('')}
      onDragOver={(event) => { if (dragged) event.preventDefault(); }}
      onDrop={(event) => {
        if (!dragged) return;
        event.preventDefault();
        onMove(dragged, index);
        setDragged('');
      }}>
      <span className="admin-handle" aria-hidden="true">⠿</span>
      <ArtworkImage src={art.src + '?size=thumb'} alt="" width={art.width} height={art.height} loading="lazy" />
      <div className="admin-item-title"><strong>{art.title}</strong><small>{art.category} · {art.status}</small></div>
      <div className="admin-row admin-item-actions">
        <button type="button" className="admin-control" aria-label={'Move ' + art.title + ' up'} disabled={disabled || index === 0} onClick={() => onMove(art.slug, index - 1)}>↑</button>
        <button type="button" className="admin-control" aria-label={'Move ' + art.title + ' down'} disabled={disabled || index === items.length - 1} onClick={() => onMove(art.slug, index + 1)}>↓</button>
        {onEdit && <button type="button" className="admin-control" disabled={disabled} onClick={() => onEdit(art.slug)}>Edit</button>}
        {onRemove && <button type="button" className="admin-control" disabled={disabled} onClick={() => onRemove(art.slug)}>Remove</button>}
      </div>
    </li>)}
  </ol>;
}

function move(order, slug, index) {
  const next = [...order];
  const from = next.indexOf(slug);
  if (from < 0 || index === from || index < 0 || index >= next.length) return order;
  next.splice(from, 1);
  next.splice(index, 0, slug);
  return next;
}

export function Admin({ initial, categories }) {
  const router = useRouter();
  const [state, setState] = useState(initial);
  const [view, setView] = useState('artworks');
  const [editor, setEditor] = useState(null);
  const [order, setOrder] = useState(initial.artworks.map((art) => art.slug));
  const [hero, setHero] = useState(initial.hero);
  const [featured, setFeatured] = useState(initial.featured);
  const [candidate, setCandidate] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);
  const bySlug = new Map(state.artworks.map((art) => [art.slug, art]));
  const ordered = order.map((slug) => bySlug.get(slug));
  const published = ordered.filter((art) => art.status === 'published');
  const opening = hero || state.artworks.find((art) => art.status === 'published')?.slug;
  const choices = published.filter((art) => art.slug !== opening && !featured.includes(art.slug));
  const orderChanged = order.some((slug, index) => state.artworks[index]?.slug !== slug);
  const exhibitionChanged = hero !== state.hero || featured.join(',') !== state.featured.join(',');

  async function save(change, image) {
    setNotice(null);
    setBusy(true);
    try {
      const data = new FormData();
      data.set('change', JSON.stringify({ ...change, revision: state.revision }));
      if (image?.size) data.set('image', image);
      const updated = await post(data);
      setState(updated);
      if (change.action === 'order') setOrder(updated.artworks.map((art) => art.slug));
      if (change.action === 'save') {
        setOrder((current) => current.includes(updated.savedSlug) ? current : [...current, updated.savedSlug]);
        setEditor(null);
        setHero((current) => current === state.hero || (current === updated.savedSlug && updated.artworks.find((art) => art.slug === current)?.status !== 'published') ? updated.hero : current);
        setFeatured((current) => current.filter((slug) => updated.artworks.some((art) => art.slug === slug && art.status === 'published')));
      }
      setNotice({ text: 'Changes saved.' });
      router.refresh();
    } catch (error) {
      setNotice({ text: error.message, error: true });
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    try {
      await post(new FormData(), 'logout');
      router.refresh();
    } catch (error) {
      setNotice({ text: error.message, error: true });
    }
  }

  return <section className="shell section admin">
    <div className="admin-row admin-heading"><div><p className="eyebrow">PRIVATE WORKSPACE</p><h1>Gallery admin</h1></div>
      <div className="admin-row"><Link className="text-link" href="/admin/enquiries">Enquiry inbox</Link><Link className="text-link" href="/" prefetch={false}>View gallery <span className="link-arrow" aria-hidden="true" /></Link><button type="button" className="admin-control" disabled={busy} onClick={logout}>Sign out</button></div>
    </div>
    <div className="filters" role="group" aria-label="Administration section">
      <button type="button" aria-pressed={view === 'artworks'} disabled={busy} onClick={() => setView('artworks')}>Artworks</button>
      <button type="button" aria-pressed={view === 'exhibition'} disabled={busy} onClick={() => setView('exhibition')}>Homepage exhibition</button>
    </div>
    {notice && <p className="admin-notice" role={notice.error ? 'alert' : 'status'}>{notice.text}</p>}
    {view === 'artworks' ? <>
      <div className="admin-row admin-heading">
        <div><h2>Collection order</h2><p className="muted">Drag artworks or use the arrows. Only published works appear in the gallery.</p></div>
        <div className="admin-row">
          <button className="admin-control" type="button" disabled={busy} onClick={() => setEditor('new')}>Add artwork</button>
          <button className="button" type="button" disabled={busy || !orderChanged} onClick={() => save({ action: 'order', order })}>Save order</button>
        </div>
      </div>
      {editor && <ArtworkEditor key={editor} art={bySlug.get(editor)} categories={categories} busy={busy} onSave={save} onClose={() => setEditor(null)} />}
      <OrderList items={ordered} disabled={busy} onEdit={setEditor} onMove={(slug, index) => setOrder((current) => move(current, slug, index))} />
    </> : <section className="admin-exhibition">
      <div className="admin-row admin-heading"><div><h2>Homepage exhibition</h2><p className="muted">Choose an opening painting and arrange the featured works below it.</p></div>
        <button className="button" type="button" disabled={busy || !exhibitionChanged || featured.includes(opening)} onClick={() => save({ action: 'exhibition', hero, featured })}>Publish exhibition</button>
      </div>
      <label>Opening painting <select value={hero} onChange={(event) => {
        const selected = event.target.value;
        setHero(selected);
        setFeatured((current) => current.filter((slug) => slug !== (selected || state.artworks.find((art) => art.status === 'published')?.slug)));
      }}><option value="">First published artwork</option>{published.map((art) => <option key={art.slug} value={art.slug}>{art.title}</option>)}</select></label>
      {opening && <div className="admin-image-preview admin-hero-preview"><ArtworkImage src={bySlug.get(opening).src + '?size=thumb'} alt={bySlug.get(opening).alt} width={bySlug.get(opening).width} height={bySlug.get(opening).height} /></div>}
      <h3>Featured works</h3>
      <div className="admin-row">
        <select aria-label="Choose an artwork to feature" value={choices.some((art) => art.slug === candidate) ? candidate : ''} onChange={(event) => setCandidate(event.target.value)}>
          <option value="">Choose an artwork</option>{choices.map((art) => <option key={art.slug} value={art.slug}>{art.title}</option>)}
        </select>
        <button type="button" className="admin-control" disabled={busy || !choices.some((art) => art.slug === candidate)} onClick={() => {
          setFeatured((current) => [...current, candidate]);
          setCandidate('');
        }}>Add featured work</button>
      </div>
      <OrderList items={featured.map((slug) => bySlug.get(slug))} disabled={busy}
        onMove={(slug, index) => setFeatured((current) => move(current, slug, index))}
        onRemove={(slug) => setFeatured((current) => current.filter((item) => item !== slug))} />
    </section>}
  </section>;
}
