import { localPath } from '../../lib/language';
import { name, origin } from '../../lib/site';

const pages = [
  ['/', 'Home', 'The gallery entrance and current featured works.', 'Startseite', 'Einstieg in die Galerie und aktuell ausgewählte Werke.'],
  ['/artworks', 'All works', 'Browse published paintings and open their individual artwork pages.', 'Alle Werke', 'Veröffentlichte Gemälde entdecken und ihre Detailseiten öffnen.'],
  ['/artist', 'The artist', 'Anita Konrad’s biography and personal artist’s note.', 'Die Künstlerin', 'Biografie und persönliche Gedanken von Anita Konrad.'],
  ['/ripple-record', 'The Ripple Record', 'How the gallery connects paintings with its giving initiative.', 'The Ripple Record', 'Wie die Galerie den Verkauf von Gemälden mit ihrem Spendenprojekt verbindet.'],
  ['/enquiry', 'Enquire', 'Contact the gallery about acquiring a painting and arranging delivery.', 'Anfrage', 'Die Galerie zum Erwerb eines Gemäldes und zur Lieferung kontaktieren.'],
];

function pageLink(path, lang, title, summary) {
  const url = new URL(localPath(path, lang), origin).href;
  return `- [${title}](${url}): ${summary}`;
}

export function GET() {
  const guide = [
    `# ${name}`,
    '',
    '> The online gallery of Anita Konrad features original paintings and offers private acquisition enquiries. The gallery is available in English and German.',
    '',
    '## English',
    '',
    ...pages.map(([path, title, summary]) => pageLink(path, 'en', title, summary)),
    '',
    '## Deutsch',
    '',
    ...pages.map(([path, , , title, summary]) => pageLink(path, 'de', title, summary)),
    '',
  ].join('\n');

  return new Response(guide, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
