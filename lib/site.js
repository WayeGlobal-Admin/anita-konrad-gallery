export const artworkPath = (artwork) => '/artworks/' + artwork.slug;
export const artworkLabel = ({ code, title }) => code ? code + ' · ' + title : title;
export const name = 'Art by Anita Konrad';
export const galleryEmail = 'info@anita-konrad-art.com';
export const origin = process.env.SITE_URL || 'http://localhost:3000';
export const description = 'Explore Anita Konrad’s paintings, from Alpine landscapes and city reflections to textured florals and abstract acrylics.';
