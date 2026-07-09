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
- Prefer small, focused components and shared utilities over duplicated logic.
- Preserve user context across navigation, especially the listing query when opening product detail pages.
- Keep loading, empty, and error states friendly and actionable rather than exposing implementation details.

## Important Paths

- `src/app/page.tsx` - product listing route and server-side filtering pipeline
- `src/app/product/[id]/page.tsx` - product detail route and metadata
- `src/components/products/` - product cards, filters, pagination, gallery, detail UI
- `src/components/common/` - reusable UI primitives and feedback states
- `src/lib/api/` - DummyJSON fetch layer
- `src/lib/schemas/` - Zod validation
- `src/lib/utils/filters.ts` - combined filtering helpers
- `src/lib/utils/pagination.ts` - pagination helpers
- `src/lib/utils/queryParams.ts` - query serialization and parsing helpers
- `src/hooks/` - client-side hooks for filters and debounced interactions
- `src/__tests__/` - Vitest and React Testing Library coverage

## Decision Rules

- Keep filter and pagination state in the URL when it affects shareability, refreshes, or browser history.
- Use server components by default and move interactivity to client components only when needed.
- Prefer small utility functions and pure logic for filtering and pagination so they are easy to test.
- When changing UI behavior, preserve existing accessibility patterns and keyboard interaction expectations.

## Testing Expectations

- Add or update unit tests for utility logic such as filtering, pagination, and query parsing.
- Add component tests for user-visible behavior such as pagination controls, empty states, and product cards.
- Prefer regression tests for bugs that affected user flow, especially pagination and navigation state.

## Definition of Done

Before considering work complete, verify:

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

## Common Pitfalls

- Do not break the `from` parameter flow when navigating from the listing page to a product detail page.
- Do not let pagination fall out of sync with the URL query state.
- Do not use layout-shifting images or skip accessible labeling for controls and feedback.
- Do not introduce unnecessary client-side state when URL search params already represent the source of truth.

## Commit and PR Guidance

- Keep commits focused and grouped by concern, such as UI, data handling, validation, or tests.
- Use clear conventional commit messages such as `feat:`, `fix:`, `refactor:`, or `chore:`.
- Keep pull requests scoped and explain user-visible behavior changes clearly.

## UI Notes

- Pagination must always make the current page visually obvious and expose `aria-current="page"`.
- Product detail back navigation should preserve the original listing query through the `from` parameter.
- Empty and error states should be friendly, action-oriented, and avoid exposing implementation details to shoppers.
