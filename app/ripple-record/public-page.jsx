import Link from 'next/link';
import { readPublished } from '../../lib/gallery-store';
import Certificate from './certificate';
import { alternates, localPath } from '../../lib/language';

const copy = {
  en: {
    title: 'The Ripple Record',
    intro: 'Every painting arrives with a personal note from Anita: a keepsake of your work and the good it does.',
    giving: 'Where the ripple goes',
    allocation: "30% of the revenue from each painting sold goes to two causes close to Anita's heart. The allocation and partner organisations will be published here, and each contribution appears on a Ripple Record only once it has been verified.",
    causes: [['Children in Uganda', 'Support for children and their futures'], ["Maia Women's Foundation", 'Empowering women in Tamil Nadu, India']],
    closing: 'Something to keep, and a story worth sharing.', action: 'Discover the collection',
  },
  de: {
    title: 'Der Ripple Record',
    intro: 'Zu jedem Gemälde erhalten Sie eine persönliche Nachricht von Anita. Sie erinnert an Ihr Werk und daran, was es bewirkt.',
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

export default async function RippleRecord(props, lang = 'en') {
  const t = copy[lang];
  const { artworks } = await readPublished();
  const sample = artworks.find((art) => art.slug === 'dance-among-the-stars');
  return <div className="shell section ripple-page">
    <Certificate lang={lang} artwork={sample} />
    <section className="ripple-giving" aria-labelledby="giving-heading">
      <div className="giving-number" aria-hidden="true">{lang === 'de' ? '30 %' : '30%'}</div>
      <div><h2 className="eyebrow" id="giving-heading">{t.giving}</h2><p>{t.allocation}</p>
        <ul>{t.causes.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ul>
      </div>
    </section>
    <div className="ripple-close"><p>{t.closing}</p><Link className="button" href={localPath('/artworks', lang)}>{t.action} <span className="link-arrow" aria-hidden="true" /></Link></div>
  </div>;
}
