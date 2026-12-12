import { getSetting, setSetting, deleteSetting } from "@/lib/content/store";
import { verifyPassword, hashPassword, isPasswordHash } from "@/lib/password";
import { timingSafeEqual } from "@/lib/auth";

// The active password hash: one saved from /admin (database, or local file in
// development) wins; otherwise ADMIN_PASSWORD_HASH from the environment.
const KEY = "password_hash";

export async function activePasswordHash() {
  try {
    const saved = await getSetting(KEY);
    if (isPasswordHash(saved)) return saved;
  } catch (err) {
    console.error("[admin] could not read saved password hash:", err.message);
  }
  return process.env.ADMIN_PASSWORD_HASH || null;
}

export async function checkPassword(password) {
  const hash = await activePasswordHash();
  return hash ? verifyPassword(password, hash) : false;
}

export async function changePassword(newPassword) {
  await setSetting(KEY, await hashPassword(newPassword));
}

// Forget the password saved from /admin, so ADMIN_PASSWORD_HASH applies again.
export async function clearSavedPassword() {
  await deleteSetting(KEY);
}

export function resetCodeConfigured() {
  return Boolean(process.env.ADMIN_RESET_CODE);
}

export function checkResetCode(code) {
  const expected = process.env.ADMIN_RESET_CODE;
  return Boolean(expected) && timingSafeEqual(String(code ?? ""), expected);
}
