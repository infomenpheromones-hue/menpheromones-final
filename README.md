# Menpheromones — storefront + admin panel

- **Storefront** (`/`, `/checkout`, `/checkout/confirmation`): a 1:1 copy of the original Menpheromones site.
  The original compiled page code lives in `src/clone/chunks/` and runs through a tiny module loader
  (`src/clone/runtime.js`), so layout, classes and animations match exactly. Checkout offers
  **Cash on Delivery** and **Pay Online (Cashfree)**; orders are saved for real.
- **Admin panel** (`/admin`): orders (view, filter, search, update status, re-check payment, delete) and
  settings (Cashfree keys, currency/prices/shipping/tax, admin login).
- **API** (`api/*.js`): Vercel serverless functions. Data is stored in **Upstash Redis**.

## Hosting on Vercel

Pushing to `main` deploys automatically. One-time setup:

1. Vercel dashboard → this project → **Storage** → **Create Database** → **Upstash for Redis** (free plan)
   → **Connect** to this project (all environments). Vercel adds `KV_REST_API_URL` / `KV_REST_API_TOKEN`.
2. **Redeploy** (Deployments → ⋯ → Redeploy) so the functions pick up the new variables.
3. Open `/admin`, log in, then Settings → paste Cashfree App ID + Secret Key → choose Sandbox/Production →
   tick "Enable online payment" → Save → "Test connection". "Pay Online" now appears at checkout.

Optional env var: `ADMIN_SESSION_SECRET` (any long random string) to sign admin sessions.
Cashfree charges in **INR** — set the currency symbol to ₹ and enter INR prices in Settings.

## Local development

```bash
npm run api   # API on :8787 (in-memory data unless KV_REST_API_URL/TOKEN are set)
npm run dev   # Vite on :5173, proxies /api to the API
```
