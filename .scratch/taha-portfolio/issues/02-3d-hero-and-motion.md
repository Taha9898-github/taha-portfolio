# 02: Interactive 3D Hero Scene & Motion System

**What to build:** Deliver a lightweight, pointer-reactive 3D focal scene in the Hero section using React Three Fiber (loaded dynamically to preserve SSR and fast initial paint) paired with Framer Motion reveal/spotlight primitives, automatically simplifying or disabling 3D/motion on low-power mobile viewports and `prefers-reduced-motion`.

**Blocked by:** 01: Next.js App Shell, RTL Design System & Mohammad Darvishi Fonts

**Status:** ready-for-agent

- [ ] Hero renders a pointer-reactive 3D focal scene on capable viewports without blocking SSR or initial page load
- [ ] Motion and 3D gracefully simplify or fall back when `prefers-reduced-motion` is enabled or on constrained mobile viewports
- [ ] Reusable Framer Motion reveal and Spotlight card primitives work smoothly across sections
- [ ] Automated tests verify reduced-motion/fallback behavior and `next build` succeeds
