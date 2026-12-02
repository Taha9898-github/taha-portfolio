# 04: Projects Showcase, Unlimited Upcoming Slots & Case Study Detail Route

**What to build:** Implement the typed **Projects** and **Upcoming Slots** data layer supporting unlimited entries, render the **Projects** grid on the home page featuring this portfolio as the **Flagship Case Study** alongside two **Upcoming Slots** («به‌زودی»), and deliver dedicated detail pages (`/projects/[slug]`) with `notFound` handling for unknown slugs.

**Blocked by:** 01: Next.js App Shell, RTL Design System & Mohammad Darvishi Fonts

**Status:** ready-for-agent

- [ ] Data layer supports adding unlimited **Projects** and **Upcoming Slots** without layout or component changes
- [ ] Home page **Projects** section displays the **Flagship Case Study** (this portfolio) with summary, tech stack, and source link, plus two styled **Upcoming Slots**
- [ ] Clicking a published **Project** navigates to its dedicated detail page showing problem, architecture/solution, tech stack, and external links
- [ ] Unknown project slugs return a proper not-found response
- [ ] Automated tests verify project list rendering, unlimited slot scaling, detail route rendering, and unknown-slug handling
