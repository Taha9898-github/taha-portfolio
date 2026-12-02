import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "taha_admin_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function getAdminUsername(): string | null {
  const user = process.env.ADMIN_USERNAME?.trim();
  return user && user.length > 0 ? user : null;
}

function getAdminPassword(): string | null {
  const pw = process.env.ADMIN_PASSWORD?.trim();
  return pw && pw.length > 0 ? pw : null;
}

function getSessionSecret(): string | null {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (secret && secret.length > 0) return secret;
  return getAdminPassword();
}

function sha256Buffer(value: string): Buffer {
  return crypto.createHash("sha256").update(value, "utf8").digest();
}

export function isAdminConfigured(): boolean {
  return getAdminPassword() !== null;
}

export function verifyAdminPassword(candidate: string): boolean {
  const expected = getAdminPassword();
  if (!expected || !candidate) return false;
  return crypto.timingSafeEqual(
    sha256Buffer(candidate),
    sha256Buffer(expected)
  );
}

export function verifyAdminCredentials(
  username: string,
  password: string
): boolean {
  const expectedUser = getAdminUsername();
  if (expectedUser) {
    if (!username) return false;
    const userOk = crypto.timingSafeEqual(
      sha256Buffer(username.trim()),
      sha256Buffer(expectedUser)
    );
    if (!userOk) return false;
  }
  return verifyAdminPassword(password);
}

function signPayload(payload: string, secret: string): string {
  return crypto
    .createHmac("sha256", secret)
    .update(payload, "utf8")
    .digest("hex");
}

export function createSessionToken(nowMs = Date.now()): string {
  const secret = getSessionSecret();
  if (!secret) {
    throw new Error("ADMIN_PASSWORD is not configured");
  }
  const issuedAt = String(nowMs);
  const nonce = crypto.randomBytes(16).toString("hex");
  const payload = `${issuedAt}.${nonce}`;
  const sig = signPayload(payload, secret);
  return `${payload}.${sig}`;
}

export function verifySessionToken(
  token: string | undefined,
  nowMs = Date.now()
): boolean {
  const secret = getSessionSecret();
  if (!secret || !token) return false;

  const parts = token.split(".");
  if (parts.length !== 3) return false;

  const [issuedAtStr, nonce, providedSig] = parts;
  const issuedAt = Number(issuedAtStr);
  if (!Number.isFinite(issuedAt) || !nonce || !providedSig) return false;
  if (nowMs - issuedAt > SESSION_TTL_MS || issuedAt > nowMs + 60_000) {
    return false;
  }

  const expectedSig = signPayload(`${issuedAtStr}.${nonce}`, secret);
  if (providedSig.length !== expectedSig.length) return false;

  return crypto.timingSafeEqual(
    Buffer.from(providedSig, "utf8"),
    Buffer.from(expectedSig, "utf8")
  );
}

export async function isAdminAuthenticated(): Promise<boolean> {
  if (!isAdminConfigured()) return false;
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
