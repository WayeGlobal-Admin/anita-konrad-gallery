import original from './catalog.json';

const translations = {
  'autumn-skyline': ['Mit metallischer Acrylfarbe und einem Malmesser gemalt.', 'Der Fantasie entsprungen. Die herbstliche Silhouette einer Stadt spiegelt sich im Wasser.'],
  'a-symbol-of-freedom': ['Acrylfarbe, Spachtelmasse, Netz und Kaffeeersatz.', 'Ein zerrissenes Netz wird zum Symbol der Freiheit.'],
  'autumn-in-the-alps': ['Berglandschaft mit dem Malmesser gestaltet, Herbstlaub mit Metallfarbe gemalt.', 'Die Alpen im Herbst. Die Jahreszeit findet ihren Ausdruck in der Landschaft.'],
  'colours-in-motion': ['Acrylfarben in fließender Malweise aufgetragen.', 'Die Farben entfalten sich in einer lebhaften Explosion.'],
  'textured-blossoms': ['Mit Modellierpaste geformte und mit Acrylfarbe bemalte Blüten.', 'Blüten, die sich mit den Händen entdecken lassen. Ein Bild zum Ertasten.'],
  'dance-among-the-stars': ['Seidenpapier, Acrylfarbe und Perlglanzfarbe.', 'Ein Tanz zwischen den Sternen, in der Fantasie eingefangen.'],
  'bavarian-stag': ['Die Hintergrundlandschaft wurde mit grober Strukturpaste geformt und mit Acrylfarbe bemalt.', 'Ein Symboltier bringt den Geist der bayerischen Kultur ins Bild.'],
  'spring-in-the-alps': ['Alpenlandschaft, mit dem Malmesser gemalt.', 'Frühling in den Alpen. Eine Landschaft voller Aufbruch.'],
  'the-modern-woman': ['Acrylfarbe mit goldenen Akzenten.', 'Die moderne Frau. Ein Porträt ihrer Zeit.'],
  'living-tradition': ['Mit Strukturpaste geformte und mit Acrylfarbe bemalte Blumen.', 'Die traditionsbewusste Frau. Ein Bild lebendiger Tradition.'],
  'bavarian-deer': ['Mit dem Malmesser aufgetragene Acrylfarbe.', 'Ein Symboltier der bayerischen Kultur, in moderner Bildsprache neu interpretiert.'],
  elegance: ['Modellierpaste und goldene Acrylfarbe.', 'Eleganz findet ihren Ausdruck im Gemälde.'],
  'sunset-by-the-sea': ['Verschiedene Strukturpasten mit Kaffeesatz, Gips und Marmormehl sowie Acrylfarbe.', 'Ein Sonnenuntergang am Meer. Der Abschied des Tages, im Bild festgehalten.'],
  'old-city-modern-view': ['Acrylfarbe.', 'Historische Gebäude in moderner Malweise. Die Vergangenheit aus dem Blickwinkel der Gegenwart.'],
  'summer-by-the-sea': ['Acrylfarbe.', 'Sommer am Meer. Ein Augenblick der Jahreszeit, im Gemälde eingefangen.'],
  'pond-flowers': ['Acrylfarbe.', 'Teichblumen entfalten ihre eigene Poesie.'],
  'a-bath-in-gold': ['Goldene Acrylfarbe.', 'Ein Bad in Gold, in Farbe eingefangen.'],
  'abstract-blossom': ['Heißklebetechnik und Acrylfarbe. Die Klebelinien sind goldfarben bemalt.', 'Eine Blüte, in die Sprache der Abstraktion übertragen.'],
  'spring-meadow': ['Mit dem Pinsel aufgetragene Acrylfarbe.', 'Eine Frühlingswiese lässt Kindheitserinnerungen aufblühen.'],
};

const seed = new Map(original.map((art) => [art.slug, art]));
const labels = {
  "autumn-skyline": [
    "Herbstliche Stadtsilhouette",
    "Herbstliche Stadtsilhouette, die sich im Wasser spiegelt"
  ],
  "a-symbol-of-freedom": [
    "Ein Symbol der Freiheit",
    "Abstrakte Komposition mit zerrissenem Netz"
  ],
  "autumn-in-the-alps": [
    "Herbst in den Alpen",
    "Alpine Berglandschaft im Herbst"
  ],
  "colours-in-motion": [
    "Farben in Bewegung",
    "Fließende Komposition aus leuchtenden Acrylfarben"
  ],
  "textured-blossoms": [
    "Blüten mit Struktur",
    "Erhabene, mit Acrylfarbe bemalte Blüten"
  ],
  "dance-among-the-stars": [
    "Tanz zwischen den Sternen",
    "Eine tanzende Figur in einer sternenübersäten Komposition"
  ],
  "bavarian-stag": [
    "Bayerischer Hirsch",
    "Hirsch in einer Landschaft mit ausgeprägter Oberflächenstruktur"
  ],
  "spring-in-the-alps": [
    "Frühling in den Alpen",
    "Alpenlandschaft im Frühling"
  ],
  "the-modern-woman": [
    "Die moderne Frau",
    "Komposition in Acryl mit goldenen Akzenten"
  ],
  "living-tradition": [
    "Lebendige Tradition",
    "Komposition mit plastischen, in Acryl bemalten Blumen"
  ],
  "bavarian-deer": [
    "Bayerisches Reh",
    "Moderne Darstellung eines Rehs"
  ],
  "elegance": [
    "Eleganz",
    "Monochrome Komposition mit goldener Acrylfarbe"
  ],
  "sunset-by-the-sea": [
    "Sonnenuntergang am Meer",
    "Meereslandschaft bei Sonnenuntergang mit strukturierter Oberfläche"
  ],
  "old-city-modern-view": [
    "Alte Stadt, moderner Blick",
    "Historische Gebäude in moderner Malweise"
  ],
  "summer-by-the-sea": [
    "Sommer am Meer",
    "Acrylgemälde eines sommerlichen Meeres"
  ],
  "pond-flowers": [
    "Teichblumen",
    "Mit Acrylfarbe gemalte Teichblumen"
  ],
  "a-bath-in-gold": [
    "Ein Bad in Gold",
    "Goldene Acrylkomposition auf dunklem Grund"
  ],
  "abstract-blossom": [
    "Abstrakte Blüte",
    "Abstrakte Blüte mit erhabenen goldfarbenen Linien"
  ],
  "spring-meadow": [
    "Frühlingswiese",
    "Mit Acrylfarbe gemalte Frühlingswiese"
  ],
  "winter-lake": [
    "Wintersee",
    "Winterliche Seenlandschaft"
  ]
};

export function germanFields(art) {
  const known = seed.get(art.slug);
  const [title, alt] = labels[art.slug] || [];
  const [technique, inspiration] = translations[art.slug] || [];
  const fallback = { title, alt, technique, inspiration, description: undefined, credit: art.slug === 'bavarian-deer' ? 'Zeichnung von Helena' : '' };
  return Object.fromEntries(Object.entries(fallback).map(([key, value]) => [
    key, art.german?.[key] || (known?.[key] === art[key] ? (known?.german?.[key] || value) : '') || '',
  ]));
}

export function localizeArtwork(art, lang) {
  if (lang !== 'de') return art;
  const german = germanFields(art);
  return { ...art, ...german, title: german.title || 'Gemälde', alt: german.alt || 'Gemälde von Anita Konrad' };
}
