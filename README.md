# Adeel Haider · Portfolio

Personal portfolio for **Adeel Haider, Frontend & React Native Developer**.
Built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4, Motion, Lenis and next-themes.

## Run it

```bash
npm install
cp .env.example .env.local   # optional, see "Environment variables"
npm run dev                  # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build (also validates all content JSON) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run format` | Prettier |

## Edit the content (no code needed)

All text on the site comes from the JSON files in **`src/content/`**:

| File | What it controls |
|---|---|
| `profile.json` | Name, titles (hero typewriter), bio, email, phone, GitHub/LinkedIn, photo, stats, fun facts, résumé files |
| `experience.json` | Jobs (timeline) and education |
| `skills.json` | Skill groups (bento cards), "also handy with" list, tech marquee rows |
| `projects.json` | Projects (cards, modal, `/projects/[slug]` pages) and the filter buttons |
| `site.json` | Every other piece of text: nav labels, section headings, button labels, form labels, error messages, toasts, footer, 404 page, SEO keywords, site URL |

The files are checked with Zod (`src/data/schema.ts`) when you run `npm run build`. A mistake such
as a missing field, a bad URL, an unknown icon or a duplicate project slug stops the build with a message
that names the file and the field, so a broken edit never reaches the live site.

Tips:

- **Hide something** by leaving it empty: `"github": ""`, `"phone": ""`, `"playStore": ""` and so on.
- **Project screenshots**: put an image in `public/projects/` and set `"cover": "/projects/pawsure.png"`.
  Without one, a gradient placeholder in the project's `accentColor` is shown inside a phone or browser mockup.
- **Profile photo**: put it at `public/profile.jpg` and set `"photo": "/profile.jpg"` in `profile.json`.
- **Skill icons**: the `icon` field uses a key from `src/lib/tech-icons.tsx` (for example `react`, `nextjs`,
  `stripe`). Add a new key there to use a new logo.
- **Project filters**: each filter in `projects.json` matches `all`, a `platform` (`web` / `mobile`) or a `tag`.
- **Résumés**: the PDFs live in `public/resume/`. Replace the files (same names) to update them.

## Environment variables

| Name | Purpose |
|---|---|
| `RESEND_API_KEY` | Enables the contact form ([resend.com](https://resend.com), free tier). Without it the form shows an "Email me directly" fallback. |
| `CONTACT_TO_EMAIL` | Where messages are delivered. Defaults to the email in `profile.json`. |
| `CONTACT_FROM_EMAIL` | Sender address on a domain verified in Resend, for example `Portfolio <hello@yourdomain.com>`. If empty, Resend's test sender is used, which only delivers to the Resend account owner. |
| `NEXT_PUBLIC_SITE_URL` | Your public URL, used for SEO, the sitemap and Open Graph. Defaults to `url` in `site.json`. |

The contact API (`POST /api/contact`) validates with the same Zod schema as the form, drops honeypot
submissions silently and allows 5 messages per IP per hour. The limiter is in-memory; swap
`src/lib/rate-limit.ts` for Upstash if you need it shared across serverless instances.

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel: **Add New → Project**, import the repo (framework is detected automatically).
3. Add the environment variables above under **Settings → Environment Variables**.
4. Deploy. Vercel Analytics turns on automatically on Vercel (enable it in the project's Analytics tab).
   Résumé downloads are tracked as `resume_download` events.

## Features

- Light / dark / system theme with a circular View-Transition reveal (cross-fade fallback), no flash on load
- Project filter, debounced search and sort, synced to the URL (`/?filter=mobile&q=stripe&sort=az`)
- Project modal through an intercepting route; `/projects/[slug]` also works as a standalone page
- Command palette (⌘K / Ctrl+K): sections, projects, theme, résumés, copy email, Surprise me, reduce motion, sound, retro mode
- Contact form with inline errors, honeypot, rate limit, toasts, confetti and a paper-plane send animation
- Copy-email button, live Pakistan clock, "Show phone" reveal
- SEO: metadata, generated Open Graph image, `sitemap.xml`, `robots.txt`, JSON-LD `Person`
- Accessibility: skip link, landmarks, one `h1` per page, focus-trapped dialogs that restore focus, visible focus rings
- `prefers-reduced-motion` respected (removes Lenis, parallax, tilt, cursor, marquee and confetti), with an override in the command palette

### Easter eggs

- 🐶 The Pawsure pup peeks up under Projects. Its eyes follow your cursor; click it.
- 🏏 Click the tiny bat in the footer and hit the ball for a SIX (score is saved).
- 🎮 Konami code `↑ ↑ ↓ ↓ ← → ← → B A` toggles Retro mode (Esc exits).
- 🎉 Click the "AH" logo 5 times quickly.
- ☕ Hover the chai cup in the footer. 🚀 The rocket takes you back to the top.
- 🏏 The 404 page is a mini cricket game.
- 🧑‍💻 Open DevTools.

## Open items for the owner

These are placeholders or assumptions. Edit them in `src/content/`:

| Item | Where | Current value |
|---|---|---|
| GitHub URL **[TODO]** | `profile.json` → `github` | empty (hidden) |
| LinkedIn URL **[TODO]** | `profile.json` → `linkedin` | empty (hidden) |
| Profile photo **[TODO]** | `profile.json` → `photo` | initials avatar |
| Project screenshots **[TODO]** | `projects.json` → `cover` | generated placeholders |
| Pawsure AI Google Play link **[TODO]** | `projects.json` → `playStore` | empty (hidden) |
| Resume Finder link **[TODO]** | `projects.json` → `live` | empty (hidden) |
| Ethos (Mobile) store links **[TODO]** | `projects.json` → `links` | none |
| Resend sender domain **[TODO]** | `CONTACT_FROM_EMAIL` env var | Resend test sender |
| City **[GUESS]** | `profile.json` → `location` | "Lahore, Pakistan" |
| Job titles **[GUESS]** | `experience.json` → `title` | "React Native / Frontend Developer", "Frontend Developer" |
| Experience tech chips **[GUESS]** | `experience.json` → `tech` | derived from the bullet points |
| Project roles **[GUESS]** | `projects.json` → `role` | e.g. "Frontend developer" |
| Phone shown publicly? **[GUESS]** | `profile.json` → `phone` | behind a "Show phone" button; set `""` to remove |
| Availability badge **[GUESS]** | `profile.json` → `availability` | "Open to opportunities" |
| Backend wording **[GUESS]** | `projects.json` → Pawsure AI / CalBar Bible `role`, `highlights`, `stack` | generic "manage the backend" lines; add specifics (and CalBar's backend language) if you like |
| Skill levels **[GUESS]** | `skills.json` → `level` on Node.js / Python | Node.js "intermediate", Python "beginner"; remove `level` to hide the tag |
| Footer line **[GUESS]** | `site.json` → `footer.line` | "…with Next.js and lots of chai" |
| Domain **[GUESS]** | `site.json` → `url` / `NEXT_PUBLIC_SITE_URL` | `https://adeelhaider.dev` |
