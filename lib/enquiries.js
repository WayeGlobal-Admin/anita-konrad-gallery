import { createHash, randomUUID } from 'node:crypto';
import { mkdir, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { galleryDataRoot } from './gallery-security';
import { enquiryTerms } from './enquiry-terms';
import { galleryEmail } from './site';

const directory = path.join(galleryDataRoot, 'enquiries');

export function validateEnquiry(input, artworks) {
  if (!input || typeof input !== 'object' || input.website || !['art', 'ripple', 'general'].includes(input.topic)) return null;
  const fields = {};
  for (const [key, max] of Object.entries({ name: 120, email: 254, country: 100, message: 4000 })) {
    if (typeof input[key] !== 'string' || input[key].length > max) return null;
    fields[key] = input[key].trim();
  }
  if (!fields.name || !fields.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) return null;
  if (!Array.isArray(input.artworks) || input.artworks.length > 100 || new Set(input.artworks).size !== input.artworks.length) return null;
  const bySlug = new Map(artworks.map((art) => [art.slug, art.title]));
  if (input.artworks.some((slug) => !bySlug.has(slug)) || (input.topic !== 'art' && input.artworks.length)) return null;
  const lang = input.lang === 'de' ? 'de' : 'en';
  const terms = enquiryTerms();
  if (input.termsVersion !== terms.version) return null;
  return { ...fields, topic: input.topic, lang, termsVersion: terms.version, several: input.topic === 'art' && input.several === true, artworks: input.artworks.map((slug) => ({ slug, title: bySlug.get(slug) })) };
}

async function writeRecord(target, record) {
  const temporary = path.join(directory, randomUUID() + '.tmp');
  try {
    await writeFile(temporary, JSON.stringify(record), { flag: 'wx', mode: 0o600 });
    await rename(temporary, target);
  } finally {
    await rm(temporary, { force: true }).catch(() => {});
  }
}

let pendingSave = Promise.resolve();

export function saveEnquiry(enquiry, now = new Date()) {
  const result = pendingSave.then(() => storeEnquiry(enquiry, now));
  pendingSave = result.catch(() => {});
  return result;
}

async function storeEnquiry(enquiry, now) {
  const day = now.toISOString().slice(0, 10);
  const reference = createHash('sha256').update(JSON.stringify([day, enquiry])).digest('hex').slice(0, 24);
  const target = path.join(directory, reference + '.json');
  await mkdir(directory, { recursive: true, mode: 0o700 });
  const record = { reference, createdAt: now.toISOString(), enquiry, emailed: false };
  try {
    return JSON.parse(await readFile(target, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  await writeRecord(target, record);
  return record;
}

export async function emailEnquiry(record, send = fetch) {
  const { RESEND_API_KEY, GALLERY_ENQUIRY_FROM, GALLERY_INQUIRY_EMAIL } = process.env;
  if (record.emailed || !RESEND_API_KEY || !GALLERY_ENQUIRY_FROM) return record;
  const { enquiry, reference } = record;
  const topic = { art: 'Artwork enquiry', ripple: 'Ripple Record enquiry', general: 'General gallery enquiry' }[enquiry.topic];
  const payload = {
    from: GALLERY_ENQUIRY_FROM, to: [GALLERY_INQUIRY_EMAIL || galleryEmail], reply_to: enquiry.email, subject: topic + ' · ' + reference,
    text: [
      'Name: ' + enquiry.name,
      'Email: ' + enquiry.email,
      'Country or region: ' + (enquiry.country || '—'),
      'Language: ' + enquiry.lang,
      'Paintings: ' + (enquiry.artworks.map((art) => art.title + ' (' + art.slug + ')').join(', ') || (enquiry.several ? 'Several paintings (see message)' : '—')),
      '', enquiry.message,
    ].join('\n'),
  };
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await send('https://api.resend.com/emails', {
        method: 'POST', signal: AbortSignal.timeout(5000),
        headers: { Authorization: 'Bearer ' + RESEND_API_KEY, 'Content-Type': 'application/json', 'Idempotency-Key': 'gallery/' + reference },
        body: JSON.stringify(payload),
      });
      if (response.ok) {
        const updated = { ...record, emailed: true };
        await writeRecord(path.join(directory, reference + '.json'), updated);
        return updated;
      }
      if (response.status < 500) break;
    } catch {
      // The saved inbox entry is available even if email is interrupted.
    }
  }
  console.warn('Enquiry email not accepted; saved inbox reference:', reference);
  return record;
}

export async function listEnquiries() {
  let files;
  try { files = await readdir(directory); } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
  const records = await Promise.all(files.filter((file) => /^[a-f0-9]{24}\.json$/.test(file))
    .map(async (file) => JSON.parse(await readFile(path.join(directory, file), 'utf8'))));
  return records.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
