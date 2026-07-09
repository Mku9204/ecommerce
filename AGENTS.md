# AGENTS.md

## Project Purpose

This is a portfolio-quality Next.js e-commerce product listing and detail app powered by DummyJSON. Keep the app fast, accessible, URL-driven, and easy to maintain.

## Development Rules

- Use Next.js App Router conventions and keep route pages server-rendered unless interactivity requires a client component.
- Keep URL query parameters as the source of truth for listing filters and pagination.
- Validate external API responses and URL query parameters with Zod before using them in UI code.
- Do not introduce `any`; prefer explicit interfaces, discriminated unions, or `unknown` plus validation.
- Use `next/image` for product imagery and preserve fixed aspect ratios to avoid layout shift.
- Avoid heavy UI libraries. Use Tailwind CSS, small local components, and Lucide icons.
- Keep accessibility visible: labels, semantic landmarks, focus states, `aria-live` for async feedback, and keyboard-safe dialogs.

## Important Paths

- `src/app/page.tsx` - product listing route and server-side filtering pipeline
- `src/app/product/[id]/page.tsx` - product detail route and metadata
- `src/components/products/` - product cards, filters, pagination, gallery, detail UI
- `src/lib/api/` - DummyJSON fetch layer
- `src/lib/schemas/` - Zod validation
- `src/lib/utils/filters.ts` - combined filtering helpers
- `src/lib/utils/pagination.ts` - pagination helpers
- `src/__tests__/` - Vitest and React Testing Library coverage

## Verification Checklist

Run these before handing off meaningful changes:

```bash
npm run format
npm run lint
npm run test
npm run build
```

Also smoke check:

- `/`
- `/?category=beauty&minPrice=1&maxPrice=100`
- `/product/1?from=%2F%3Fcategory%3Dbeauty%26page%3D2`
- an invalid product path such as `/product/not-a-number`

## UI Notes

- Pagination must always make the current page visually obvious and expose `aria-current="page"`.
- Product detail back navigation should preserve the original listing query through the `from` parameter.
- Empty and error states should be friendly, action-oriented, and avoid exposing implementation details to shoppers.
