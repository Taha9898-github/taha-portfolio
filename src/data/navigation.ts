export interface NavItem {
  readonly href: string;
  readonly label: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { href: "/#about", label: "درباره من" },
  { href: "/#skills", label: "مهارت‌ها" },
  { href: "/#projects", label: "پروژه‌ها" },
  { href: "/#contact", label: "تماس" },
];
