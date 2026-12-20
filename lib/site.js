export const artworkPath = (artwork) => '/artworks/' + artwork.slug;
export const size = (artwork, lang = 'en') => artwork.size.map((side) => side.toLocaleString(lang)).join(' × ') + ' cm';
export const inches = (artwork, lang = 'en') => artwork.size.map((dimension) => (dimension / 2.54).toLocaleString(lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 })).join(' × ') + (lang === 'de' ? ' Zoll' : ' in');
export const name = 'Art by Anita Konrad';
export const galleryEmail = 'info@anita-konrad-art.com';
export const origin = process.env.SITE_URL || 'http://localhost:3000';
export const description = 'Explore Anita Konrad’s paintings, from Alpine landscapes and city reflections to textured florals and abstract acrylics.';
