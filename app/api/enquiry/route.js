import { requestOrigin } from '../../../lib/gallery-security';
import { readPublished } from '../../../lib/gallery-store';
import { emailEnquiry, saveEnquiry, validateEnquiry } from '../../../lib/enquiries';

const attempts = new Map();
const reply = (status, data = {}) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
const limit = 24 * 1024;

let traffic = { until: 0, count: 0 };
function reserveEnquiryRequest() {
  const now = Date.now();
  if (traffic.until <= now) traffic = { until: now + 60_000, count: 0 };
  if (traffic.count >= 100) return false;
  traffic.count++;
  return true;
}

export async function POST(request) {
  if (!requestOrigin(request)) return reply(403);
  if (!reserveEnquiryRequest()) return reply(429);
  if (!request.headers.get('content-type')?.startsWith('application/json') || !request.body) return reply(400);
  if (Number(request.headers.get('content-length')) > limit) return reply(413);
  const reader = request.body.getReader();
  let input;
  try {
    const chunks = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > limit) {
        await reader.cancel();
        return reply(413);
      }
      chunks.push(value);
    }
    input = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return reply(400);
  } finally {
    reader.releaseLock();
  }
  try {
    const { artworks } = await readPublished();
    const enquiry = validateEnquiry(input, artworks);
    if (!enquiry) return reply(400);
    const now = Date.now();
    for (const [key, entry] of attempts) if (entry.until <= now) attempts.delete(key);
    const key = enquiry.email.toLowerCase();
    const entry = attempts.get(key) || { until: now + 60_000, count: 0 };
    if (entry.count >= 5 || attempts.size >= 300) return reply(429);
    entry.count++;
    attempts.set(key, entry);
    const result = await emailEnquiry(await saveEnquiry(enquiry));
    return reply(result.emailed ? 200 : 202, { reference: result.reference, emailed: result.emailed });
  } catch {
    console.error('Could not save gallery enquiry.');
    return reply(503);
  }
}
