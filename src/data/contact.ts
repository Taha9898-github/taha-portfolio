export type ContactChannelKind = "email" | "github" | "linkedin" | "telegram";

export interface ContactChannel {
  id: ContactChannelKind;
  label: string;
  value: string;
  href: string;
  isExternal: boolean;
}

export const CONTACT_EMAIL = "nikoeetaha@gmail.com";

export const CONTACT_CHANNELS: readonly ContactChannel[] = [
  {
    id: "email",
    label: "ایمیل",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    isExternal: false,
  },
  {
    id: "github",
    label: "گیت‌هاب",
    value: "Taha9898-github",
    href: "https://github.com/Taha9898-github/",
    isExternal: true,
  },
  {
    id: "linkedin",
    label: "لینکدین",
    value: "taha-nikoee",
    href: "https://www.linkedin.com/in/taha-nikoee-664262277/",
    isExternal: true,
  },
  {
    id: "telegram",
    label: "تلگرام",
    value: "@Pv_Ted1",
    href: "https://t.me/Pv_Ted1",
    isExternal: true,
  },
] as const;
