'use client';

import { useRef } from 'react';

export function PaintingLink({ work, label }) {
  if (!work) return null;
  const text = label + ' ' + work.title;
  return <a href={work.href} target="_blank" rel="noopener" className="painting-jump" aria-label={text} title={text}>
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 5h6v6m0-6-9 9m9-1v6H5V5h6" />
    </svg>
  </a>;
}

export function PaintingThumbnail({ work }) {
  return <img className="painting-thumbnail" src={work.thumbnail} alt="" width="42" height="42" loading="lazy" />;
}

export default function PaintingPicker({ works, value, onChange, labels }) {
  const picker = useRef(null);
  const trigger = useRef(null);
  const selected = works.find((work) => work.slug === value);
  const display = selected?.title || (value === 'several' ? labels.several : labels.general);

  function choose(next) {
    onChange(next);
    picker.current.open = false;
    trigger.current.focus();
  }

  return <div className="painting-picker">
    <span className="painting-picker-label" id="painting-picker-label">{labels.painting}</span>
    <div className="painting-picker-current">
      <details ref={picker} onKeyDown={(event) => {
        if (event.key === 'Escape' && picker.current.open) {
          event.preventDefault();
          picker.current.open = false;
          trigger.current.focus();
        }
      }} onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) picker.current.open = false;
      }}>
        <summary ref={trigger} aria-labelledby="painting-picker-label painting-picker-value">
          {selected && <PaintingThumbnail work={selected} />}
          <span id="painting-picker-value">{display}</span>
          <svg className="painting-chevron" aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </summary>
        <ul className="painting-menu" aria-labelledby="painting-picker-label">
          {['general', 'several'].map((option) => <li key={option}>
            <button type="button" aria-pressed={value === option} onClick={() => choose(option)}>{labels[option]}</button>
          </li>)}
          {works.map((work) => <li key={work.slug}>
            <button type="button" aria-pressed={value === work.slug} onClick={() => choose(work.slug)}>
              <PaintingThumbnail work={work} /><span>{work.title}</span>
            </button>
            <PaintingLink work={work} label={labels.viewArtwork} />
          </li>)}
        </ul>
      </details>
      <PaintingLink work={selected} label={labels.viewArtwork} />
    </div>
  </div>;
}
