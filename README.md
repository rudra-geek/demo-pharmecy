# Medxpress Pharmacy — Next.js UI

A responsive pharmacy profile, drug-license, and medicine-stock website built with Next.js 15, React 19, and Lucide icons. This is **not an e-commerce app**: there is no cart, checkout, or order flow.

## Features

- **Responsive Design**: Tailored layouts for desktop and mobile viewports (including a responsive hero banner and 3-column horizontal promo strip on mobile).
- **Glassmorphic UI**: Borderless layered glass cards with soft ambient emerald lighting.
- **Active Navigation**: Route-aware navigation bar highlighting the current page.
- **Medicine Inventory Search & Filters**: Live search, category filtering, and stock-status filtering (`In Stock`, `Low Stock`, `Out of Stock`).

## Run locally

1. Install Node.js 20.9+.
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open http://localhost:3000.

## Available scripts

- `npm run dev` — Start the development server.
- `npm run build` — Build the production application.
- `npm start` — Start the production server.
- `npm run lint` — Run Next.js linting.

## Pages

- `/` — Hero banner, three promotional banners, drug retail license card, medicine inventory preview, About section, healthcare categories, dispensing process, and store contact info.
- `/license` — Drug retail license details and sample certificate download.
- `/stock` — Full medicine inventory with search, category, and status filters.
- `/medicines` — Medicine directory with filters.
- `/about` — Pharmacy store information.

## Included assets

All images are stored locally in `public/images/`: doctor hero banner (`hero-doctor.jpg`), three promotional banners (`nivea-banner.jpg`, `kapiva-banner.jpg`, `eucerin-banner.jpg`), and an illustrative license image (`license-sample.jpg`).

## Important demo-data note

The license number, issuing authority, validity dates, store contact details, and medicine rows are illustrative sample content. The certificate image is a cropped UI sample, not a real legal license. Replace these with the pharmacy's official records before publishing.
