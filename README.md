# Open Esquire

Marketing site for [Open Esquire](https://www.openesquire.com) — attorney-led counsel for founders and operators working at the intersection of law, technology, and markets.

Built with [Next.js](https://nextjs.org) (App Router, static export), [Tailwind CSS](https://tailwindcss.com), and [Framer Motion](https://www.framer.com/motion/). Deployed to GitHub Pages.

## Structure

```
src/
  app/            Pages: home, /bio, /blog — plus error and not-found pages
    sitemap.js    Generates sitemap.xml at build time
    robots.js     Generates robots.txt at build time
  components/     Header, footer, contact form, logo, shared UI
  lib/motion.js   Shared Framer Motion variants
public/           Static assets (only assets actually referenced by the site)
```

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run lint    # ESLint (next/core-web-vitals)
npm run build   # Static export to ./out
```

## Deployment

Every push to `main` triggers the [Deploy to GitHub Pages](.github/workflows/deploy.yml) workflow, which lints, builds the static export, and publishes it to GitHub Pages at [www.openesquire.com](https://www.openesquire.com) (domain configured via [CNAME](CNAME)).

There is no manual deploy step — merge to `main` and the workflow handles the rest.

## Contact form

The contact form posts to [FormSubmit](https://formsubmit.co) via its AJAX endpoint (no server required, works with the static export). It includes a honeypot field for basic spam protection.

## Notes

- `next.config.mjs` uses `output: "export"` — everything must be statically renderable; there is no server runtime in production.
- Keep `public/` lean: only commit assets the site actually references.
- Never commit secrets or tokens anywhere in this repo — it is public, and everything in `public/` is additionally served on the live site.
