export interface ProfileNarrativeBlock {
  readonly title: string;
  readonly summary: string;
  readonly tokens?: readonly string[];
}

export interface ProfileHighlight {
  readonly label: string;
  readonly value: string;
  readonly detail: string;
  readonly accent: "blue" | "violet";
}

export interface Profile {
  readonly name: string;
  readonly englishName: string;
  readonly age: number;
  readonly ageLabel: string;
  readonly role: string;
  readonly headline: string;
  readonly journey: ProfileNarrativeBlock;
  readonly focus: ProfileNarrativeBlock;
  readonly highlights: readonly ProfileHighlight[];
}

export const PROFILE: Profile = {
  name: "طاها نیکوئی",
  englishName: "Taha Nikoee",
  age: 17,
  ageLabel: "۱۷ ساله",
  role: "طراح وب و توسعه‌دهنده محصولات دیجیتال",
  headline:
    "در ۱۷ سالگی با کنجکاوی عمیق و تمرکز بر کیفیت، ایده‌ها را به محصولات وب واقعی و دقیق تبدیل می‌کنم.",
  journey: {
    title: "مسیر یادگیری و نقطه شروع",
    summary:
      "مسیرم را از کنجکاوی در ساختار وب و کدنویسی پایه شروع کردم و قدم‌به‌قدم از طراحی رابط‌های کاربری ساده به مهندسی اپلیکیشن‌های مدرن و مقیاس‌پذیر رسیدم.",
    tokens: ["HTML/CSS", "Python", "JavaScript", "TypeScript"],
  },
  focus: {
    title: "تمرکز فعلی و ذهنیت محصول",
    summary:
      "امروز روی ساخت محصولات دیجیتال خوش‌ساخت با ترکیب استک مدرن وب و مهندسی محصول به کمک هوش مصنوعی تمرکز دارم؛ جایی که سرعت اجرا فدای ظرافت طراحی نمی‌شود.",
    tokens: ["Next.js", "React", "Tailwind CSS", "AI-Assisted Engineering"],
  },
  highlights: [
    {
      label: "سن و انگیزه",
      value: "۱۷ سال",
      detail: "شروع زودهنگام با تمرکز بر یادگیری عمیق و پروژه‌محور",
      accent: "blue",
    },
    {
      label: "رویکرد طراحی",
      value: "جزئیات و سرعت",
      detail: "رابط‌های کاربری مینیمال، خوانا و استاندارد برای وب فارسی",
      accent: "violet",
    },
    {
      label: "جریان ساخت",
      value: "وب مدرن + AI",
      detail: "استفاده هدفمند از هوش مصنوعی برای نمونه‌سازی و مهندسی دقیق",
      accent: "blue",
    },
  ],
};
