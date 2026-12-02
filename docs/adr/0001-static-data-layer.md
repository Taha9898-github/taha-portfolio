# File-based TypeScript data layer for Projects and Upcoming Slots

We store the **Profile**, **Skills**, **Projects**, and **Upcoming Slots** in typed TypeScript data modules (`src/data/`) rather than a headless CMS or database. This gives zero-latency static generation, full type safety, and zero hosting cost while still allowing unlimited **Projects** and **Upcoming Slots** to be added by appending entries to an array.
