// Password hashing: PBKDF2-SHA256 via Web Crypto.
// Stored format: pbkdf2-sha256:<iterations>:<salt base64>:<hash base64>
// (":" not "$", because Next.js expands "$" inside .env files)
// Generate one with: npm run admin:hash -- "your password"

const ITERATIONS = 210000;
const enc = new TextEncoder();

const toB64 = (buf) => Buffer.from(buf).toString("base64");
const fromB64 = (s) => new Uint8Array(Buffer.from(s, "base64"));

async function derive(password, salt, iterations) {
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations },
    key,
    256,
  );
  return new Uint8Array(bits);
}

export async function hashPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const hash = await derive(password, salt, ITERATIONS);
  return `pbkdf2-sha256:${ITERATIONS}:${toB64(salt)}:${toB64(hash)}`;
}

export function isPasswordHash(value) {
  return typeof value === "string" && /^pbkdf2-sha256:\d+:[A-Za-z0-9+/=]+:[A-Za-z0-9+/=]+$/.test(value);
}

export async function verifyPassword(password, stored) {
  if (typeof password !== "string" || !isPasswordHash(stored)) return false;
  const [, iter, saltB64, hashB64] = stored.split(":");
  const expected = fromB64(hashB64);
  const actual = await derive(password, fromB64(saltB64), Number(iter));
  if (actual.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < actual.length; i++) diff |= actual[i] ^ expected[i];
  return diff === 0;
}

export const MIN_PASSWORD_LENGTH = 8;
