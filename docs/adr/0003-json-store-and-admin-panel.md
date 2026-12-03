# Cloud-backed JSON store (Netlify Blobs) and `/admin` panel

We moved from read-only static TypeScript arrays (previously ADR-0001, now superseded) to a JSON store (`src/lib/portfolio-store.ts`) backed by **Netlify Blobs** (`@netlify/blobs`, strong consistency) in Netlify production and local `data/portfolio.json` in local dev/tests, managed through a password-protected `/admin` dashboard.

## Considered Options

- **Static TypeScript files only (dropped)**: Zero runtime complexity, but required code edits and redeploys for every new **Project**, **Skill**, or **Upcoming Slot**, and could not store incoming **Inquiries**.
- **External Postgres / Supabase**: Relational power, but unnecessary for a single-owner portfolio JSON document and requires extra credentials and credit/compute management.

## Consequences

- Edits made in `/admin` and incoming **Inquiries** persist across requests and deployments on Netlify using built-in Netlify Blobs without external database setup, while local development continues to use gitignored `data/portfolio.json` seeded from `src/data/` defaults.
