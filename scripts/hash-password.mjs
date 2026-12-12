// Usage: npm run admin:hash -- "your password"
// Prints a PBKDF2-SHA256 hash for the ADMIN_PASSWORD_HASH environment variable.
// Same format as lib/password.js.
import { webcrypto as crypto } from "node:crypto";

const password = process.argv[2];
if (!password) {
  console.error('Usage: npm run admin:hash -- "your password"');
  process.exit(1);
}
const ITERATIONS = 210000;
const salt = crypto.getRandomValues(new Uint8Array(16));
const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: ITERATIONS }, key, 256);
const b64 = (u) => Buffer.from(u).toString("base64");
console.log(`pbkdf2-sha256:${ITERATIONS}:${b64(salt)}:${b64(new Uint8Array(bits))}`);
