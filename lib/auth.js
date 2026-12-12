// Admin session: cookie value "<expiryMs>.<hex HMAC-SHA256(expiryMs)>".
// Signing key: ADMIN_SESSION_SECRET, or ADMIN_PASSWORD_HASH when no separate
// secret is set. Web Crypto only, so this runs in middleware (edge) and in
// route handlers. Password checking lives in lib/adminPassword.js (needs DB).

export const SESSION_COOKIE = "admin_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days, in seconds

const enc = new TextEncoder();

function secretMaterial() {
  const secret = process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD_HASH;
  return secret ? `portfolio-admin:${secret}` : null;
}

async function hmacHex(message) {
  const material = secretMaterial();
  if (!material) return null;
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(material),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, "0")).join("");
}

export function timingSafeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export function adminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD_HASH);
}

export async function createSessionToken() {
  const expires = Date.now() + SESSION_MAX_AGE * 1000;
  return `${expires}.${await hmacHex(String(expires))}`;
}

export async function verifySessionToken(token) {
  if (!token || !adminConfigured()) return false;
  const [expires, sig] = token.split(".");
  if (!expires || !sig || Number(expires) < Date.now()) return false;
  return timingSafeEqual(sig, await hmacHex(expires));
}

export async function isAdminRequest(request) {
  return verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);
}
