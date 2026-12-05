# Caspian Print Solutions website

Static site for caspian.in: refurbished and brand-new copiers, buy or subscribe, inquiries via WhatsApp.

```
public/                 everything that gets published
  index.html            the site (no machine data inside it)
  data/catalogue.json   machines, prices and contact settings
  assets/               logo and, later, photos
  _headers              security and caching headers for Cloudflare
scripts/validate.mjs    catalogue checks
wrangler.jsonc          Cloudflare Workers config (serves public/)
tests/smoke.spec.js     browser tests on desktop and phone sizes
.github/workflows/      test and deploy pipeline
```

## Images and icons

Every image and icon has a fixed address. See **ASSETS.md**, or run `npm run assets` to see which are still missing.

## Run it on your computer

```bash
npm install
npm run dev            # http://localhost:4173
npm test               # catalogue checks + browser tests
```

## How deploys work

- **Cloudflare Workers Builds** is connected to this repo. Every push to `main` builds and updates the live site (`caspian.rishabhtomar2014.workers.dev`, later `caspian.in`). Other branches get a preview link.
- **GitHub Actions** (`.github/workflows/tests.yml`) runs the catalogue checks and browser tests on every push. A red ❌ on a commit means something is wrong.
- To stop a bad catalogue from going live, set the Worker's build command to `npm ci && npm run validate`: in Cloudflare, go to Workers & Pages → caspian → Settings → Build → Build command. The build then fails, and nothing deploys, if the data has mistakes.

Until the database and admin login are built, you can change machines and prices by editing `public/data/catalogue.json` on github.com (pencil icon → Commit). The site updates about a minute later.

## Custom domain

In Cloudflare, go to Workers & Pages → caspian → Settings → Domains & Routes → Add → Custom domain, and enter `caspian.in`. The domain must be added to this Cloudflare account first.

## Next phase

- `functions/api/*` (Cloudflare Pages Functions) with a D1 database for machines and inquiries
- `/admin` protected by Cloudflare Access (one-time code sent to the owner's email)
- photos stored in R2, uploaded from the admin on a phone
