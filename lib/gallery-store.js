import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import sharp from 'sharp';
import catalog from './catalog.json';
import { galleryDataRoot as root, imageFormat, isGalleryImageName } from './gallery-security';
import { germanFields } from './artwork-german';

export const categories = ['Abstract', 'Cityscapes', 'Figures', 'Florals', 'Landscapes', 'Wildlife'];
const manifest = path.join(root, 'catalog.json');
const uploads = path.join(root, 'uploads');
const seeded = path.join(process.cwd(), 'seed-images');
const referenceArtworks = new Map(catalog.filter((art) => art.code || art.description).map((art) => [art.slug, art]));
const initial = {
  revision: 0,
  artworks: catalog.map((art) => {
    const image = art.image || art.slug + '.webp';
    return { ...art, status: 'published', dimensionsFromFilename: art.slug === 'winter-lake', image, src: '/gallery-media/' + image };
  }),
  hero: 'autumn-skyline',
  featured: ['autumn-in-the-alps', 'dance-among-the-stars', 'abstract-blossom'],
};
let pending = Promise.resolve();

export class GalleryError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

export async function readGallery() {
  try {
    const gallery = JSON.parse(await readFile(manifest, 'utf8'));
    gallery.artworks = gallery.artworks.map((art) => {
      const reference = referenceArtworks.get(art.slug);
      if (!reference || art.uploaded || art.code !== undefined) return art;
      return {
        ...art,
        title: reference.title,
        code: reference.code || '',
        description: reference.description,
        german: { ...art.german, ...reference.german },
      };
    });
    const savedSlugs = new Set(gallery.artworks.map((art) => art.slug));
    gallery.artworks.push(...initial.artworks.filter((art) => !savedSlugs.has(art.slug)));
    return gallery;
  } catch (error) {
    if (error.code === 'ENOENT') return structuredClone(initial);
    throw error;
  }
}

export async function readPublished() {
  const gallery = await readGallery();
  const artworks = gallery.artworks.filter((art) => art.status === 'published');
  const bySlug = new Map(artworks.map((art) => [art.slug, art]));
  const hero = bySlug.get(gallery.hero) || artworks[0];
  return {
    artworks,
    hero,
    featured: gallery.featured.map((slug) => bySlug.get(slug)).filter((art) => art && art.slug !== hero?.slug),
  };
}

export function readImage(art, thumbnail) {
  if (!isGalleryImageName(art.image)) throw new GalleryError('Artwork image not found.', 404);
  const directory = art.uploaded ? uploads : seeded;
  const file = thumbnail ? 'thumb-' + art.image.replace(/\.jpg$/, '.webp') : art.image;
  return readFile(path.join(directory, file));
}

function validateFields(fields) {
  const limits = { title: 120, alt: 250, technique: 1500, inspiration: 2500, description: 2500, credit: 150 };
  const values = {};
  for (const [key, limit] of Object.entries(limits)) {
    const value = key === 'description' ? (fields[key] ?? '') : fields[key];
    if (typeof value !== 'string' || value.length > limit) throw new GalleryError('Check the artwork details and field lengths.');
    values[key] = value.trim();
  }
  if (!values.title || !values.alt) throw new GalleryError('Enter a title and an image description.');
  if (!categories.includes(fields.category)) throw new GalleryError('Choose a valid category.');
  if (!['draft', 'published', 'archived'].includes(fields.status)) throw new GalleryError('Choose a valid publication status.');
  const size = fields.size ?? null;
  if (size !== null && (!Array.isArray(size) || size.length !== 2 || size.some((side) => !Number.isFinite(side) || side <= 0 || side > 10000))) {
    throw new GalleryError('Enter two valid dimensions in centimeters or leave both blank.');
  }
  const code = fields.code ?? '';
  if (typeof code !== 'string' || (code && !/^[A-Z0-9]+(?:[ -][A-Z0-9]+)*$/i.test(code)) || code.length > 24) {
    throw new GalleryError('Enter a valid artwork code using letters, numbers, spaces, or hyphens.');
  }
  const german = {};
  for (const [key, limit] of Object.entries(limits)) {
    const translation = fields.german?.[key] ?? '';
    if (typeof translation !== 'string' || translation.length > limit) throw new GalleryError('Check the German artwork details and field lengths.');
    german[key] = translation.trim();
  }
  return { ...values, code: code.toUpperCase(), german, category: fields.category, status: fields.status, size };
}

async function storeImage(file, slug, createdPaths) {
  if (!(file instanceof File) || !file.size) throw new GalleryError('Upload a JPEG, PNG, or WebP image.');
  if (file.size > 15 * 1024 * 1024) throw new GalleryError('Choose an image up to 15 MB.', 413);

  const buffer = Buffer.from(await file.arrayBuffer());
  const format = imageFormat(buffer);
  if (!format) throw new GalleryError('The file must be a readable JPEG, PNG, or WebP image.');
  let full;
  let thumb;
  try {
    const image = sharp(buffer, { limitInputPixels: 40_000_000, failOn: 'warning' });
    const metadata = await image.metadata();
    if (metadata.format !== format || (metadata.pages || 1) > 1) throw new Error('Unsupported image');
    full = await image.rotate().resize({ width: 2350, height: 2350, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 91 }).toBuffer({ resolveWithObject: true });
    thumb = await sharp(full.data).resize({ width: 900, height: 900, fit: 'inside', withoutEnlargement: true }).webp({ quality: 83 }).toBuffer();
  } catch {
    throw new GalleryError('The file must be a readable JPEG, PNG, or WebP image under 40 megapixels.');
  }

  const image = slug + '-' + randomUUID() + '.webp';
  await mkdir(uploads, { recursive: true, mode: 0o700 });
  for (const [name, data] of [[image, full.data], ['thumb-' + image, thumb]]) {
    const target = path.join(uploads, name);
    createdPaths.push(target);
    await writeFile(target, data, { flag: 'wx', mode: 0o600 });
  }
  return { image, uploaded: true, src: '/gallery-media/' + image, width: full.info.width, height: full.info.height };
}

function getSlug(title, artworks) {
  const base = title.normalize('NFKD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70).replace(/-$/, '') || 'artwork';
  const taken = new Set(artworks.map((art) => art.slug));
  let slug = base;
  for (let suffix = 2; taken.has(slug); suffix += 1) slug = base + '-' + suffix;
  return slug;
}

function isOrder(order, allowed) {
  return Array.isArray(order) && new Set(order).size === order.length && order.every((slug) => allowed.has(slug));
}

async function applyChange(state, change, file, createdPaths) {
  if (change.action === 'save') {
    const existing = state.artworks.find((art) => art.slug === change.slug);
    if (change.slug && !existing) throw new GalleryError('This artwork could not be found.', 404);
    const fields = validateFields({
      code: existing?.code,
      size: existing?.size,
      description: existing?.description,
      ...change.fields,
      german: { description: existing?.german?.description, ...change.fields?.german },
    });
    const slug = existing?.slug || getSlug(fields.title, state.artworks);
    const translated = germanFields({ ...existing, ...fields, slug });
    if (fields.status === 'published' && Object.keys(translated).some((key) => fields[key] && !translated[key])) {
      throw new GalleryError('Add German text for the title, image description, and any technique, inspiration, description, or credit before publishing.');
    }
    const image = file?.size || !existing ? await storeImage(file, slug, createdPaths) : {};
    const saved = { ...existing, ...fields, ...image, slug };
    if (existing && JSON.stringify(existing.size) !== JSON.stringify(saved.size)) saved.dimensionsFromFilename = false;
    state.artworks = existing ? state.artworks.map((art) => art.slug === slug ? saved : art) : [...state.artworks, saved];
    if (saved.status !== 'published') {
      if (state.hero === slug) state.hero = '';
      state.featured = state.featured.filter((item) => item !== slug);
    }
    return slug;
  }

  if (change.action === 'order') {
    const bySlug = new Map(state.artworks.map((art) => [art.slug, art]));
    if (!isOrder(change.order, bySlug) || change.order.length !== bySlug.size) throw new GalleryError('The artwork order is incomplete.');
    state.artworks = change.order.map((slug) => bySlug.get(slug));
    return;
  }

  if (change.action === 'exhibition') {
    const published = new Set(state.artworks.filter((art) => art.status === 'published').map((art) => art.slug));
    if ((change.hero !== '' && !published.has(change.hero)) || !isOrder(change.featured, published) ||
      change.featured.includes(change.hero || published.values().next().value)) {
      throw new GalleryError('Choose distinct published works for the opening painting and featured selection.');
    }
    state.hero = change.hero;
    state.featured = change.featured;
    return;
  }

  throw new GalleryError('Unknown gallery change.');
}

export function updateGallery(change, file) {
  const result = pending.then(async () => {
    const state = await readGallery();
    if (state.revision !== change.revision) throw new GalleryError('Someone changed the gallery. Reload the admin page before saving.', 409);
    const createdPaths = [];
    const temporary = path.join(root, randomUUID() + '.tmp');
    try {
      const slug = await applyChange(state, change, file, createdPaths);
      state.revision += 1;
      await mkdir(root, { recursive: true, mode: 0o700 });
      await writeFile(temporary, JSON.stringify(state, null, 2), { flag: 'wx', mode: 0o600 });
      await rename(temporary, manifest);
      return { ...state, savedSlug: slug };
    } catch (error) {
      await Promise.allSettled([temporary, ...createdPaths].map((filePath) => rm(filePath, { force: true })));
      throw error;
    }
  });
  pending = result.catch(() => {});
  return result;
}
