# 05: Contact Channels, Copy Email & Inquiry Server Action

**What to build:** Render Taha's verified **Contact Channels** (email, GitHub, LinkedIn, Telegram) with one-click copy-to-clipboard for the email address, and implement an interactive **Inquiry** form backed by a Next.js Server Action with input validation, Resend email delivery when configured, and a clean `mailto:` fallback when unconfigured.

**Blocked by:** 01: Next.js App Shell, RTL Design System & Mohammad Darvishi Fonts

**Status:** ready-for-agent

- [ ] All four **Contact Channels** (`nikoeetaha@gmail.com`, GitHub, LinkedIn, Telegram `@Pv_Ted1`) render with correct external links and one-click email copy feedback
- [ ] **Inquiry** form validates name, email, and message with clear Persian error messages
- [ ] Server Action delivers messages via Resend when configured and returns a structured fallback state (`mailto:` + copy option) when no API key is set
- [ ] Automated tests cover Server Action validation, configured delivery (mocked), and unconfigured fallback behavior
