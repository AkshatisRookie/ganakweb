# Ganak – AI Calculator · landing site

Next.js 16 (App Router) + Tailwind CSS v4. A pre-built static page plus one serverless route for the waitlist.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
```
Without env vars, waitlist sign-ups are printed in the terminal (not saved).

## Edit content
| What | Where |
|---|---|
| Prices, demo video URL, Wokwi simulator URL, contact email, launch year | `src/lib/site.ts` |
| Section copy | `src/components/<Section>.tsx` |
| Colours / font tokens | `src/app/globals.css` (`@theme`) |
| Placeholder product renders | `src/components/Device.tsx` (swap for real photos later) |
| Feature visuals (device screens, page scan, graph) | `src/components/visuals/` |

Empty URLs in `site.ts` show a "coming soon" state instead of a broken link.

## Waitlist → Google Sheet
See **[docs/WAITLIST_SETUP.md](docs/WAITLIST_SETUP.md)**. Two env vars are needed: `GOOGLE_SCRIPT_URL` and `WAITLIST_SECRET`.
Never commit real values. `.env*` files are git-ignored, except `.env.example`.

## Deploy on Vercel
1. Push this folder to a GitHub repo.
2. vercel.com → **Add New → Project** → import the repo. The framework is auto-detected, so no build settings are needed.
3. Add the two env vars (Settings → Environment Variables), then redeploy.
4. Update `site.url` in `src/lib/site.ts` to your final domain. It's used for share links and preview cards.

## Page order
Header → Hero → Features I–IV → Feature list → How it works → Pricing → Waitlist CTA →
Simulator link → FAQ → Footer.
