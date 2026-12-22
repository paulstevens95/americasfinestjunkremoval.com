# America's Finest Junk Removal

[View the live site](https://americasfinestjunkremoval.com/)

Built with React, TypeScript, and Vite. Every page is pre-rendered to its own HTML file at build time, so search engines and AI tools can read it without running JavaScript.

## Run it

```bash
npm install
npm run dev
```

`npm run build` type-checks, builds, and pre-renders into `dist/`. `npm run preview` serves that build.

Pushing to `master` deploys through GitHub Actions. In the repo settings, Pages must use **GitHub Actions** as its source.

## Where to change things

| Change | File |
|---|---|
| Prices, everywhere they appear | `src/data/prices.ts` |
| Phone, hours, service area, review ratings and links, payment, Analytics ID | `src/data/business.ts` |
| Menu and footer links | `src/data/nav.ts` |
| Words on a page | `src/pages/` and `src/pages/services/` |
| Colors and layout | `src/styles/site.css` |
| Redirects from old addresses | `src/data/redirects.ts` |

To add a page, create it in `src/pages/`, then list it in `src/routes.ts` and `src/data/nav.ts`.

Original logos and photos are in `_originals/`, which isn't published.
