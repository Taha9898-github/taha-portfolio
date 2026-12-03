# پورتفولیو شخصی طاها نیکوئی | Taha Nikoee Portfolio

وب‌سایت پورتفولیوی شخصی **طاها نیکوئی**؛ طراحی‌شده با رویکرد **Editorial Dark Studio**، صحنه سه‌بعدی تعاملی در بخش Hero، تایپوگرافی بومی فارسی و پنل مدیریت اختصاصی.

## ویژگی‌های کلیدی

- **طراحی و تایپوگرافی بومی (RTL):** چیدمان راست‌به‌چپ فارسی همراه با فونت‌های **آراد (Arad)** و **رویین (Rooyin)** اثر محمد درویشی از طریق `next/font/local` و ایزوله‌سازی تمیز اصطلاحات فنی انگلیسی.
- **صحنه ۳D تعاملی و انیمیشن‌ها:**
  - بوم سبک **React Three Fiber (Three.js)** با هسته متالیک-رنگین‌کمانی، حلقه‌های مداری و ذرات نوری معلق، با Fallback خودکار برای موبایل و `prefers-reduced-motion`.
  - انیمیشن‌های **Framer Motion** شامل نوار پیشرفت اسکرول، هاله دنبال‌کننده موس و کارت‌های `SpotlightCard`.
- **صفحه مطالعه موردی (`/projects/[slug]`):** معرفی عمیق پروژه‌ها شامل مسئله، معماری و نکات کلیدی پیاده‌سازی، به همراه اسلات‌های «به‌زودی» برای پروژه‌های در حال ساخت.
- **فرم تماس و راه‌های ارتباطی:** اعتبارسنجی آنی پیام‌ها با `zod`، کپی تک‌کلیک ایمیل، پشتیبانی از **Resend** و ذخیره پیام‌ها برای نمایش در پنل مدیریت (به همراه Fallback خودکار `mailto:`).
- **پنل مدیریت (`/admin`):** مدیریت پروژه‌ها و اسلات‌های «به‌زودی» (با امکان تبدیل اسلات به پروژه منتشرشده)، مهارت‌ها، اطلاعات پروفایل/لینک‌های تماس و مشاهده پیام‌های دریافتی با احراز هویت امن مبتنی بر کوکی امضاشده (`HMAC-SHA256`).

## پشته فنی (Tech Stack)

- **Framework:** Next.js 15 (App Router) & React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **3D & Motion:** Three.js, `@react-three/fiber`, `@react-three/drei`, Framer Motion
- **Validation & Email:** Zod, Resend
- **Testing:** Vitest, React Testing Library, jsdom

## راه‌اندازی محلی

۱. نصب وابستگی‌ها:

```bash
npm install
```

*(در PowerShell ویندوز در صورت محدودیت ExecutionPolicy از `npm.cmd install` استفاده کنید.)*

۲. ساخت فایل محیطی:

فایل `.env.example` را به `.env.local` کپی کرده و مقادیر دلخواه را تنظیم کنید:

```env
ADMIN_USERNAME=Taha
ADMIN_PASSWORD=your-strong-password
ADMIN_SESSION_SECRET=your-random-secret
# RESEND_API_KEY=re_xxxxxxxxx
```

۳. اجرای سرور توسعه:

```bash
npm run dev
```

سپس آدرس `http://localhost:3000` (و برای پنل مدیریت `http://localhost:3000/admin`) را باز کنید.

## دستورات تست و بیلد

```bash
npm test        # اجرای تست‌های Vitest
npm run typecheck
npm run build   # ساخت نسخه تولیدی
```
