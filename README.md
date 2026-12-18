# Open Esquire — openesquire.com

The firm site for Open Esquire, "Counsel for the on-chain economy." Next.js static export, deployed to GitHub Pages from `main` (custom domain in `CNAME`).

## What is on it

- **Home** (`src/app/page.js`) — practice, record, engagement, counsel, insights, contact.
- **Stablecoin desk** (`src/app/genius-act/`) — live countdowns to the GENIUS Act dates, a rule tracker, an issue spotter, and a cited briefing.
- **Counsel** (`src/app/bio/`) and **Insights** (`src/app/blog/`).

## Keeping the law current

Everything the stablecoin desk says lives in `src/lib/genius.js`.

- When an agency finalizes or changes a rule, update `tracker`, and `proposed` or the spotter findings if Treasury's definitions change. Then set `checkedOn` to the date you checked.
- Statutory statements cite Pub. L. No. 119-27. Proposed-rule statements cite the Federal Register notice beside them. Add nothing without a source.
- The countdowns switch to "in effect since" wording by themselves once each date passes.

Firm copy lives in `src/lib/content.js`. Every entry traces to the owner's record; keep it that way. The name is "Open Esquire", with no entity suffix.

## How the page works

- `Guilloche.js` draws the engraved rosette and divider bands on a canvas. It holds a still frame under reduced motion.
- `Chain.js` hashes each `[data-block]` section with SHA-256 in the visitor's browser and chains it to the one before. Mark anything that changes after load (`Countdown`, form status, the spotter) with `data-nohash`, or its block will read as broken. Nothing is written to a blockchain.
- `Spotter.js` runs `spot()` from `src/lib/genius.js`. It flags provisions; it does not conclude that any applies.
- The contact form posts to FormSubmit.
- Fonts (Chakra Petch, Space Grotesk, JetBrains Mono, all under the SIL Open Font License) are served from `src/fonts`, so a build needs no network access.

## Develop

```bash
npm ci
npm run dev
```

```bash
npm run lint
```

```bash
npm run build
```

Lint runs as its own step (`next lint --no-cache`); the in-build ESLint pass is disabled because of an ESLint 9 cache bug with the Next flat config.

The previous stationery design is preserved at the `stationery-v1` tag.
