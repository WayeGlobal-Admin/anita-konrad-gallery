import { createHash } from 'node:crypto';
import text from './artwork-notice.json';

const terms = { lang: 'en', text, version: createHash('sha256').update(text).digest('hex') };

export function enquiryTerms() {
  return terms;
}
