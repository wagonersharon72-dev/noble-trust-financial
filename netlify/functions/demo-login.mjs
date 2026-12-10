import { createHash } from 'node:crypto';

export const handler = async (event) => {
  const headers = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' };
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ valid: false }) };
  }
  let body;
  try {
    body = JSON.parse(event.body || '{}');
  } catch {
    return { statusCode: 400, headers, body: JSON.stringify({ valid: false }) };
  }
  const email = String(body.email || '').trim().toLowerCase();
  const password = String(body.password || '');
  const expectedEmail = String(process.env.DEMO_EMAIL || '').trim().toLowerCase();
  const expectedHash = String(process.env.DEMO_PASSWORD_SHA256 || '');
  const suppliedHash = createHash('sha256').update(password).digest('hex');
  const valid = Boolean(expectedEmail && expectedHash) && email === expectedEmail && suppliedHash === expectedHash;
  return { statusCode: 200, headers, body: JSON.stringify({ valid }) };
};
