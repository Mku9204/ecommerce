# Product Store

A production-focused Product Listing and Product Detail application built with Next.js App Router, strict TypeScript, Tailwind CSS, Zod validation, TanStack Query, and DummyJSON.

## Features

- Responsive Amazon-style product listing with sticky header and desktop filter sidebar
- Mobile filter drawer with keyboard support and focus trapping
- Category, brand multi-select, and debounced price range filters
- URL query parameters as the source of truth for filters and pagination
- Product detail pages with gallery, dynamic SEO metadata, and preserved back navigation
- Loading skeletons, empty states, retryable error states, and not-found handling
- Runtime API validation with Zod and strongly typed utilities
- Unit/component tests with Vitest and React Testing Library

## Screenshots

Add screenshots here after running the app locally or deploying it.

## Tech Stack

- Next.js 15 App Router
- React 19
- TypeScript with `strict: true`
- Tailwind CSS
- TanStack Query
- Zod
- Lucide React
- Vitest + React Testing Library
- ESLint + Prettier
- Husky + lint-staged

## Folder Structure

```text
src/
  app/
  components/
    common/
    layout/
    products/
  hooks/
  lib/
    api/
    schemas/
    utils/
  types/
  __tests__/
```

## Installation

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

```text
NEXT_PUBLIC_API_BASE_URL=https://dummyjson.com
```

## Scripts

- `npm run dev` starts the local Next.js server
- `npm run build` creates a production build
- `npm run start` serves the production build
- `npm run lint` runs ESLint
- `npm run format` checks Prettier formatting
- `npm run test` runs Vitest

## API Integration

The API layer lives in `src/lib/api`. It uses Next.js `fetch` with a 5-minute revalidation window for product data and validates every response with Zod before UI code receives it.

The listing page uses:

- `/products?limit=0` for all products
- `/products/category/{category}?limit=0` when a category is selected
- `/products/categories` for dynamic category options

The detail page uses `/products/{id}`.

## Filtering And URL State

Filters are read from `searchParams`, validated in `queryParams.schema.ts`, and preserved in the URL:

```text
/?category=beauty&brands=Essence,Apple&minPrice=10&maxPrice=100&page=2
```

The server page fetches the relevant product set, applies brand and price filters, then paginates the result. Client controls update the URL with `useRouter`, `usePathname`, and `useSearchParams`, which keeps refreshes and browser back/forward behavior predictable.

## Performance

- Server Components are used for route pages and non-interactive product rendering
- Client Components are limited to filters, pagination, provider setup, and the image gallery
- Product/category fetches are cached with `revalidate`
- Product images use `next/image`, responsive `sizes`, fixed aspect ratios, and priority only above the fold
- Filter utility work is pure, small, and memoized where client calculations benefit
- No heavy UI framework is included

## Accessibility

- Semantic landmarks such as `header`, `main`, `aside`, `section`, `article`, and `nav`
- Labels for filter inputs and accessible pagination buttons
- Visible focus states throughout the UI
- `aria-live` updates for filter results and validation messages
- Mobile filter drawer uses `role="dialog"`, `aria-modal`, Escape handling, and focus trapping
- Product images include meaningful alt text with graceful missing-image fallbacks

## Testing

```bash
npm run test
```

Tests cover price filtering, brand filtering, category filtering, combined filtering, pagination calculations, query parsing, product card rendering, empty states, and retryable error states.

## Assumptions

- DummyJSON product IDs are positive integers.
- The category endpoint can return either string slugs or objects; both shapes are normalized.
- Search is intentionally a disabled UI placeholder because full search was optional.
- Husky is configured, but hook installation depends on using the project inside a git repository.

## Future Improvements

- Add full product search with URL state
- Add sorting by price, rating, and title
- Add integration tests for browser back/forward flows
- Add deployment screenshots and Lighthouse budget tracking
