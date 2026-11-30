'use client';
import { useState } from 'react';

export default function Filters({ groups, children }) {
  const [active, setActive] = useState('All works');
  const matches = groups.map((group) => active === 'All works' || group === active);
  const count = matches.filter(Boolean).length;

  return <>
    <div className="filters" role="group" aria-label="Filter by subject">
      {['All works', ...Array.from(new Set(groups)).sort()].map((label) =>
        <button key={label} type="button" aria-pressed={active === label} onClick={() => setActive(label)}>{label}</button>
      )}
    </div>
    <p className="count" role="status">{count} {count === 1 ? 'work' : 'works'}</p>
    <div className="grid">{children.map((card, index) => <div key={index} hidden={!matches[index]}>{card}</div>)}</div>
  </>;
}
