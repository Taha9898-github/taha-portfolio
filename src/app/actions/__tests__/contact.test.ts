import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const { mockSend } = vi.hoisted(() => ({
  mockSend: vi.fn(),
}));

vi.mock("resend", () => ({
  Resend: vi.fn().mockImplementation(() => ({
    emails: {
      send: mockSend,
    },
  })),
}));

import { Resend } from "resend";
import { submitInquiry, type InquiryActionState } from "@/app/actions/contact";

const INITIAL_STATE: InquiryActionState = { status: "idle" };

function buildFormData(fields: Record<string, string>): FormData {
  const formData = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    formData.set(key, value);
  }
  return formData;
}

describe("submitInquiry Server Action", () => {
  const originalApiKey = process.env.RESEND_API_KEY;
  const originalFromEmail = process.env.RESEND_FROM_EMAIL;
  let tempDir: string;

  beforeEach(async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "contact-test-"));
    process.env.PORTFOLIO_DATA_PATH = path.join(tempDir, "portfolio.json");
    delete process.env.RESEND_API_KEY;
    delete process.env.RESEND_FROM_EMAIL;
    vi.clearAllMocks();
  });

  afterEach(async () => {
    delete process.env.PORTFOLIO_DATA_PATH;
    await fs.rm(tempDir, { recursive: true, force: true });
    if (originalApiKey !== undefined) {
      process.env.RESEND_API_KEY = originalApiKey;
    } else {
      delete process.env.RESEND_API_KEY;
    }
    if (originalFromEmail !== undefined) {
      process.env.RESEND_FROM_EMAIL = originalFromEmail;
    } else {
      delete process.env.RESEND_FROM_EMAIL;
    }
  });

  it("returns Persian validation errors for empty or invalid inquiry fields", async () => {
    const formData = buildFormData({
      name: "ا",
      email: "not-an-email",
      message: "سلام",
    });

    const result = await submitInquiry(INITIAL_STATE, formData);

    expect(result.status).toBe("validation_error");
    if (result.status === "validation_error") {
      expect(result.fieldErrors.name).toMatch(/[\u0600-\u06FF]/);
      expect(result.fieldErrors.email).toMatch(/[\u0600-\u06FF]/);
      expect(result.fieldErrors.message).toMatch(/[\u0600-\u06FF]/);
    }
  });

  it("returns a structured mailto fallback when RESEND_API_KEY is not configured", async () => {
    const formData = buildFormData({
      name: "سارا محمدی",
      email: "sara@example.com",
      message: "سلام طاها، درباره همکاری در یک پروژه وب پیام می‌دهم.",
    });

    const result = await submitInquiry(INITIAL_STATE, formData);

    expect(result.status).toBe("fallback");
    if (result.status === "fallback") {
      expect(result.email).toBe("nikoeetaha@gmail.com");
      expect(result.mailtoUrl).toMatch(/^mailto:nikoeetaha@gmail\.com\?/);
      expect(result.mailtoUrl).toContain("subject=");
      expect(result.mailtoUrl).toContain("body=");
      expect(result.message).toMatch(/[\u0600-\u06FF]/);
    }
    expect(Resend).not.toHaveBeenCalled();
  });

  it("delivers inquiry via Resend when RESEND_API_KEY is configured", async () => {
    process.env.RESEND_API_KEY = "re_test_123456";
    mockSend.mockResolvedValueOnce({ data: { id: "email_123" }, error: null });

    const formData = buildFormData({
      name: "علی رضایی",
      email: "ali@example.com",
      message: "سلام، علاقه‌مند به همکاری در طراحی محصول هستیم.",
    });

    const result = await submitInquiry(INITIAL_STATE, formData);

    expect(Resend).toHaveBeenCalledWith("re_test_123456");
    expect(mockSend).toHaveBeenCalledWith(
      expect.objectContaining({
        from: "Portfolio Inquiry <onboarding@resend.dev>",
        to: ["nikoeetaha@gmail.com"],
        replyTo: "ali@example.com",
      })
    );
    expect(result.status).toBe("sent");
    if (result.status === "sent") {
      expect(result.message).toMatch(/[\u0600-\u06FF]/);
    }
  });

  it("uses RESEND_FROM_EMAIL when configured", async () => {
    process.env.RESEND_API_KEY = "re_test_123456";
    process.env.RESEND_FROM_EMAIL = "Taha <hello@taha.dev>";
    mockSend.mockResolvedValueOnce({ data: { id: "email_456" }, error: null });

    const formData = buildFormData({
      name: "علی رضایی",
      email: "ali@example.com",
      message: "سلام، علاقه‌مند به همکاری در طراحی محصول هستیم.",
    });

    await submitInquiry(INITIAL_STATE, formData);

    expect(mockSend).toHaveBeenCalledWith(
      expect.objectContaining({
        from: "Taha <hello@taha.dev>",
      })
    );
  });

  it("returns error state with mailto fallback when Resend delivery fails", async () => {
    process.env.RESEND_API_KEY = "re_test_123456";
    mockSend.mockResolvedValueOnce({
      data: null,
      error: { message: "API error", name: "validation_error" },
    });

    const formData = buildFormData({
      name: "علی رضایی",
      email: "ali@example.com",
      message: "سلام، علاقه‌مند به همکاری در طراحی محصول هستیم.",
    });

    const result = await submitInquiry(INITIAL_STATE, formData);

    expect(result.status).toBe("error");
    if (result.status === "error") {
      expect(result.email).toBe("nikoeetaha@gmail.com");
      expect(result.mailtoUrl).toMatch(/^mailto:nikoeetaha@gmail\.com\?/);
      expect(result.message).toMatch(/[\u0600-\u06FF]/);
    }
  });
});
