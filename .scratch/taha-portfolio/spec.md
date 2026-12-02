# Taha Nikoee Personal Portfolio Specification

Status: ready-for-agent

## Problem Statement

Taha Nikoee, a 17-year-old web designer and digital product developer entering the job market, needs a high-craft personal portfolio website that immediately impresses employers and clients. Because he does not yet have external client work to display, the portfolio must itself serve as a **Flagship Case Study** demonstrating real engineering and design quality, while making it effortless to add unlimited future **Projects** and **Upcoming Slots** without redesigning the site.

## Solution

A creative, high-contrast Persian (RTL) Next.js portfolio blending an **Editorial Dark Studio** aesthetic (`#07070A` background, Electric Blue and Deep Violet accents) with a lightweight interactive 3D Hero scene, smooth Framer Motion transitions, and Mohammad Darvishi's **Arad** and **Rooyin** typography. The site presents a cohesive single-page narrative (**Profile** / About Me, **Skills**, **Projects** & **Upcoming Slots**, **Contact Channels** & **Inquiry** form) alongside dedicated detail pages for each **Project** (`/projects/[slug]`).

## User Stories

1. As a recruiter or client, I want to land on a visually striking, 3D-enhanced Hero section in Persian RTL, so that I immediately perceive Taha's design sensibility and engineering craft.
2. As a visitor on a mobile device or with `prefers-reduced-motion` enabled, I want the 3D Hero and animations to degrade gracefully or simplify, so that the page remains fast, smooth, and readable.
3. As a visitor, I want to read Persian content styled with Mohammad Darvishi's **Arad** font and creative **Rooyin** pixel accents alongside cleanly formatted English technical terms, so that typography feels cohesive and authentic.
4. As a recruiter, I want to read Taha's **Profile** (About Me) section covering his 17-year-old starting point, learning journey, and focus on web design and AI-assisted product building, so that I understand his mindset and potential.
5. As a technical reviewer, I want to view Taha's **Skills** grouped by domain (Frontend, Languages, Tooling & Workflow) with practical context rather than arbitrary percentage bars, so that I can accurately assess his capabilities.
6. As a recruiter, I want to see the portfolio itself presented as a **Flagship Case Study** in the **Projects** section with its summary, tech stack, and source link, so that I can evaluate a real, shipped Next.js application.
7. As a visitor, I want to click into a **Project**'s dedicated detail page (`/projects/[slug]`) to read the architecture, design choices, and challenges, so that I can inspect Taha's engineering depth.
8. As a visitor, I want to see clearly styled **Upcoming Slots** in the **Projects** section, so that I know new work is actively in progress without encountering broken or empty placeholders.
9. As the **Profile** owner, I want to add unlimited new **Projects** or **Upcoming Slots** by appending structured entries to the data module, so that the portfolio grows with my career without layout or component changes.
10. As a recruiter or client, I want to access all **Contact Channels** (email, GitHub, LinkedIn, Telegram) and copy Taha's email in one click, so that reaching out is frictionless.
11. As a visitor, I want to submit an **Inquiry** through an interactive contact form with instant validation and clear delivery feedback (including a direct email fallback when no mail API key is configured), so that my message is never silently lost.
12. As a visitor on mobile, tablet, or desktop, I want responsive navigation, spacing, and typography across every section, so that the experience feels premium on any screen size.

## Implementation Decisions

- **Framework & Rendering**: Built with Next.js App Router, TypeScript, and Tailwind CSS, using static generation for the home page and dynamic **Project** detail routes (`/projects/[slug]`).
- **Domain Data Layer (ADR-0001)**: A typed data module holds the **Profile**, **Skill** groups, **Projects**, **Upcoming Slots**, and **Contact Channels**. Adding any number of **Projects** or **Upcoming Slots** requires only appending entries to the array.
- **Typography**: Self-host Mohammad Darvishi's **Arad** (primary UI/body) and **Rooyin** (display/pixel accent) via `next/font/local` with `dir="rtl"` and `lang="fa"` at the document root, plus clean `dir="ltr"` isolation for English code/brand tokens.
- **3D Hero & Motion (ADR-0002)**: Isolate the interactive 3D scene (React Three Fiber / Three.js) inside a dynamically loaded Hero canvas component with pointer-reactive motion, paired with Framer Motion scroll/hover reveals and spotlight cards across the rest of the page. Automatically simplify or disable heavy 3D/motion on low-power mobile viewports and when `prefers-reduced-motion` is active.
- **Visual System**: Dark Obsidian surface (`#07070A`), layered glass/elevated surfaces, Electric Blue + Deep Violet accent gradients, and responsive Bento/editorial grid layouts.
- **Project Detail Pages**: Each **Project** exposes a `slug`, summary, narrative sections (problem, architecture/solution, highlights), tech stack, and external links (live/GitHub). **Upcoming Slots** render as non-navigable or preview cards distinct from published **Projects**.
- **Contact & Inquiry Seam**: A Next.js Server Action validates **Inquiry** inputs (name, email, message), sends via Resend when configured, and returns a structured status so the UI displays confirmation or a graceful `mailto:` + copy-email fallback when unconfigured.

## Testing Decisions

- **Highest Seams**:
  1. **Data & UI Rendering Seam (Vitest + React Testing Library)**: Test that the home page and **Project** detail route render real **Profile**, **Skill**, **Project** (including the **Flagship Case Study**), **Upcoming Slot**, and **Contact Channel** data, handle unlimited project entries, and return not-found for unknown project slugs.
  2. **Inquiry Server Action Seam**: Test the contact Server Action directly with valid/invalid inputs and both configured (mocked Resend) and unconfigured (fallback) states, verifying external behavior and return contracts.
  3. **Production Build & Smoke Check**: Run `next build` and typecheck to verify zero TypeScript, font, or SSR/RSC bundling errors (including dynamic 3D canvas import).
- *Note*: No prior test suite exists in this greenfield repository; these seams establish the initial test harness.

## Out of Scope

- Headless CMS, database, or admin dashboard for editing content (per ADR-0001).
- Multi-language (English/Persian) route switching at launch (RTL Persian-first with English technical terms is in scope; i18n routing can be added later).
- Blog / articles section.
- Full-page WebGL or multi-scene 3D environments beyond the Hero focal point (per ADR-0002).

## Further Notes

- GitHub **Contact Channel** is initially set to `https://github.com/Taha9898-github/` and stored in the central **Profile** data module so it can be updated in one place if renamed.
- Mohammad Darvishi's **Arad** and **Rooyin** font files (`.woff2`) will be fetched from their open-source releases and placed in the local fonts directory during implementation.
