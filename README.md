# NovaCart

A lightweight, editorial-style multi-store storefront built with Next.js App Router, TypeScript, Tailwind CSS and GSAP.

## Run locally

```bash
npm install
cp .env.example .env
# Set DATABASE_URL to your PostgreSQL database
npm run db:generate
npm run db:migrate
npm run dev
```

Open http://localhost:3000.

## Database

NovaCart uses PostgreSQL with Prisma ORM. The initial schema includes:

- Users and hashed refresh-token records
- Multi-store ownership and store team memberships
- Store-scoped categories and products
- Product images and inventory quantities
- Per-store carts and cart items
- Saved customer addresses
- Orders with immutable item and shipping snapshots
- Payment records and payment status tracking

Each store owns its catalog, categories, carts and orders. Store slugs are globally unique, while product slugs and SKUs are unique within a store.

### SQL migration

The initial PostgreSQL DDL is committed at `prisma/migrations/20261227150000_init/migration.sql`. Prisma tracks applied migrations in `_prisma_migrations`; use the migration commands below rather than manually re-running the SQL against an already-migrated database.

### Database commands

- `npm run db:generate`: generate Prisma Client
- `npm run db:migrate`: create and apply a development migration
- `npm run db:deploy`: apply committed migrations in production
- `npm run db:studio`: open Prisma Studio

### Health check

After configuring PostgreSQL and starting the app, visit `/api/health` to check the database connection.

## Included storefront

- Responsive Dark Editorial storefront
- Dark and light themes, with the selected theme saved locally
- English, Persian and Pashto translations powered by i18next and react-i18next
- Automatic LTR for English and RTL for Persian and Pashto
- Localized navigation, product names, categories, labels and cart feedback
- Product category filtering, search, wishlist and demo cart interactions
- GSAP entrance and scroll-reveal animations

## Project status

The storefront is currently a UI prototype with local demo product data. The PostgreSQL data model and Prisma connection layer are now included, but a live database URL must be configured and the first migration must be run before persistent data is available. Authentication endpoints, authorization policies, merchant workflows, checkout and payment integrations are still pending.

## Scripts

- `npm run dev`: start the development server
- `npm run build`: create a production build
- `npm run lint`: run ESLint
- `npm run typecheck`: run TypeScript checks
