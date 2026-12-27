# NovaCart

A lightweight, editorial-style storefront built with Next.js App Router, TypeScript, Tailwind CSS and GSAP.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Included

- Responsive Dark Editorial storefront
- Dark and light themes, with the selected theme saved locally
- English, Persian and Pashto translations powered by i18next and react-i18next
- Automatic LTR for English and RTL for Persian and Pashto
- Vazirmatn typography for Persian and Noto Sans Arabic typography for Pashto
- Localized navigation, product names, categories, labels and cart feedback
- Product category filtering, search, wishlist and demo cart interactions
- GSAP entrance and scroll-reveal animations

## Project status

This is currently a storefront UI prototype. Product data is local demo data. Authentication, database persistence, checkout, payment processing and merchant dashboard workflows are not connected yet.

## Scripts

- `npm run dev`: start the development server
- `npm run build`: create a production build
- `npm run lint`: run ESLint
- `npm run typecheck`: run TypeScript checks
