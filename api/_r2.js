// Accès à Cloudflare R2 (protocole S3) par adresses signées, sans dépendance.
import crypto from 'node:crypto';

const enc = (s) => encodeURIComponent(s).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);
const hmac = (key, data) => crypto.createHmac('sha256', key).update(data).digest();

export function presignUrl({ method, host, path, query = {}, key, secret, region = 'auto', expires = 3600, date = new Date() }) {
  const stamp = date.toISOString().replace(/[-:]|\.\d{3}/g, '');
  const day = stamp.slice(0, 8);
  const scope = `${day}/${region}/s3/aws4_request`;
  const all = {
    ...query,
    'X-Amz-Algorithm': 'AWS4-HMAC-SHA256',
    'X-Amz-Credential': `${key}/${scope}`,
    'X-Amz-Date': stamp,
    'X-Amz-Expires': String(expires),
    'X-Amz-SignedHeaders': 'host',
  };
  const qs = Object.keys(all).sort().map((k) => `${enc(k)}=${enc(all[k])}`).join('&');
  const canonical = [method, path, qs, `host:${host}\n`, 'host', 'UNSIGNED-PAYLOAD'].join('\n');
  const toSign = ['AWS4-HMAC-SHA256', stamp, scope, crypto.createHash('sha256').update(canonical).digest('hex')].join('\n');
  const signingKey = hmac(hmac(hmac(hmac(`AWS4${secret}`, day), region), 's3'), 'aws4_request');
  return `${path}?${qs}&X-Amz-Signature=${crypto.createHmac('sha256', signingKey).update(toSign).digest('hex')}`;
}

// R2_ENDPOINT ne sert qu'aux essais sur ordinateur (faux stockage).
const env = (name) => (process.env[name] || '').trim().replace(/^["']+|["']+$/g, '');
function target() {
  const endpoint = env('R2_ENDPOINT');
  // L'identifiant fait 32 caractères ; on le retrouve même si l'adresse entière a été collée.
  const account = env('R2_ACCOUNT_ID').match(/[a-f0-9]{32}/i)?.[0];
  if (!endpoint && !account) throw new Error('Stockage : R2_ACCOUNT_ID incorrect (32 caractères attendus).');
  const origin = endpoint || `https://${account.toLowerCase()}.r2.cloudflarestorage.com`;
  return { origin, host: new URL(origin).host, bucket: env('R2_BUCKET') };
}

export function sign(method, objectKey, { expires, query } = {}) {
  const t = target();
  const path = `/${t.bucket}${objectKey ? `/${objectKey.split('/').map(enc).join('/')}` : ''}`;
  return t.origin + presignUrl({ method, host: t.host, path, query, expires, key: env('R2_ACCESS_KEY_ID'), secret: env('R2_SECRET_ACCESS_KEY') });
}

export async function getJson(key) {
  const r = await fetch(sign('GET', key));
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`Stockage : erreur ${r.status}`);
  return r.json();
}
export async function putJson(key, value) {
  const r = await fetch(sign('PUT', key), { method: 'PUT', body: JSON.stringify(value) });
  if (!r.ok) throw new Error(`Stockage : erreur ${r.status}`);
}
export async function remove(key) {
  const r = await fetch(sign('DELETE', key), { method: 'DELETE' });
  if (!r.ok && r.status !== 404) throw new Error(`Stockage : erreur ${r.status}`);
}
export async function list(prefix) {
  const keys = [];
  let token;
  do {
    const query = { 'list-type': '2', prefix, ...(token && { 'continuation-token': token }) };
    const r = await fetch(sign('GET', '', { query }));
    // Nom du refus donné par le stockage (ex. AccessDenied) : ne contient aucun secret.
    if (!r.ok) throw new Error(`Stockage : erreur ${r.status} ${(await r.text()).match(/<Code>(\w+)<\/Code>/)?.[1] || ''}`.trim());
    const xml = await r.text();
    const unescape = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
    keys.push(...[...xml.matchAll(/<Key>(.*?)<\/Key>/g)].map((m) => unescape(m[1])));
    token = xml.match(/<NextContinuationToken>(.*?)<\/NextContinuationToken>/)?.[1];
  } while (token);
  return keys;
}
export async function removeAll(prefix) {
  const keys = await list(prefix);
  for (let i = 0; i < keys.length; i += 20) await Promise.all(keys.slice(i, i + 20).map(remove));
}
