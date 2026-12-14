/**
 * Minimal single-owner admin session.
 *
 * The dashboard has exactly one user (the site owner), so instead of a user
 * table this uses one password from the environment and a signed cookie:
 *
 *   ADMIN_PASSWORD        required — the password typed on /admin/login.
 *   ADMIN_SESSION_SECRET  optional — key for signing the cookie. When unset it
 *                         is derived from ADMIN_PASSWORD, so changing the
 *                         password also signs everyone out.
 *
 * Uses Web Crypto only, so it runs in both the proxy and Node server code.
 */

export const SESSION_COOKIE = "admin_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days, in seconds

const encoder = new TextEncoder();

function secret(): string | null {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return null;
  return process.env.ADMIN_SESSION_SECRET || `${password}:portfolio-admin`;
}

/** True when the dashboard has been configured with a password. */
export function adminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD);
}

function toHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function hmac(key: string, data: string): Promise<string> {
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    encoder.encode(key),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  return toHex(await crypto.subtle.sign("HMAC", cryptoKey, encoder.encode(data)));
}

/** Compare two strings in constant time (for equal lengths). */
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** Check a typed password against ADMIN_PASSWORD without leaking timing. */
export async function passwordMatches(input: string): Promise<boolean> {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  // Hash both sides first so the comparison length never depends on input.
  const [a, b] = await Promise.all([
    hmac("pw", input),
    hmac("pw", expected),
  ]);
  return safeEqual(a, b);
}

/** Create a signed token: "<expiry-ms>.<signature>". */
export async function createSessionToken(): Promise<string> {
  const key = secret();
  if (!key) throw new Error("ADMIN_PASSWORD is not set");
  const expires = String(Date.now() + SESSION_MAX_AGE * 1000);
  return `${expires}.${await hmac(key, expires)}`;
}

/** Valid when the signature matches and the expiry is in the future. */
export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  const key = secret();
  if (!key || !token) return false;
  const [expires, signature] = token.split(".");
  if (!expires || !signature || !/^\d+$/.test(expires)) return false;
  if (Number(expires) < Date.now()) return false;
  return safeEqual(signature, await hmac(key, expires));
}
