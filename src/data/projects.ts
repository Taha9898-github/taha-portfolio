export interface ProjectLink {
  label: string;
  href: string;
  kind: "github" | "live" | "docs";
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  isFlagship?: boolean;
  year: string;
  role: string;
  techStack: string[];
  problem: string;
  architecture: string;
  highlights: string[];
  links: ProjectLink[];
}

export interface UpcomingSlot {
  id: string;
  title: string;
  description: string;
  statusLabel: string;
  expectedStack: string[];
}

/**
 * Static list of published Projects (per ADR-0001).
 * Append new Project entries here to publish them automatically without layout changes.
 */
export const PROJECTS: Project[] = [
  {
    slug: "taha-portfolio",
    title: "پورتفولیو شخصی طاها نیکوئی",
    subtitle: "مطالعه موردی شاخص — وب‌سایت معرفی و نمایشگر مهندسی محصول",
    summary:
      "طراحی و مهندسی یک پورتفولیوی راست‌به‌چپ (RTL) با هویت بصری Editorial Dark Studio، تایپوگرافی بومی آراد و روئین، لایه داده تایپ‌شده و صفحات مطالعه موردی استاتیک.",
    isFlagship: true,
    year: "۱۴۰۴",
    role: "طراح محصول و توسعه‌دهنده فرانت‌اند",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Three.js",
      "Vitest",
    ],
    problem:
      "در ورود به بازار کار به‌عنوان یک توسعه‌دهنده ۱۷ ساله بدون کارفرمای پیشین، تکیه بر قالب‌های آماده نمی‌توانست سطح واقعی دقت مهندسی و سلیقه بصری را نشان دهد. هدف این بود که خود پورتفولیو به‌عنوان یک محصول واقعی، سریع و قابل بررسی، استاندارد فنی و طراحی را ثابت کند و هم‌زمان امکان افزودن نامحدود پروژه‌های آینده را بدون تغییر ساختار فراهم سازد.",
    architecture:
      "معماری پروژه بر پایه Next.js App Router و لایه داده تایپ‌شده در TypeScript (ADR-0001) بنا شده است تا تمام صفحات مطالعه موردی در زمان بیلد به‌صورت استاتیک (SSG) تولید شوند. در سطح رابط کاربری، فونت‌های آراد و روئین به‌صورت محلی میزبانی شده و اصطلاحات فنی انگلیسی با جداسازی جهت (dir=\"ltr\") در متن فارسی خوانایی کامل دارند.",
    highlights: [
      "لایه داده ایستا و توسعه‌پذیر برای افزودن نامحدود Project و Upcoming Slot بدون تغییر کامپوننت‌ها",
      "تولید ایستا (SSG) مسیرهای /projects/[slug] با مدیریت خطای notFound برای اسلاگ‌های نامعتبر",
      "پشتیبانی کامل از RTL فارسی همراه با جداسازی دقیق توکن‌های انگلیسی و تایپوگرافی آراد و روئین",
      "پوشش تست خودکار برای لایه داده، رندر رابط کاربری و مسیرهای داینامیک با Vitest و Testing Library",
    ],
    links: [
      {
        label: "مشاهده کد منبع در GitHub",
        href: "https://github.com/Taha9898-github/",
        kind: "github",
      },
    ],
  },
];

/**
 * Static list of Upcoming Slots (per ADR-0001).
 * Append or replace entries as upcoming slots move into published Projects.
 */
export const UPCOMING_SLOTS: UpcomingSlot[] = [
  {
    id: "upcoming-ai-workspace",
    title: "دستیار طراحی و جریان کار هوشمند",
    description:
      "ابزار وب برای مدیریت پرامپت‌ها و مستندسازی سریع محصولات دیجیتال با رابط تاریک و واکنش‌گرا.",
    statusLabel: "به‌زودی",
    expectedStack: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "upcoming-ui-kit",
    title: "مجموعه کامپوننت‌های RTL مدرن",
    description:
      "کیت رابط کاربری دسترس‌پذیر و بهینه برای پروژه‌های فارسی با پشتیبانی کامل از کیبورد و انیمیشن‌های ظریف.",
    statusLabel: "به‌زودی",
    expectedStack: ["React", "TypeScript", "Framer Motion"],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
