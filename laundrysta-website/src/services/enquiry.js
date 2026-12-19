import { ENQUIRY_ENDPOINT } from '../config';
// Single integration point. Returns normally only when a real backend accepted the data.
export async function submitEnquiry(data) {
  if (!ENQUIRY_ENDPOINT) { const e = new Error('NOT_CONFIGURED'); e.code = 'NOT_CONFIGURED'; throw e; }
  const r = await fetch(ENQUIRY_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  if (!r.ok) throw new Error('REQUEST_FAILED');
}
