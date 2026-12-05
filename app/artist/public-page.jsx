import Image from 'next/image';
import portrait from '../../public/Anita Konrad.jpg';
import { alternates } from '../../lib/language';

const copy = {
  en: {
    eyebrow: "Anita Konrad · An Artist's Note", title: 'Beyond the Canvas', noteTitle: "Artist's note", label: 'Artist · Germany',
    note: [
      'I have never believed that art needs to explain everything.',
      'Sometimes, a single expression, a movement, or a fleeting feeling can say more than words ever could. I am drawn to those moments that stay with us: the emotions we cannot quite name, the contrasts we find within ourselves, and the beauty that emerges when things are not perfectly defined.',
      'For me, painting is a way of exploring these feelings. It is a space where instinct takes the lead, where textures, colours and gestures come together without needing to follow a particular rule.',
      'I want my work to leave room for the viewer. You may see something entirely different from what I felt while creating it, and that is part of what makes art so fascinating. A painting can change depending on who is looking at it, what they have experienced, and what they carry within them.',
      'Perhaps that is what I hope for most: that my paintings invite you to pause for a moment, look a little closer, and discover something of your own.',
      'Because sometimes, the most interesting part of a painting is not what you see at first, but what you begin to feel when you look again.',
    ],
    about: [
      'Anita Konrad’s work reflects a curiosity for art in its many forms. Working across abstract compositions, expressive imagery and textured figurative pieces, she moves between styles and techniques with an approach that is distinctly her own.',
      'From bold ink silhouettes to layered, sculptural surfaces and abstract explorations of colour and form, her work is varied in expression yet united by a strong visual instinct. She is not confined to one subject or method; each piece offers a different perspective on her creative practice.',
      'Over the years, her paintings have become part of a variety of environments, including private collections and professional and public spaces. Her work brings individuality to these settings, reflecting an artistic practice that embraces experimentation, contrasts and the freedom to evolve.',
    ],
  },
  de: {
    eyebrow: 'Anita Konrad · Gedanken der Künstlerin', title: 'Jenseits der Leinwand', noteTitle: 'Gedanken der Künstlerin', label: 'Künstlerin · Deutschland',
    note: [
      'Ich habe nie geglaubt, dass Kunst alles erklären muss.',
      'Manchmal kann ein einziger Ausdruck, eine Bewegung oder ein flüchtiges Gefühl mehr sagen, als Worte es je könnten. Mich ziehen jene Momente an, die uns im Gedächtnis bleiben: Gefühle, die wir kaum benennen können, Gegensätze, die wir in uns selbst entdecken, und die Schönheit, die entsteht, wenn sich etwas nicht eindeutig einordnen lässt.',
      'Für mich ist das Malen eine Möglichkeit, diesen Gefühlen nachzugehen. Es ist ein Raum, in dem die Intuition den Ton angibt. Strukturen, Farben und Gesten kommen zusammen, ohne einer bestimmten Regel folgen zu müssen.',
      'Ich möchte, dass meine Arbeit Raum für die Betrachtenden lässt. Vielleicht sehen Sie etwas ganz anderes als das, was ich beim Malen empfunden habe. Genau das macht Kunst so faszinierend. Ein Gemälde kann sich verändern, je nachdem, wer es betrachtet, was dieser Mensch erlebt hat und was er in sich trägt.',
      'Vielleicht ist das mein größter Wunsch: dass meine Bilder Sie einladen, einen Moment innezuhalten, genauer hinzusehen und etwas Eigenes zu entdecken.',
      'Denn manchmal liegt das Interessanteste an einem Gemälde in dem, was Sie beim zweiten Hinsehen zu fühlen beginnen.',
    ],
    about: [
      'Anita Konrads Werk zeugt von ihrer Neugier auf Kunst in all ihren Facetten. In abstrakten Kompositionen, ausdrucksstarken Bildwelten und figürlichen Arbeiten mit spürbarer Struktur bewegt sie sich zwischen Stilen und Techniken und entwickelt dabei eine unverwechselbare Handschrift.',
      'Von kraftvollen Tintensilhouetten über vielschichtige, plastische Oberflächen bis hin zu abstrakten Studien von Farbe und Form ist ihr Werk vielfältig im Ausdruck und von einem sicheren Gespür für das Bild geprägt. Jedes Werk eröffnet einen anderen Blick auf ihre künstlerische Praxis, die sich frei zwischen Motiven und Arbeitsweisen bewegt.',
      'Im Laufe der Jahre haben ihre Gemälde in vielen unterschiedlichen Umgebungen ihren Platz gefunden, darunter in privaten Sammlungen sowie in beruflich genutzten und öffentlichen Räumen. Ihre Werke verleihen diesen Orten eine eigene Note. Darin zeigt sich eine künstlerische Praxis, die vom Experiment, von Gegensätzen und von der Freiheit zur Weiterentwicklung lebt.',
    ],
  },
};

export async function pageMetadata(props, lang = 'en') {
  const t = copy[lang];
  return { title: t.title, description: t.about[0], alternates: alternates('/artist', lang) };
}

export default function Artist(props, lang = 'en') {
  const t = copy[lang];
  return <div className="shell section artist-page">
    <header className="story-header"><p className="eyebrow">{t.eyebrow}</p><h1>{t.title}</h1></header>
    <div className="artist-layout">
      <section className="artist-profile" aria-labelledby="artist-profile">
        <header className="artist-profile-heading">
          <p className="eyebrow">{t.label}</p><h2 id="artist-profile">Anita Konrad</h2>
          <Image className="artist-portrait" src={portrait} alt={lang === 'de' ? 'Porträt von Anita Konrad' : 'Portrait of Anita Konrad'}
            sizes="(max-width: 600px) 220px, (max-width: 959px) 300px, 340px" placeholder="blur" />
        </header>
        <div className="artist-biography">{t.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
      </section>
      <section className="artist-letter" aria-labelledby="artist-note">
        <h2 id="artist-note" className="eyebrow">{t.noteTitle}</h2>
        <blockquote>
          {t.note.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <footer><cite>Anita Konrad</cite></footer>
        </blockquote>
      </section>
    </div>
  </div>;
}
