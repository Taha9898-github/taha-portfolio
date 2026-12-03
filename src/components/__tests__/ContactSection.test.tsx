import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";

const { mockSubmitInquiry } = vi.hoisted(() => ({
  mockSubmitInquiry: vi.fn(),
}));

vi.mock("@/app/actions/contact", () => ({
  submitInquiry: mockSubmitInquiry,
}));

import { ContactSection } from "@/components/ContactSection";

describe("ContactSection", () => {
  const writeTextMock = vi.fn().mockResolvedValue(undefined);

  beforeEach(() => {
    vi.clearAllMocks();
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: writeTextMock },
      configurable: true,
    });
  });

  it("renders all four verified Contact Channels with correct links", () => {
    const { container } = render(<ContactSection />);

    const section = container.querySelector("section#contact");
    expect(section).toBeInTheDocument();

    const emailLink = screen.getByRole("link", { name: /nikoeetaha@gmail\.com/i });
    expect(emailLink).toHaveAttribute("href", "mailto:nikoeetaha@gmail.com");

    const githubLink = screen.getByRole("link", { name: /Taha9898-github/i });
    expect(githubLink).toHaveAttribute("href", "https://github.com/Taha9898-github/");
    expect(githubLink).toHaveAttribute("target", "_blank");
    expect(githubLink).toHaveAttribute("rel", expect.stringContaining("noopener"));

    const linkedinLink = screen.getByRole("link", { name: /taha-nikoee/i });
    expect(linkedinLink).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/taha-nikoee-664262277/"
    );
    expect(linkedinLink).toHaveAttribute("target", "_blank");

    const telegramLink = screen.getByRole("link", { name: /@Pv_Ted1/i });
    expect(telegramLink).toHaveAttribute("href", "https://t.me/Pv_Ted1");
    expect(telegramLink).toHaveAttribute("target", "_blank");
  });

  it("copies email address on one-click copy button and shows copied feedback", async () => {
    render(<ContactSection />);

    const copyButton = screen.getByRole("button", { name: /کپی ایمیل/i });
    fireEvent.click(copyButton);

    await waitFor(() => {
      expect(writeTextMock).toHaveBeenCalledWith("nikoeetaha@gmail.com");
    });

    expect(await screen.findByText(/کپی شد/)).toBeInTheDocument();
  });

  it("submits Inquiry form and displays mailto fallback when Resend is unconfigured", async () => {
    mockSubmitInquiry.mockResolvedValueOnce({
      status: "fallback",
      message: "سرویس ارسال مستقیم در حال حاضر پیکربندی نشده است.",
      email: "nikoeetaha@gmail.com",
      mailtoUrl: "mailto:nikoeetaha@gmail.com?subject=test&body=hello",
    });

    render(<ContactSection />);

    fireEvent.change(screen.getByRole("textbox", { name: /^نام$/i }), {
      target: { value: "سارا محمدی" },
    });
    fireEvent.change(screen.getByRole("textbox", { name: /^ایمیل$/i }), {
      target: { value: "sara@example.com" },
    });
    fireEvent.change(screen.getByRole("textbox", { name: /^پیام$/i }), {
      target: { value: "سلام طاها، درباره همکاری پیام می‌دهم." },
    });

    const submitButton = screen.getByRole("button", { name: /ارسال پیام/i });
    fireEvent.submit(submitButton.closest("form")!);

    await waitFor(() => {
      expect(mockSubmitInquiry).toHaveBeenCalledTimes(1);
    });

    const mailtoFallbackLink = await screen.findByRole("link", {
      name: /ارسال مستقیم با ایمیل/i,
    });
    expect(mailtoFallbackLink).toHaveAttribute(
      "href",
      "mailto:nikoeetaha@gmail.com?subject=test&body=hello"
    );
  });

  it("displays Persian validation errors returned by submitInquiry", async () => {
    mockSubmitInquiry.mockResolvedValueOnce({
      status: "validation_error",
      message: "لطفاً خطاهای فرم را بررسی و برطرف کنید.",
      fieldErrors: {
        name: "لطفاً نام خود را با حداقل ۲ کاراکتر وارد کنید.",
        email: "لطفاً یک نشانی ایمیل معتبر وارد کنید.",
      },
    });

    render(<ContactSection />);

    const submitButton = screen.getByRole("button", { name: /ارسال پیام/i });
    fireEvent.submit(submitButton.closest("form")!);

    expect(
      await screen.findByText("لطفاً نام خود را با حداقل ۲ کاراکتر وارد کنید.")
    ).toBeInTheDocument();
    expect(
      await screen.findByText("لطفاً یک نشانی ایمیل معتبر وارد کنید.")
    ).toBeInTheDocument();
  });

  it("preserves form input values on validation_error and shows instant client-side validation on blur/change", async () => {
    mockSubmitInquiry.mockResolvedValueOnce({
      status: "validation_error",
      message: "لطفاً خطاهای فرم را بررسی و برطرف کنید.",
      fieldErrors: {
        message: "لطفاً پیام خود را با حداقل ۱۰ کاراکتر بنویسید.",
      },
    });

    render(<ContactSection />);

    const nameInput = screen.getByRole("textbox", { name: /^نام$/i });
    const emailInput = screen.getByRole("textbox", { name: /^ایمیل$/i });
    const messageInput = screen.getByRole("textbox", { name: /^پیام$/i });

    fireEvent.change(nameInput, { target: { value: "طاها" } });
    fireEvent.change(emailInput, { target: { value: "invalid-email" } });
    fireEvent.blur(emailInput);

    expect(
      screen.getByText("لطفاً یک نشانی ایمیل معتبر وارد کنید.")
    ).toBeInTheDocument();

    fireEvent.change(emailInput, { target: { value: "taha@example.com" } });
    expect(
      screen.queryByText("لطفاً یک نشانی ایمیل معتبر وارد کنید.")
    ).not.toBeInTheDocument();

    fireEvent.change(messageInput, { target: { value: "سلام" } });
    fireEvent.submit(nameInput.closest("form")!);

    expect(
      await screen.findByText("لطفاً پیام خود را با حداقل ۱۰ کاراکتر بنویسید.")
    ).toBeInTheDocument();
    expect(nameInput).toHaveValue("طاها");
    expect(emailInput).toHaveValue("taha@example.com");
    expect(messageInput).toHaveValue("سلام");
  });
});
