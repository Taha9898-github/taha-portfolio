"use client";

import { useActionState, useEffect, useState, type ReactNode } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import {
  submitInquiry,
  type InquiryActionState,
  type InquiryFieldErrors,
} from "@/app/actions/contact";
import { Reveal, SpotlightCard } from "@/components/motion/MotionPrimitives";
import {
  CONTACT_CHANNELS,
  CONTACT_EMAIL,
  type ContactChannel,
  type ContactChannelKind,
} from "@/data/contact";

const INITIAL_STATE: InquiryActionState = { status: "idle" };
const INITIAL_VALUES = { name: "", email: "", message: "" };

type InquiryField = keyof typeof INITIAL_VALUES;

function validateInquiryField(
  field: InquiryField,
  value: string
): string | undefined {
  const trimmed = value.trim();
  if (field === "name") {
    if (trimmed.length < 2) {
      return "لطفاً نام خود را با حداقل ۲ کاراکتر وارد کنید.";
    }
    if (trimmed.length > 80) {
      return "نام نمی‌تواند بیشتر از ۸۰ کاراکتر باشد.";
    }
    return undefined;
  }

  if (field === "email") {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return "لطفاً یک نشانی ایمیل معتبر وارد کنید.";
    }
    return undefined;
  }

  if (trimmed.length < 10) {
    return "لطفاً پیام خود را با حداقل ۱۰ کاراکتر بنویسید.";
  }
  if (trimmed.length > 2000) {
    return "متن پیام نمی‌تواند بیشتر از ۲۰۰۰ کاراکتر باشد.";
  }
  return undefined;
}

const CHANNEL_ICONS: Record<ContactChannelKind, ReactNode> = {
  email: <Mail className="h-5 w-5 text-[#60A5FA]" />,
  github: <Github className="h-5 w-5 text-zinc-200" />,
  linkedin: <Linkedin className="h-5 w-5 text-[#60A5FA]" />,
  telegram: <Send className="h-5 w-5 text-[#8B5CF6]" />,
};

interface ContactSectionProps {
  channels?: readonly ContactChannel[];
}

export function ContactSection({
  channels = CONTACT_CHANNELS,
}: ContactSectionProps) {
  const contactEmail =
    channels.find((c) => c.id === "email")?.value ?? CONTACT_EMAIL;
  const [state, formAction, isPending] = useActionState(
    submitInquiry,
    INITIAL_STATE
  );
  const [copied, setCopied] = useState(false);
  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState<Partial<Record<InquiryField, boolean>>>(
    {}
  );

  useEffect(() => {
    if (state.status === "sent") {
      setValues(INITIAL_VALUES);
      setTouched({});
    }
  }, [state]);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  function handleFieldChange(field: InquiryField, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  function handleFieldBlur(field: InquiryField) {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }

  const serverErrors: InquiryFieldErrors =
    state.status === "validation_error" ? state.fieldErrors : {};

  const fieldErrors: InquiryFieldErrors = {
    name: touched.name
      ? validateInquiryField("name", values.name)
      : serverErrors.name,
    email: touched.email
      ? validateInquiryField("email", values.email)
      : serverErrors.email,
    message: touched.message
      ? validateInquiryField("message", values.message)
      : serverErrors.message,
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-24 border-t border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12 max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wide text-[#60A5FA]">
              ارتباط و همکاری
            </p>
            <h2
              id="contact-heading"
              className="font-display text-3xl font-bold text-white sm:text-4xl"
            >
              گفت‌وگو درباره پروژه یا فرصت همکاری
            </h2>
            <p className="text-sm leading-7 text-zinc-400 sm:text-base">
              از طریق هر یک از راه‌های ارتباطی زیر یا فرم پیام مستقیم می‌توانید با
              من در تماس باشید.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Channels */}
          <Reveal delay={0.05} className="space-y-4 lg:col-span-5">
            {channels.map((channel) => (
              <SpotlightCard key={channel.id} className="p-4">
                <div className="flex items-center justify-between gap-4">
                  <a
                    href={channel.href}
                    target={channel.isExternal ? "_blank" : undefined}
                    rel={channel.isExternal ? "noopener noreferrer" : undefined}
                    className="flex min-w-0 flex-1 items-center gap-3.5"
                  >
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#14141E]">
                      {CHANNEL_ICONS[channel.id]}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-zinc-400">
                        {channel.label}
                      </div>
                      <div
                        dir="ltr"
                        className="ltr-token truncate text-sm font-medium text-white"
                      >
                        {channel.value}
                      </div>
                    </div>
                  </a>

                  {channel.id === "email" ? (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="کپی ایمیل"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/10 bg-[#14141E] px-3 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-[#3B82F6]/50 hover:text-white"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span className="text-emerald-400">کپی شد</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>کپی</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`باز کردن ${channel.label}`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#14141E] text-zinc-400 transition-colors hover:border-[#3B82F6]/50 hover:text-white"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </SpotlightCard>
            ))}
          </Reveal>

          {/* Interactive Inquiry Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <SpotlightCard className="p-6 sm:p-8">
              <form action={formAction} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label
                      htmlFor="inquiry-name"
                      className="block text-sm font-medium text-zinc-200"
                    >
                      نام
                    </label>
                    <input
                      id="inquiry-name"
                      name="name"
                      type="text"
                      required
                      value={values.name}
                      onChange={(e) => handleFieldChange("name", e.target.value)}
                      onBlur={() => handleFieldBlur("name")}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={
                        fieldErrors.name ? "inquiry-name-error" : undefined
                      }
                      placeholder="نام و نام خانوادگی"
                      className="w-full rounded-xl border border-white/10 bg-[#14141E] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#3B82F6] focus:outline-none"
                    />
                    {fieldErrors.name && (
                      <p
                        id="inquiry-name-error"
                        className="text-xs text-rose-400"
                      >
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="inquiry-email"
                      className="block text-sm font-medium text-zinc-200"
                    >
                      ایمیل
                    </label>
                    <input
                      id="inquiry-email"
                      name="email"
                      type="email"
                      dir="ltr"
                      required
                      value={values.email}
                      onChange={(e) =>
                        handleFieldChange("email", e.target.value)
                      }
                      onBlur={() => handleFieldBlur("email")}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={
                        fieldErrors.email ? "inquiry-email-error" : undefined
                      }
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/10 bg-[#14141E] px-4 py-3 text-left text-sm text-white placeholder:text-zinc-500 focus:border-[#3B82F6] focus:outline-none"
                    />
                    {fieldErrors.email && (
                      <p
                        id="inquiry-email-error"
                        className="text-xs text-rose-400"
                      >
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="inquiry-message"
                    className="block text-sm font-medium text-zinc-200"
                  >
                    پیام
                  </label>
                  <textarea
                    id="inquiry-message"
                    name="message"
                    rows={5}
                    required
                    value={values.message}
                    onChange={(e) =>
                      handleFieldChange("message", e.target.value)
                    }
                    onBlur={() => handleFieldBlur("message")}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={
                      fieldErrors.message ? "inquiry-message-error" : undefined
                    }
                    placeholder="درباره پروژه، فرصت شغلی یا ایده‌تان بنویسید..."
                    className="w-full rounded-xl border border-white/10 bg-[#14141E] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#3B82F6] focus:outline-none"
                  />
                  {fieldErrors.message && (
                    <p
                      id="inquiry-message-error"
                      className="text-xs text-rose-400"
                    >
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                {state.status === "sent" && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{state.message}</span>
                  </div>
                )}

                {(state.status === "fallback" || state.status === "error") && (
                  <div
                    role="status"
                    className="space-y-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                      <span>{state.message}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={state.mailtoUrl}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#60A5FA]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>ارسال مستقیم با ایمیل</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#14141E] px-3 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/30"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span dir="ltr" className="ltr-token">
                          {state.email}
                        </span>
                      </button>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-[#3B82F6] to-[#7C3AED] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#3B82F6]/20 transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  <span>{isPending ? "در حال ارسال..." : "ارسال پیام"}</span>
                </button>
              </form>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
