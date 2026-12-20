import Link from 'next/link';
import { alternates, localPath } from '../../lib/language';

const copy = {
  en: {
    eyebrow: 'Giving', title: 'The Ripple Record',
    intro: 'Every painting arrives with a personal note from Anita: a keepsake of your work and the good it does.',
    greeting: 'Dear collector,', letter: 'This painting began as a feeling. Now it is yours, and a part of it travels on to children in Uganda and to women in India.',
    thanks: 'Thank you for starting the ripple.', signature: 'With gratitude,', sample: 'No. 001 · The Ballerina — Sample',
    giving: 'Where the ripple goes',
    allocation: "30% of the revenue from each painting sold goes to two causes close to Anita's heart. The allocation and partner organisations will be published here, and each contribution appears on a Ripple Record only once it has been verified.",
    causes: [['Children in Uganda', 'Support for children and their futures'], ["Maia Women's Foundation", 'Empowering women in Tamil Nadu, India']],
    closing: 'Something to keep, and a story worth sharing.', action: 'Discover the collection',
  },
  de: {
    eyebrow: 'Engagement', title: 'Der Ripple Record',
    intro: 'Zu jedem Gemälde erhalten Sie eine persönliche Nachricht von Anita. Sie erinnert an Ihr Werk und daran, was es bewirkt.',
    greeting: 'Liebe Sammlerin, lieber Sammler,', letter: 'Dieses Gemälde begann mit einem Gefühl. Jetzt gehört es Ihnen, und ein Teil davon wirkt weiter: für Kinder in Uganda und für Frauen in Indien.',
    thanks: 'Danke, dass Sie diese Wirkung möglich machen.', signature: 'Mit Dankbarkeit,', sample: 'Nr. 001 · Die Ballerina — Muster',
    giving: 'Was Ihr Kauf bewirkt',
    allocation: '30 % des Erlöses jedes verkauften Gemäldes kommen zwei Anliegen zugute, die Anita am Herzen liegen. Die Aufteilung und die Partnerorganisationen werden hier veröffentlicht. Jeder Beitrag wird erst nach seiner Bestätigung im Ripple Record aufgeführt.',
    causes: [['Kinder in Uganda', 'Unterstützung für Kinder und ihre Zukunft'], ["Maia Women's Foundation", 'Stärkung von Frauen in Tamil Nadu, Indien']],
    closing: 'Eine Erinnerung, die bleibt, und eine Geschichte, die es wert ist, weitererzählt zu werden.', action: 'Sammlung entdecken',
  },
};

export async function pageMetadata(props, lang = 'en') {
  const t = copy[lang];
  return { title: t.title, description: t.intro, alternates: alternates('/ripple-record', lang) };
}

export default function RippleRecord(props, lang = 'en') {
  const t = copy[lang];
  return <div className="shell section ripple-page">
    <div className="ripple-opening">
      <header className="story-header"><p className="eyebrow">{t.eyebrow}</p><h1>{t.title}</h1><p className="intro">{t.intro}</p></header>
      <figure className="ripple-letter">
        <div className="ripple-letter-head"><p className="eyebrow">Ripple Record</p><span className="ripple-seal" aria-hidden="true">AK</span></div>
        <blockquote><p>{t.greeting}</p><p>{t.letter}</p><p>{t.thanks}</p><p>{t.signature}<br /><cite>Anita Konrad</cite></p></blockquote>
        <figcaption>{t.sample}</figcaption>
      </figure>
    </div>
    <section className="ripple-giving" aria-labelledby="giving-heading">
      <div className="giving-number" aria-hidden="true">{lang === 'de' ? '30 %' : '30%'}</div>
      <div><h2 className="eyebrow" id="giving-heading">{t.giving}</h2><p>{t.allocation}</p>
        <ul>{t.causes.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ul>
      </div>
    </section>
    <div className="ripple-close"><p>{t.closing}</p><Link className="button" href={localPath('/artworks', lang)}>{t.action} <span className="link-arrow" aria-hidden="true" /></Link></div>
  </div>;
}
