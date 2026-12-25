import crypto from 'node:crypto';
import { sign, getJson, putJson, remove, list, removeAll } from './_r2.js';

const DAYS = 60;
const WEEK = 7 * 86400;
const meta = (id) => `galeries/${id}/galerie.json`;
const file = (id, ...p) => `galeries/${id}/${p.join('/')}`;

const hashPw = (pw, salt) => crypto.scryptSync(pw, salt, 32).toString('hex');
const same = (a, b) => a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
const token = (value) => crypto.createHmac('sha256', `${process.env.ADMIN_PASSWORD}|${process.env.R2_SECRET_ACCESS_KEY}`).update(value).digest('hex');
const cookies = (req) => Object.fromEntries((req.headers.cookie || '').split('; ').map((c) => c.split('=')));
const isAdmin = (req) => same(cookies(req).admin || '', token('admin'));
// Le cookie client dépend du mot de passe : le changer déconnecte les anciens.
const isClient = (req, g) => same(cookies(req)[`g_${g.id}`] || '', token(`${g.id}|${g.hash}`));

function send(res, status, body, cookie) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (cookie) res.setHeader('Set-Cookie', cookie);
  res.end(JSON.stringify(body));
}
const setCookie = (req, name, value) => `${name}=${value}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${WEEK}${/^localhost|^127\./.test(req.headers.host) ? '' : '; Secure'}`;

async function body(req) {
  if (req.body !== undefined) return typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body;
  let s = '';
  for await (const c of req) { s += c; if (s.length > 20_000) throw new Error('trop long'); }
  return JSON.parse(s || '{}');
}

// Freine les essais de mots de passe : 20 erreurs par quart d'heure.
async function throttled(key) {
  const t = await getJson(key);
  return t && Date.now() - t.since < 900_000 && t.count >= 20;
}
async function failed(key) {
  const t = await getJson(key);
  const fresh = !t || Date.now() - t.since >= 900_000;
  await putJson(key, fresh ? { since: Date.now(), count: 1 } : { since: t.since, count: t.count + 1 });
  await new Promise((ok) => setTimeout(ok, 500));
}

async function load(id) {
  if (!/^[a-f0-9]{16}$/.test(id)) return null;
  const g = await getJson(meta(id));
  if (g && Date.now() > g.expires) { await removeAll(`galeries/${id}/`); return null; }
  return g;
}
const save = (g) => putJson(meta(g.id), g);
async function all() {
  const ids = (await list('galeries/')).filter((k) => k.endsWith('/galerie.json')).map((k) => k.split('/')[1]);
  return (await Promise.all(ids.map(load))).filter(Boolean).sort((a, b) => b.expires - a.expires);
}

const view = (key) => sign('GET', key, { expires: 6 * 3600 });
const download = (key, name) => sign('GET', key, {
  expires: 6 * 3600,
  query: { 'response-content-disposition': `attachment; filename="${name.replace(/[^\x20-\x7e]|["\\]/g, '_')}"; filename*=UTF-8''${encodeURIComponent(name)}` },
});
function coverUrl(g, portrait) {
  // Sans choix pour le téléphone : le fond choisi pour l'ordinateur, sinon la première photo verticale.
  if (portrait && !g.coverPortrait && g.cover) return coverUrl(g);
  const chosen = portrait ? g.coverPortrait : g.cover;
  if (chosen === 'importee') return view(file(g.id, portrait ? 'couverture-portrait.jpg' : 'couverture.jpg'));
  const p = g.photos.find((x) => x.n === chosen) || g.photos.find((x) => (portrait ? x.h > x.w : x.w > x.h)) || g.photos[0];
  return p ? view(file(g.id, 'apercus', `${p.n}.jpg`)) : '';
}
const covers = (g) => ({ coverUrl: coverUrl(g), coverPortraitUrl: coverUrl(g, true) });
const publicFields = ({ salt, hash, photos, ...g }) => g;
const photoKeys = (id, p) => [file(id, 'originaux', p.n, p.name), file(id, 'vignettes', `${p.n}.jpg`), file(id, 'apercus', `${p.n}.jpg`)];
const cleanName = (s) => String(s || '').split(/[\\/]/).pop().replace(/[<>:"|?*\x00-\x1f]/g, '_').slice(0, 150);
const newPassword = (g, password) => {
  g.salt = crypto.randomBytes(16).toString('hex');
  g.hash = hashPw(password, g.salt);
};
const days = (n) => Date.now() + Math.min(DAYS, Math.max(1, Number(n) || DAYS)) * 864e5;

async function admin(req, res, parts) {
  if (parts[0] === 'login' && req.method === 'POST') {
    const key = 'essais/admin.json';
    if (await throttled(key)) return send(res, 429, { error: 'Trop d’essais. Réessayez dans un quart d’heure.' });
    const { password = '' } = await body(req);
    if (!same(token(`pw|${password}`), token(`pw|${process.env.ADMIN_PASSWORD}`))) { await failed(key); return send(res, 401, { error: 'Mot de passe incorrect.' }); }
    return send(res, 200, { ok: true }, setCookie(req, 'admin', token('admin')));
  }
  if (!isAdmin(req)) return send(res, 401, { error: 'Connexion requise' });
  const [, id, part, n] = parts;
  const ok = () => send(res, 200, { ok: true });

  if (!id && req.method === 'GET') {
    const galleries = await Promise.all((await all()).map(async (g) => {
      const keys = await journalKeys(g.id);
      return { ...publicFields(g), count: g.photos.length, ...covers(g), downloads: keys.length, lastDownload: Number(keys[0]?.split('/').pop().split('-')[0]) || 0 };
    }));
    return send(res, 200, { galleries });
  }
  if (!id && req.method === 'POST') {
    const b = await body(req);
    if (!b.name?.trim() || !b.password || b.password.length < 4) return send(res, 400, { error: 'Nom et mot de passe (4 caractères minimum)' });
    if (await byPassword(await all(), b.password)) return send(res, 400, { error: TAKEN });
    const g = { id: crypto.randomBytes(8).toString('hex'), name: b.name.trim().slice(0, 80), expires: days(b.days), photos: [] };
    newPassword(g, b.password);
    await save(g);
    return send(res, 200, { id: g.id });
  }

  const g = await load(id || '');
  if (!g) return send(res, 404, { error: 'Galerie introuvable' });

  if (part === 'journal' && req.method === 'GET') return send(res, 200, { events: await journal(g.id) });
  if (!part && req.method === 'GET') {
    return send(res, 200, { ...publicFields(g), ...covers(g), photos: g.photos.map((p) => ({ ...p, thumb: view(file(g.id, 'vignettes', `${p.n}.jpg`)) })) });
  }
  if (!part && req.method === 'PATCH') {
    const b = await body(req);
    if (typeof b.name === 'string' && b.name.trim()) g.name = b.name.trim().slice(0, 80);
    if (typeof b.message === 'string') g.message = b.message.trim().slice(0, 300);
    if (b.password) {
      if (b.password.length < 4) return send(res, 400, { error: 'Mot de passe : 4 caractères minimum' });
      if (await byPassword(await all(), b.password, g.id)) return send(res, 400, { error: TAKEN });
      newPassword(g, b.password);
    }
    for (const k of ['cover', 'coverPortrait']) {
      if (b[k] === '') delete g[k];
      else if (b[k] === 'importee' || g.photos.some((x) => x.n === b[k])) g[k] = b[k];
    }
    for (const k of ['focusX', 'focusY', 'focusPX', 'focusPY']) if (Number.isFinite(b[k])) g[k] = Math.min(100, Math.max(0, b[k]));
    for (const k of ['zoom', 'zoomP']) if (Number.isFinite(b[k])) g[k] = Math.min(2.5, Math.max(1, b[k]));
    if (Number.isFinite(b.days)) g.expires = days(b.days);
    await save(g);
    return ok();
  }
  if (!part && req.method === 'DELETE') { await removeAll(`galeries/${g.id}/`); return ok(); }

  // Envoi d'une photo : le navigateur écrit directement dans R2, puis confirme.
  if (part === 'upload' && req.method === 'POST') {
    const name = cleanName((await body(req)).name);
    if (!/\.(jpe?g|png)$/i.test(name)) return send(res, 400, { error: 'JPEG ou PNG uniquement' });
    const p = { n: crypto.randomBytes(6).toString('hex'), name };
    const [original, thumb, preview] = photoKeys(g.id, p).map((k) => sign('PUT', k));
    return send(res, 200, { ...p, urls: { original, thumb, preview } });
  }
  if (part === 'photos' && !n && req.method === 'POST') {
    const b = await body(req);
    if (!/^[a-f0-9]{12}$/.test(b.n)) return send(res, 400, { error: 'demande invalide' });
    g.photos.push({ n: b.n, name: cleanName(b.name), size: Number(b.size) || 0, w: Number(b.w) || 1, h: Number(b.h) || 1 });
    await save(g);
    return ok();
  }
  if (part === 'photos' && n && req.method === 'DELETE') {
    const p = g.photos.find((x) => x.n === n);
    if (!p) return send(res, 404, { error: 'Photo introuvable' });
    g.photos = g.photos.filter((x) => x !== p);
    if (g.cover === n) delete g.cover;
    if (g.coverPortrait === n) delete g.coverPortrait;
    await save(g);
    await Promise.all(photoKeys(g.id, p).map(remove));
    return ok();
  }
  if (part === 'cover' && req.method === 'POST') {
    const name = (await body(req)).portrait ? 'couverture-portrait.jpg' : 'couverture.jpg';
    return send(res, 200, { url: sign('PUT', file(g.id, name)) });
  }
  return send(res, 404, { error: 'introuvable' });
}

// Journal des téléchargements : un petit fichier par évènement, effacé avec la galerie.
const journalKeys = async (id) => (await list(`galeries/${id}/journal/`)).sort().reverse();
const journal = async (id) => (await Promise.all((await journalKeys(id)).slice(0, 200).map(getJson))).filter(Boolean);
function visitor(req) {
  const h = (name) => String(req.headers[name] || '');
  const ua = h('user-agent');
  const find = (pairs) => pairs.find(([re]) => re.test(ua))?.[1];
  const system = find([[/iPhone/, 'iPhone'], [/iPad/, 'iPad'], [/Android/, 'Android'], [/Windows/, 'Ordinateur Windows'], [/Macintosh/, 'Mac'], [/Linux/, 'Ordinateur Linux']]) || 'Appareil inconnu';
  const browser = find([[/Instagram/, 'Instagram'], [/FBAN|FBAV/, 'Facebook'], [/SamsungBrowser/, 'Samsung Internet'], [/Edg/, 'Edge'], [/OPR/, 'Opera'], [/Firefox|FxiOS/, 'Firefox'], [/Chrome|CriOS/, 'Chrome'], [/Safari/, 'Safari']]) || '';
  let city = h('x-vercel-ip-city');
  try { city = decodeURIComponent(city); } catch {}
  return {
    device: [system, browser].filter(Boolean).join(' · '),
    place: [city, h('x-vercel-ip-country-region'), h('x-vercel-ip-country')].filter(Boolean).join(', '),
    ip: h('x-forwarded-for').split(',')[0].trim().slice(0, 45),
  };
}
async function record(req, g, wanted) {
  const photos = g.photos.filter((p) => Array.isArray(wanted) && wanted.includes(p.n));
  if (!photos.length) return;
  const at = Date.now();
  await putJson(file(g.id, 'journal', `${at}-${crypto.randomBytes(4).toString('hex')}.json`), {
    at, total: g.photos.length, photos: photos.map((p) => ({ n: p.n, name: p.name })), ...visitor(req),
  });
}

// Entrée depuis le bouton du site : le mot de passe désigne la galerie.
async function byPassword(galleries, password, exceptId) {
  return galleries.find((g) => g.id !== exceptId && same(hashPw(password, g.salt), g.hash));
}
async function espace(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'refusé' });
  // Freinage par visiteur, pour qu'une personne ne bloque pas les autres.
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  const key = `essais/espace-${token(`ip|${ip}`).slice(0, 16)}.json`;
  if (await throttled(key)) return send(res, 429, { error: 'Trop d’essais. Réessayez dans un quart d’heure.' });
  const { password = '' } = await body(req);
  const g = await byPassword(await all(), String(password));
  if (!g) { await failed(key); return send(res, 401, { error: 'Aucune galerie avec ce mot de passe.' }); }
  return send(res, 200, { id: g.id }, setCookie(req, `g_${g.id}`, token(`${g.id}|${g.hash}`)));
}
const TAKEN = 'Ce mot de passe sert déjà à une autre galerie. Choisissez-en un différent.';

async function client(req, res, [id, action]) {
  const g = await load(id || '');
  if (!g) return send(res, 404, { error: 'Cette galerie n’existe plus.' });
  if (action === 'login' && req.method === 'POST') {
    const key = `galeries/${g.id}/essais.json`;
    if (await throttled(key)) return send(res, 429, { error: 'Trop d’essais. Réessayez dans un quart d’heure.' });
    const { password = '' } = await body(req);
    if (!same(hashPw(password, g.salt), g.hash)) { await failed(key); return send(res, 401, { error: 'Mot de passe incorrect.' }); }
    return send(res, 200, { ok: true }, setCookie(req, `g_${g.id}`, token(`${g.id}|${g.hash}`)));
  }
  if (!isClient(req, g) && !isAdmin(req)) return send(res, 401, { name: g.name });
  if (action === 'journal' && req.method === 'POST') {
    // Vos propres essais (connecté au panneau) ne sont pas notés.
    if (!isAdmin(req)) await record(req, g, (await body(req)).photos);
    return send(res, 200, { ok: true });
  }
  return send(res, 200, {
    ...publicFields(g),
    ...covers(g),
    photos: g.photos.map((p) => ({
      n: p.n, name: p.name, size: p.size, w: p.w, h: p.h,
      thumb: view(file(g.id, 'vignettes', `${p.n}.jpg`)),
      preview: view(file(g.id, 'apercus', `${p.n}.jpg`)),
      file: download(file(g.id, 'originaux', p.n, p.name), p.name),
    })),
  });
}

export default async function handler(req, res) {
  try {
    // Seuls les noms des variables absentes sont indiqués, jamais leurs valeurs.
    const missing = ['ADMIN_PASSWORD', 'R2_ACCOUNT_ID', 'R2_BUCKET', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY']
      .filter((name) => !process.env[name]?.trim() && !(name === 'R2_ACCOUNT_ID' && process.env.R2_ENDPOINT));
    if (missing.length) return send(res, 500, { error: `Réglages manquants dans Vercel : ${missing.join(', ')}` });
    const origin = req.headers.origin;
    if (req.method !== 'GET' && origin && new URL(origin).host !== req.headers.host) return send(res, 403, { error: 'refusé' });
    const [area, ...parts] = (new URL(req.url, 'http://x').searchParams.get('path') || '').split('/');
    if (area === 'admin') return await admin(req, res, parts);
    if (area === 'g') return await client(req, res, parts);
    if (area === 'espace') return await espace(req, res);
    if (area === 'menage') {
      // Efface les compteurs d'essais périmés, puis les galeries expirées.
      const tries = (await list('')).filter((k) => k.startsWith('essais/') || k.endsWith('/essais.json'));
      await Promise.all(tries.map(async (k) => { if (Date.now() - ((await getJson(k))?.since || 0) >= 900_000) await remove(k); }));
      return send(res, 200, { galeries: (await all()).length });
    }
    return send(res, 404, { error: 'introuvable' });
  } catch (e) {
    console.error(e);
    // Code renvoyé par le stockage (aucun secret) pour savoir quoi corriger.
    const detail = e.message.startsWith('Stockage') ? e.message : e.cause ? 'Stockage injoignable : vérifiez R2_ACCOUNT_ID.' : `Une erreur est survenue (${e.code || e.name}).`;
    return send(res, 500, { error: detail });
  }
}
