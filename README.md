# Open Esquire — firm website

Source for [www.openesquire.com](https://www.openesquire.com/), the website of Open Esquire
("Counsel for the on-chain economy"). Next.js static export, deployed to GitHub Pages from
`main` by `.github/workflows/deploy.yml`. The `CNAME` file pins the custom domain.

## Brand

The site is built on the firm's stationery kit (dark sheet on a black stage, gold hairlines,
`// ` mono labels). Tokens and component styles live in `src/app/globals.css`; the three
brand fonts (Chakra Petch, Space Grotesk, JetBrains Mono) load through `next/font/google`.
The seal is `public/seal.png`.

The firm name is written **Open Esquire** with no entity suffix, anywhere.

## Routes

- `/` — practice areas, how the firm works, counsel summary, contact form
- `/bio` — Robert D. Leonhard: role, practice, education and service, research, projects, firm history
- `/blog` — essays and the SSRN research papers
- 404 and error pages share the same stationery

Shared, verified facts (links, papers, practice copy) are in `src/lib/content.js`.
The contact form posts to FormSubmit from `src/components/ContactForm.js`.

## Develop

```bash
npm ci
npm run dev
npm run lint
npm run build   # static export to ./out
```
