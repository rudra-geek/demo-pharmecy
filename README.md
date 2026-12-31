# Medxpress Pharmacy — Next.js UI

A responsive pharmacy profile, drug-license and medicine-stock website. This is **not an e-commerce app**: there is no cart, checkout or order flow.

## Run locally

1. Install Node.js 20.9+.
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open http://localhost:3000.

## Pages
- `/` — Hero poster, three promotional banners, license card, stock overview and inventory preview.
- `/license` — License information page.
- `/stock` — Full inventory with search, category and status filters.
- `/medicines` — Medicine directory with filters.
- `/about` — Pharmacy information.

## Included assets
All images are local in `public/images/`: doctor hero poster, three supplied promotional banners, and an illustrative license image.

## Important demo-data note
The license number, issuing authority, validity, stock totals and medicine rows are illustrative sample content. The certificate image is a cropped UI sample, not a real legal license. Replace these with the pharmacy's official records before publishing. Stock summary totals are demo counters; edit them in `components/StockOverview.tsx` to match the real inventory.
