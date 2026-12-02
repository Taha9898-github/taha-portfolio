"use server";

import { Resend } from "resend";
import { z } from "zod";
import { CONTACT_EMAIL } from "@/data/contact";
import { appendInquiry, getPortfolioData } from "@/lib/portfolio-store";

const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "لطفاً نام خود را با حداقل ۲ کاراکتر وارد کنید.")
    .max(80, "نام نمی‌تواند بیشتر از ۸۰ کاراکتر باشد."),
  email: z
    .string()
    .trim()
    .email("لطفاً یک نشانی ایمیل معتبر وارد کنید."),
  message: z
    .string()
    .trim()
    .min(10, "لطفاً پیام خود را با حداقل ۱۰ کاراکتر بنویسید.")
    .max(2000, "متن پیام نمی‌تواند بیشتر از ۲۰۰۰ کاراکتر باشد."),
});

export interface InquiryFieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

export type InquiryActionState =
  | { status: "idle" }
  | {
      status: "validation_error";
      message: string;
      fieldErrors: InquiryFieldErrors;
    }
  | {
      status: "sent";
      message: string;
    }
  | {
      status: "fallback";
      message: string;
      email: string;
      mailtoUrl: string;
    }
  | {
      status: "error";
      message: string;
      email: string;
      mailtoUrl: string;
    };

function buildMailtoUrl(
  name: string,
  email: string,
  message: string,
  targetEmail: string
): string {
  const subject = encodeURIComponent(`پیام همکاری از طرف ${name}`);
  const body = encodeURIComponent(
    `نام: ${name}\nایمیل: ${email}\n\nپیام:\n${message}`
  );
  return `mailto:${targetEmail}?subject=${subject}&body=${body}`;
}

async function persistInquirySafe(
  entry: Parameters<typeof appendInquiry>[0]
): Promise<void> {
  try {
    await appendInquiry(entry);
  } catch {
    // Non-fatal on read-only filesystems; delivery status still surfaces to visitor.
  }
}

export async function submitInquiry(
  _prevState: InquiryActionState,
  formData: FormData
): Promise<InquiryActionState> {
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  const parsed = inquirySchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: InquiryFieldErrors = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (
        (field === "name" || field === "email" || field === "message") &&
        !fieldErrors[field]
      ) {
        fieldErrors[field] = issue.message;
      }
    }

    return {
      status: "validation_error",
      message: "لطفاً خطاهای فرم را بررسی و برطرف کنید.",
      fieldErrors,
    };
  }

  const { name, email, message } = parsed.data;
  let targetEmail = CONTACT_EMAIL;
  try {
    const data = await getPortfolioData();
    targetEmail =
      data.contactChannels.find((c) => c.id === "email")?.value ??
      CONTACT_EMAIL;
  } catch {
    targetEmail = CONTACT_EMAIL;
  }

  const mailtoUrl = buildMailtoUrl(name, email, message, targetEmail);
  const apiKey = process.env.RESEND_API_KEY?.trim();

  if (!apiKey) {
    await persistInquirySafe({
      name,
      email,
      message,
      deliveryStatus: "fallback",
    });
    return {
      status: "fallback",
      message:
        "سرویس ارسال مستقیم در حال حاضر پیکربندی نشده است؛ پیام شما در پنل مدیریت ذخیره شد و می‌توانید مستقیم با ایمیل نیز ارسال کنید.",
      email: targetEmail,
      mailtoUrl,
    };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from:
        process.env.RESEND_FROM_EMAIL ??
        "Portfolio Inquiry <onboarding@resend.dev>",
      to: [targetEmail],
      replyTo: email,
      subject: `پیام جدید از ${name} در پورتفولیو`,
      text: `نام: ${name}\nایمیل: ${email}\n\nپیام:\n${message}`,
    });

    if (error) {
      await persistInquirySafe({
        name,
        email,
        message,
        deliveryStatus: "error",
      });
      return {
        status: "error",
        message:
          "ارسال پیام با خطا مواجه شد. لطفاً از طریق ایمیل مستقیم یا تلگرام در تماس باشید.",
        email: targetEmail,
        mailtoUrl,
      };
    }

    await persistInquirySafe({
      name,
      email,
      message,
      deliveryStatus: "sent",
    });
    return {
      status: "sent",
      message: "پیام شما با موفقیت ارسال شد. به‌زودی پاسخ خواهم داد.",
    };
  } catch {
    await persistInquirySafe({
      name,
      email,
      message,
      deliveryStatus: "error",
    });
    return {
      status: "error",
      message:
        "در ارتباط با سرویس ارسال ایمیل مشکلی پیش آمد. می‌توانید مستقیم ایمیل بفرستید.",
      email: targetEmail,
      mailtoUrl,
    };
  }
}
