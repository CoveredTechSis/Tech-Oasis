# Tech Oasis

A workspace-accessories storefront and consultation platform rebuilt from the original Next.js project. Products span ergonomic seating, mechanical keyboards, mouse devices, lighting, creator equipment, gaming and desk accessories.

## Run locally

```sh
npm ci
npm run dev
```

Visit http://localhost:3000. The storefront defaults to a clearly labelled demo mode: product images are illustrative, pricing and delivery fees are sample values, simulated checkout does not charge money, and demo consultation requests are not transmitted.

## Features and architecture

- Next.js App Router, TypeScript, React and CSS design tokens.
- Shared typed catalogue, category filters, search, sorting and dynamic detail routes.
- React Context cart with localStorage persistence, quantity controls and calculated totals.
- Validated guest checkout, server-calculated prices and shipping.
- Paystack hosted checkout, server-side transaction verification and signed webhook.
- Consultation forms with server validation and Supabase persistence.
- Responsive layouts; accessible labels, keyboard focus, reduced motion support.

## Enable payment and real consultation requests

1. Create a Supabase project and run `supabase/schema.sql` in its SQL editor.
2. Copy `.env.example` to `.env.local` (never commit credentials). Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY. Only use server-only keys.
3. Set PAYSTACK_SECRET_KEY to a Paystack **test** secret. Set APP_URL to your trusted public deployment URL (local test callback is possible, webhook requires public HTTPS).
4. Configure the Paystack webhook URL: `https://your-domain/api/paystack/webhook`.
5. Test an actual Paystack test payment, verify that the order transitions from pending to paid in Supabase, and confirm a consultation row is saved. The server checks payment amount, currency and reference. Never fulfill an unverified order.
6. Before live launch, replace sample products, specifications, images, delivery rules and prices with actual inventory; add privacy/returns/shipping policies, rate limiting/abuse protection, inventory controls and customer order notifications. Set STORE_DEMO_MODE=false. Only switch to a live secret after end-to-end acceptance testing.

Orders and requests can be viewed in the Supabase dashboard; a custom admin interface is not included. Keys are never sent to the browser.

## Verification

```sh
npm run lint
npx tsc --noEmit
npm run build
```

## Visual direction

Quality: a considered, useful workspace retailer with editorial photography, clear commerce controls and a tidy design process. Jost gives the headings a geometric product-design character; IBM Plex Sans gives forms and prices a practical, readable rhythm. The cool palette uses neutral white/gray, ink and a restrained forest accent. Product photography is AI-generated illustrative imagery, not verified supplier photos. Original project lifestyle photography is retained; verify its usage rights before public commercial use.

## Publish to existing GitHub repository

The uploaded ZIP is a source snapshot, not a clone with repository history. Do not push it as an unrelated Git root. Clone the real repository on your machine, create a feature branch, copy the rebuilt project files into that clone (excluding node_modules, .next and .git), review the diff, commit and push the new branch. Merge via pull request only after review. Vercel can redeploy the updated production branch.

### Browser smoke test (demo mode)

```sh
npx playwright install chromium
# In one terminal: npm run dev
# In another terminal:
npm run test:e2e
```

The smoke test covers desktop/mobile overflow, category filtering, search, product details, cart quantity and reload persistence, demo checkout, demo consultation, invalid cart rejection, and a disabled webhook without credentials. Use a fresh demo environment with no database/payment keys. Actual Paystack transactions and database writes require testing with your own credentials.
