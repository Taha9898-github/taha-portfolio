import { describe, it, expect, beforeEach, afterEach } from "vitest";
import {
  isAdminConfigured,
  verifyAdminPassword,
  verifyAdminCredentials,
  createSessionToken,
  verifySessionToken,
} from "../admin-auth";

describe("admin-auth", () => {
  beforeEach(() => {
    process.env.ADMIN_PASSWORD = "super-secret-password";
    process.env.ADMIN_SESSION_SECRET = "test-session-secret-123";
  });

  afterEach(() => {
    delete process.env.ADMIN_PASSWORD;
    delete process.env.ADMIN_SESSION_SECRET;
  });

  it("fails closed when ADMIN_PASSWORD is not configured", () => {
    delete process.env.ADMIN_PASSWORD;
    expect(isAdminConfigured()).toBe(false);
    expect(verifyAdminPassword("anything")).toBe(false);
    expect(verifySessionToken("123.abc.def")).toBe(false);
  });

  it("verifies valid and invalid passwords using timing-safe comparison", () => {
    expect(isAdminConfigured()).toBe(true);
    expect(verifyAdminPassword("super-secret-password")).toBe(true);
    expect(verifyAdminPassword("wrong-password")).toBe(false);
    expect(verifyAdminPassword("")).toBe(false);
  });

  it("verifies username and password when ADMIN_USERNAME is configured", () => {
    process.env.ADMIN_USERNAME = "Taha";
    expect(verifyAdminCredentials("Taha", "super-secret-password")).toBe(true);
    expect(verifyAdminCredentials("Other", "super-secret-password")).toBe(false);
    expect(verifyAdminCredentials("", "super-secret-password")).toBe(false);
    delete process.env.ADMIN_USERNAME;
  });

  it("creates and verifies signed session tokens and rejects tampered or expired ones", () => {
    const now = 1_700_000_000_000;
    const token = createSessionToken(now);
    expect(verifySessionToken(token, now + 1000)).toBe(true);

    // Tampered signature
    const tampered = `${token.slice(0, -2)}ff`;
    expect(verifySessionToken(tampered, now + 1000)).toBe(false);

    // Expired (8 days later)
    const eightDays = 8 * 24 * 60 * 60 * 1000;
    expect(verifySessionToken(token, now + eightDays)).toBe(false);
  });
});
