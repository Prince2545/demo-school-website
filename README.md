<div align="center">

# Meridian Academy — School website demo

**A client-ready marketing site template for independent and private schools** — modern UX, accessible patterns, and a clear content model you can rebrand or extend.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

[Features](#features) · [Tech stack](#tech-stack) · [Quick start](#quick-start) · [Deploy](#deploy)

</div>

---

## Why this repo exists

Use it to **show schools and trusts** what a polished admissions-focused site can look like, or as a **starter** you fork, rename, and ship. Content is **demo-only** — swap branding, legal copy, images, and form backends before production.

## Features

| Area | What you get |
|------|----------------|
| **Pages** | Home, About, Academics, Admissions, Facilities, Achievements, Events & News (+ static article pages), Gallery, Contact, 404 |
| **Content** | Typed modules in `src/content/` so editors can change copy without touching layout |
| **SEO** | Metadata templates, `sitemap.xml`, `robots.txt`, JSON-LD organization schema |
| **Accessibility** | Skip link, focus-visible rings, landmarks, mobile nav with keyboard focus handling |
| **Motion** | Scroll reveals, hero entrance, scroll-linked CSS where supported; respects **`prefers-reduced-motion`** |
| **Layout** | Mobile-first, sticky header, responsive navigation |
| **Images** | `next/image` + remote patterns (Unsplash in demo — replace with your CDN) |
| **Contact** | Server action + validation + redirect ( **no email/API** — wire your own ) |

## Tech stack

| Layer | Choice |
|-------|--------|
| Framework | [Next.js](https://nextjs.org/) 16 (App Router) |
| UI | [React](https://react.dev/) 19 |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS](https://tailwindcss.com/) v4 (`@theme` tokens in `src/app/globals.css`) |
| Icons | [Lucide React](https://lucide.dev/) |
| Utilities | [clsx](https://github.com/lukeed/clsx), [tailwind-merge](https://github.com/dcastil/tailwind-merge) |
| Quality | ESLint + `eslint-config-next` |

## Quick start

**Prerequisites:** [Node.js](https://nodejs.org/) 20+ (LTS recommended) and npm.

```bash
# Clone your fork or this repository
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
cd YOUR_REPO

npm install
npm run dev
```

Open **http://localhost:3000** in your browser.

### npm scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Local dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

### Environment variables (optional)

For correct absolute URLs in metadata and `sitemap.xml` when deployed, set:

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | Public site origin (e.g. `https://your-school.example`) — see `src/lib/site-url.ts` |

Create a `.env.local` at the repo root (GitHub will not commit this file if you add it to `.gitignore`; this template already ignores env files via Next defaults).

## Repository layout

```
src/app/              # Routes, root layout, global styles, contact server action
src/components/     # Layout, sections, UI primitives, motion helpers
src/content/        # School name, nav, and page-specific copy/data
src/lib/            # URL helpers, `cn()`, etc.
```

| What to change first | File |
|----------------------|------|
| School name, contact, nav | `src/content/site.ts` |
| Design tokens (colors, type, spacing) | `src/app/globals.css` |
| Allowed image domains | `next.config.ts` → `images.remotePatterns` |

## Deploy

Typical path: **push to GitHub**, then connect the repo to **[Vercel](https://vercel.com/new)** or any host that supports Next.js.

1. Push this repository to GitHub.  
2. Import the repo in Vercel (or another Next.js host).  
3. Set **`NEXT_PUBLIC_SITE_URL`** in the host’s environment to your production URL.  
4. Redeploy so sitemap and Open Graph URLs resolve correctly.

## Contributing

Issues and PRs are welcome if you use this as an open template — keep changes focused and consistent with the existing design system.

## License

Add a `LICENSE` file at the repository root so GitHub can display license terms ([choosealicense.com](https://choosealicense.com/) is a good starting point). Until then, treat usage as **demo / template** only and align terms with your organization or client.
