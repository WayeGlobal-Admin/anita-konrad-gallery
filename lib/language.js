export function localPath(path, lang) {
  return lang === 'de' ? '/de' + (path === '/' ? '' : path) : path;
}

export function alternates(path, lang) {
  return { canonical: localPath(path, lang), languages: { en: path, de: localPath(path, 'de'), 'x-default': path } };
}

const english = ['Home', 'All works', 'The artist', 'Ripple Record', 'Enquire'];
const german = ['Startseite', 'Alle Werke', 'Die Künstlerin', 'Ripple Record', 'Anfrage'];
export const nav = (lang) => ['/', '/artworks', '/artist', '/ripple-record', '/enquiry'].map((path, i) => [path, (lang === 'de' ? german : english)[i]]);
const categories = { Abstract: 'Abstrakt', Cityscapes: 'Stadtansichten', Figures: 'Figuren', Florals: 'Blumen', Landscapes: 'Landschaften', Wildlife: 'Wildtiere' };
export const categoryName = (category, lang) => lang === 'de' ? categories[category] || category : category;
