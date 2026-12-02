"use client";

import { useActionState, useState, type ReactNode } from "react";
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
} from "@/app/actions/contact";
import {
  CONTACT_CHANNELS,
  CONTACT_EMAIL,
  type ContactChannelKind,
} from "@/data/contact";

const INITIAL_STATE: InquiryActionState = { status: "idle" };

const CHANNEL_ICONS: Record<ContactChannelKind, ReactNode> = {
  email: <Mail className="h-5 w-5 text-[#60A5FA]" />,
  github: <Github className="h-5 w-5 text-zinc-200" />,
  linkedin: <Linkedin className="h-5 w-5 text-[#60A5FA]" />,
  telegram: <Send className="h-5 w-5 text-[#8B5CF6]" />,
};

export function ContactSection() {
  const [state, formAction, isPending] = useActionState(
    submitInquiry,
    INITIAL_STATE
  );
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  const fieldErrors =
    state.status === "validation_error" ? state.fieldErrors : {};

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-24 border-t border-white/10 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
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

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Channels */}
          <div className="space-y-4 lg:col-span-5">
            {CONTACT_CHANNELS.map((channel) => (
              <div
                key={channel.id}
                className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0E0E14] p-4 transition-colors hover:border-[#3B82F6]/40"
              >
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
            ))}
          </div>

          {/* Interactive Inquiry Form */}
          <div className="rounded-2xl border border-white/10 bg-[#0E0E14] p-6 sm:p-8 lg:col-span-7">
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
          </div>
        </div>
      </div>
    </section>
  );
}
