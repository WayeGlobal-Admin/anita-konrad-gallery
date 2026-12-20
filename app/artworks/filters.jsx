'use client';

import { Children, useState } from 'react';

export default function Filters({ groups, children, lang }) {
  const [active, setActive] = useState('all');
  const de = lang === 'de';
  const count = groups.reduce((sum, group) => sum + (active === 'all' || group.id === active ? group.count : 0), 0);

  return <>
    <div className="filters" role="group" aria-label={de ? 'Nach Sammlung filtern' : 'Filter by collection'}>
      {[{ id: 'all', title: de ? 'Alle Werke' : 'All works' }, ...groups].map(({ id, title }) =>
        <button key={id} type="button" aria-pressed={active === id} onClick={() => setActive(id)}>{title}</button>)}
    </div>
    <p className="count" role="status">{count} {de ? (count === 1 ? 'Werk' : 'Werke') : (count === 1 ? 'work' : 'works')}</p>
    {Children.map(children, (group, index) => <div hidden={active !== 'all' && groups[index].id !== active}>{group}</div>)}
  </>;
}
