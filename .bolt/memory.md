# Project memory

## Product intent & audience

- Corporate marketing website for **En Choate Technologies**, a software engineering consultancy based in Trinidad and Tobago.
- Target audience: organisations (retail, healthcare, education, construction, logistics, professional services, technology) seeking software services.
- Six pages: Home, Services, Solutions (industry-oriented), Portfolio (+ project detail routes), About Us, Contact.
- Positioning: premium, established engineering consultancy. Game development (Unreal Engine, C++) is a listed service but must not dominate the site's focus.
- Services offered (data-driven): Custom Software (desktop/cross-platform), Web Development, Business Automation, SaaS Solutions, Software Architecture & Consulting, Game Development.

## Brand personality & voice

- Professional, credible, understated — "Engineering Solutions With Purpose."
- Honest copy: capabilities framed as areas we can develop solutions for, never as past client work; no invented clients, awards, testimonials, stats, or team members.
- Contact CTA: "Tell Us What You're Looking to Build."
- Footer copyright: "© 2026 En Choate Technologies. All Rights Reserved." with clearly marked placeholder social links.

## Visual design & UX direction

- Palette: navy + copper accents; Plus Jakarta Sans typeface. Preserve established brand identity.
- Editorial, consultancy-grade aesthetic: no decorative glow circles, no rounded-corner/shadow cards — calm hairline grids instead. Section eyebrows carry a small copper rule; copper underline anchors hero.
- Type scale: tightened heading line-heights, body ~1.7 line-height; nav in small uppercase tracking with copper active rail in mobile menu. Headline sizes step smoothly across the four breakpoints.
- Responsive pass complete: full-screen mobile menu overlay with scroll-lock, tall touch targets; hero CTAs stack on phones, side-by-side from tablet up; grids collapse to single column on phones; footer wraps cleanly.
- Home hero: 7/5 split with custom SVG illustration (no stock/animation libraries).
- Services: numbered hairline rows; Portfolio: numbered full-width feature rows, artwork-on-top on mobile.
- Footer: 12-column grid, copper tagline, quiet inline social icons.
- Shared shell: sticky nav, reusable page hero and CTA blocks. No content removed in redesigns; placeholders stay labelled.

## Decisions, constraints & rationale

- Stack: React + TypeScript + Vite + Tailwind + lucide-react; `react-router-dom` added during build.
- Contact form posts to a Supabase table (`contact-submissions`); RLS tightened during audit to **insert-only for anon** (read/update/delete revoked).
- Supabase client is created **safely when env keys are absent** (added during audit) — app no longer crashes without config; form shows visible error state instead of breaking. Bundle ~33% smaller since Supabase only loads when used.
- Added `_redirects` file for Cloudflare Pages SPA deep-link support; wildcard route no longer renders a fake homepage (404 behaviour).
- Verified build output is `dist` (Cloudflare Pages compatible); production build and typecheck pass after audit.
- SEO: per-page titles/descriptions, Open Graph, sitemap, robots.txt, favicon, local business structured data.
- Contact details: phone +1 (868) 480-3113, email info.enchoatetechnologies@gmail.com, WhatsApp button, Trinidad and Tobago location.
- No team member list until verified info/photos are supplied.
- Long-running commands unreliable in-session; use background-run or extended timeouts. Large multi-file passes may need splitting; some edits required markup-restore fixes.

## Open questions & assumptions

- **Contact form is unverified end-to-end**: no Supabase keys in this environment, so no live submission was exercised. Do not claim the form works until a test message appears in the database. Phone/email/WhatsApp links are the reliable channels.
- Console errors and visual behaviour in a real browser not yet checked — manual walkthrough at all four widths recommended.
- Cloudflare Pages deployment itself (project setup, custom domain) not yet configured.
- Placeholder social links need real profiles.
- Portfolio entries (Asset Management SaaS, Custom Business Applications, Game Development Projects) use placeholders — real screenshots/tech lists pending verification; only include technologies where verified.
- Optional future: email notifications for new contact submissions.