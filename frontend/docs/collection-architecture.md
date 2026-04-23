# Collection Pages Architecture

This document explains how collection pages (`Classic`, `Current Season`, `Clearance`) are built after refactoring to a dynamic routing model.

## Why this structure

Instead of creating one page file per collection, we use:

- one dynamic route page: `src/pages/Collection.js`
- one reusable UI page component: `src/components/CollectionPage.js`
- one config source of truth: `src/config/collections.js`

Benefits:

- fewer duplicate files
- easier to add a new collection
- consistent labels/slugs across navbar, home cards, admin form, and filtering

## Route map

- Primary route: `/collection/:slug`
- Backward-compatible redirects:
  - `/classic` -> `/collection/classic`
  - `/current-season` -> `/collection/current-season`
  - `/clearance` -> `/collection/clearance`

Defined in `src/App.js`.

## Source of truth

`src/config/collections.js` defines:

- `slug` (must match product `category` value)
- `title` (UI label)
- `description` (collection page intro)

Also exports `COLLECTION_OPTIONS`, used by:

- navbar links (`src/components/Navbar.js`)
- home collection blocks (`src/pages/Home.js`)
- admin category selector and filter (`src/pages/Admin.js`)

## Data flow

1. Admin creates/updates a product with `category`.
2. Product is saved by backend.
3. Collection page reads `:slug`, finds metadata from config, then fetches products.
4. `CollectionPage` filters products by `item.category === slug` (case-insensitive).

## Debug checklist

If a product does not appear on a collection page:

1. Check product has a valid `category`:
   - `classic`
   - `current-season`
   - `clearance`
2. Check URL slug matches config slug:
   - e.g. `/collection/current-season`
3. Check API response from `GET /api/jerseys` includes product and category.
4. Check browser console/network for failed requests.
5. If legacy products have no category, edit them in Admin and set one.

## Adding a new collection

1. Add entry in `src/config/collections.js`.
2. No route changes required (dynamic route already handles it).
3. New link and admin option appear automatically.
4. Add optional home badges in `collectionItemMap` in `src/pages/Home.js`.
