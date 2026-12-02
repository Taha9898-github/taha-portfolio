export type SkillGroupId = "frontend" | "languages" | "workflow";

export interface Skill {
  readonly name: string;
  readonly context: string;
  readonly badge?: string;
}

export interface SkillGroup {
  readonly id: SkillGroupId;
  readonly title: string;
  readonly subtitle: string;
  readonly accent: "blue" | "violet";
  readonly skills: readonly Skill[];
}

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: "frontend",
    title: "توسعه فرانت‌اند و رابط کاربری",
    subtitle: "ساخت تجربه‌های بصری سریع، تمیز و واکنش‌گرا",
    accent: "blue",
    skills: [
      {
        name: "React",
        context:
          "ساخت کامپوننت‌های تعاملی، مدیریت وضعیت و معماری رابط کاربری ماژولار",
      },
      {
        name: "Next.js",
        context:
          "پیاده‌سازی اپلیکیشن‌های وب با App Router، رندرینگ بهینه و مسیرهای پویا",
      },
      {
        name: "Tailwind CSS",
        context:
          "طراحی سیستم‌های بصری دقیق، چیدمان Bento و استایل‌دهی سریع بدون کد اضافه",
      },
      {
        name: "HTML/CSS",
        context:
          "ساختاردهی معنایی، دسترسی‌پذیری وب و کنترل دقیق چیدمان‌های RTL فارسی",
      },
    ],
  },
  {
    id: "languages",
    title: "زبان‌های برنامه‌نویسی",
    subtitle: "منطق، تایپ‌سیفتی و حل مسئله در وب و اسکریپت‌نویسی",
    accent: "violet",
    skills: [
      {
        name: "JavaScript / TypeScript",
        context:
          "توسعه منطق سمت کلاینت و سرور با تایپ‌سیفتی کامل و ساختار قابل نگهداری",
      },
      {
        name: "Python",
        context:
          "اسکریپت‌نویسی سریع، اتوماسیون جریان‌های کاری و ابزارهای پردازش داده",
      },
    ],
  },
  {
    id: "workflow",
    title: "ابزارها و جریان مهندسی محصول",
    subtitle: "تحویل واقعی محصول با استانداردهای تیمی و ابزارهای هوشمند",
    accent: "blue",
    skills: [
      {
        name: "Git",
        context:
          "مدیریت نسخه، کار با شاخه‌های موازی و ثبت تغییرات خوانا در پروژه‌ها",
      },
      {
        name: "AI-Assisted Product Engineering",
        context:
          "بهره‌گیری هدفمند از هوش مصنوعی در طراحی، تست‌نویسی و سرعت‌بخشیدن به ساخت محصول",
      },
    ],
  },
];
