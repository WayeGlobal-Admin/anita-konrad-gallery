export const artworkPath = (artwork) => '/artworks/' + artwork.slug;
export const size = (artwork) => artwork.size.join(' × ') + ' cm';
export const inches = (artwork) => artwork.size.map((dimension) => (dimension / 2.54).toFixed(1)).join(' × ') + ' in';
export const name = 'Art by Anita Konrad';
export const origin = process.env.SITE_URL || 'http://localhost:3000';
export const description = 'Explore Anita Konrad’s paintings, from Alpine landscapes and city reflections to textured florals and abstract acrylics.';
