import type { Metadata } from "next";
import localFont from "next/font/local";
import { AmbientEffects } from "@/components/motion/AmbientEffects";
import "./globals.css";

const arad = localFont({
  src: "../../public/fonts/AradFDVF.woff2",
  variable: "--font-arad",
  weight: "100 900",
  display: "swap",
});

const rooyin = localFont({
  src: [
    {
      path: "../../public/fonts/Rooyin-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Rooyin-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-rooyin",
  display: "swap",
});

const SITE_TITLE = "طاها نیکوئی | طراح وب و توسعه‌دهنده محصولات دیجیتال";
const SITE_DESCRIPTION =
  "پورتفولیو رسمی طاها نیکوئی — طراح وب و توسعه‌دهنده ۱۷ ساله محصولات دیجیتال با تمرکز بر Next.js، رابط‌های مدرن و مهندسی محصول.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://taha-nikoee.vercel.app"
  ),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "طاها نیکوئی",
    "Taha Nikoee",
    "طراح وب",
    "توسعه‌دهنده فرانت‌اند",
    "Next.js",
    "TypeScript",
    "پورتفولیو",
  ],
  authors: [{ name: "طاها نیکوئی", url: "https://github.com/Taha9898-github/" }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "طاها نیکوئی",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${arad.variable} ${rooyin.variable} dark`}
    >
      <body className="min-h-screen bg-[#07070A] text-[#F4F4F8] font-sans antialiased selection:bg-[#3B82F6]/30 selection:text-white">
        <AmbientEffects />
        {children}
      </body>
    </html>
  );
}
