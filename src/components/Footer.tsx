const QUICK_LINKS = [
  { href: "#about", label: "درباره من" },
  { href: "#skills", label: "مهارت‌ها" },
  { href: "#projects", label: "پروژه‌ها" },
  { href: "#contact", label: "تماس" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#07070A] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1.5 text-center sm:items-start sm:text-right">
          <p className="font-display text-sm font-bold text-white">
            طاها نیکوئی
          </p>
          <p className="text-xs text-zinc-400">
            © {new Date().getFullYear()} تمامی حقوق محفوظ است —{" "}
            <span dir="ltr" className="ltr-token text-zinc-300">
              Taha Nikoee
            </span>
          </p>
        </div>

        <nav aria-label="دسترسی سریع" className="flex flex-wrap justify-center gap-5 sm:gap-6">
          {QUICK_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium text-zinc-400 transition-colors hover:text-[#60A5FA] sm:text-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
