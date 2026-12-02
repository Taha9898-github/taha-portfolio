import type { Metadata } from "next";
import localFont from "next/font/local";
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

export const metadata: Metadata = {
  title: "طاها نیکوئی | طراح وب و توسعه‌دهنده محصولات دیجیتال",
  description:
    "پورتفولیو رسمی طاها نیکوئی — طراح وب و توسعه‌دهنده ۱۷ ساله محصولات دیجیتال با تمرکز بر Next.js، رابط‌های مدرن و مهندسی محصول.",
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
        {children}
      </body>
    </html>
  );
}
