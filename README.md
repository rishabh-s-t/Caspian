# Caspian Print Solutions website

Static site for caspian.in: refurbished and brand-new copiers, buy or subscribe, inquiries via WhatsApp.

```
public/                 everything that gets published
  index.html            the site (no machine data inside it)
  data/catalogue.json   machines, prices and contact settings
  assets/               logo and, later, photos
  _headers              security and caching headers for Cloudflare
scripts/validate.mjs    catalogue checks (run before every deploy)
tests/smoke.spec.js     browser tests on desktop and phone sizes
.github/workflows/      test and deploy pipeline
```

## Run it on your computer

```bash
npm install
npm run dev            # http://localhost:4173
npm test               # catalogue checks + browser tests
```

## How deploys work

Every push to GitHub runs the checks. If they pass:

- a push to `main` updates the live site
- any other branch or pull request gets its own preview link, so you can review changes before they go live

If a check fails (for example a new machine marked "new" with a page count, or a struck-out price lower than the selling price), nothing is deployed.

Until the database and admin login are built, you can change machines and prices by editing `public/data/catalogue.json` on github.com (pencil icon → Commit). The site updates about a minute later.

## One-time setup

1. **GitHub:** create a private repository and push this folder to it.
2. **Cloudflare:** create a free account, then create the Pages project once:
   ```bash
   npx wrangler login
   npx wrangler pages project create caspian-print --production-branch=main
   ```
3. **API token:** in Cloudflare, go to My Profile → API Tokens → Create Token → Custom token, with the permission *Account → Cloudflare Pages → Edit*. Copy your Account ID from the Cloudflare dashboard.
4. **GitHub secrets:** in the repo, go to Settings → Secrets and variables → Actions, and add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
5. **Domain:** in the Pages project, open Custom domains and add `caspian.in`.

## Next phase

- `functions/api/*` (Cloudflare Pages Functions) with a D1 database for machines and inquiries
- `/admin` protected by Cloudflare Access (one-time code sent to the owner's email)
- photos stored in R2, uploaded from the admin on a phone
