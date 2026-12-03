# Local JSON store and password-protected `/admin` panel

We moved from read-only static TypeScript arrays (previously ADR-0001, now superseded) to a local JSON store (`data/portfolio.json`) seeded from the typed defaults and managed through a password-protected `/admin` dashboard.

## Considered Options

- **Static TypeScript files only (dropped)**: Zero runtime complexity, but required code edits and redeploys for every new **Project**, **Skill**, or **Upcoming Slot**, and could not store incoming **Inquiries**.
- **Cloud database (Supabase / Postgres)**: Needed for serverless hosts like Vercel, but adds external setup and credentials before local/VPS use.

## Consequences

- Edits made in `/admin` persist immediately on local/Node deployments via `revalidatePath` and dynamic rendering, while `data/portfolio.json` stays gitignored and seeds automatically from `src/data/` defaults on first run.
- Hosting on a read-only serverless platform (such as Vercel) later will require swapping `src/lib/portfolio-store.ts` to a hosted database adapter.
