# Frontend Engineering Assessment — Product Listing & Detail Page

## Project Overview

Build a simple Amazon-style e-commerce product listing application using the DummyJSON Products API.

The application must demonstrate:

- API integration
- Reusable UI components
- State management
- Combined filtering logic
- Client-side routing
- Clean, maintainable frontend architecture

## API Reference

Base URL: `https://dummyjson.com`

Required endpoints:

| Purpose                    | Endpoint                            |
| -------------------------- | ----------------------------------- |
| Fetch products             | `GET /products`                     |
| Fetch categories           | `GET /products/categories`          |
| Fetch products by category | `GET /products/category/{category}` |
| Fetch one product          | `GET /products/{id}`                |

Useful full URLs:

```text
https://dummyjson.com/products
https://dummyjson.com/products/categories
https://dummyjson.com/products/category/{category}
https://dummyjson.com/products/{id}
```

## Required Screens

1. Product Listing Page
2. Product Detail Page

---

# 1. Product Listing Page

## Layout

Use a two-column layout:

- **Left column:** Filters sidebar
- **Right column:** Product grid with product cards
- **Bottom area:** Pagination controls

On smaller screens, the layout should be responsive. The filter sidebar may move above the product grid or become collapsible.

## Product Card Requirements

Each product card must display:

- Product image
- Product title
- Product price
- Product rating

### Card Interaction

- Clicking a product card must navigate to the product detail route.
- Route format: `/product/:id`

## Listing Page States

The listing page must handle:

- Initial loading state
- Filter update loading state
- Empty state when no products match filters
- Error state when API requests fail
- Successful product grid state

---

# 2. Filters

All filters are mandatory and must work together.

## Category Filter

Requirements:

- Fetch categories dynamically from `GET /products/categories`.
- Allow the user to select a category.
- Selecting a category updates the displayed products.
- Use `GET /products/category/{category}` when appropriate, or apply the category filter from available product data.

## Price Range Filter

Provide:

- Minimum price input
- Maximum price input

Rules:

- Filter products whose price is within the selected range.
- Treat empty minimum or maximum values as unbounded.
- Validate invalid input gracefully.
- If minimum price is greater than maximum price, show a helpful validation message or return no results consistently.

## Brand Filter

Requirements:

- Extract unique brands from fetched product data.
- Allow either single-select or multi-select brand selection.
- Apply brand filtering together with category and price filters.

## Combined Filter Rules

- Category, price, and brand filters must be combined.
- Updating any filter must update the product list immediately.
- Reset pagination to the first page whenever filters change.
- Show a loading state while data is being fetched or recalculated.
- Show proper error handling for failed API requests.
- Preserve the selected filter values when navigating from the detail page back to the listing page.

### Recommended Filtering Order

1. Fetch product data.
2. Apply category selection.
3. Apply selected brands.
4. Apply minimum price.
5. Apply maximum price.
6. Paginate the final filtered product list.

---

# 3. Pagination

Pagination can be implemented in either way:

- API-based pagination using `limit` and `skip`
- Client-side pagination after filtering

Requirements:

- Show pagination controls at the bottom of the listing page.
- Reset to page 1 when filters change.
- Disable or hide invalid previous/next navigation.
- Keep page state predictable when the filtered result count changes.

### Suggested Pagination Formula

```ts
const skip = (currentPage - 1) * pageSize;
```

For client-side pagination:

```ts
const startIndex = (currentPage - 1) * pageSize;
const paginatedProducts = filteredProducts.slice(startIndex, startIndex + pageSize);
```

---

# 4. Product Detail Page

## Route

```text
/product/:id
```

## Data Fetching

Fetch the selected product using:

```text
GET https://dummyjson.com/products/{id}
```

## Required Product Information

Display:

- Product image
- Product name/title
- Price
- Rating
- Description
- Brand
- Category

## Navigation Requirements

- Provide a **Back** button.
- Back navigation must return to the listing page.
- Previously selected listing filters should remain applied after returning.

## Detail Page States

Handle:

- Loading state
- Error state
- Product not found state
- Successful product detail state

---

# 5. Technical Requirements

## Recommended Stack

- React
- Functional components
- React Router
- React Hooks such as `useState`, `useEffect`, `useMemo`, and `useCallback`
- CSS, Tailwind CSS, or basic custom styling

Avoid heavy UI libraries unless they are necessary.

## Suggested Routes

```tsx
/                 // Product Listing Page
/product/:id      // Product Detail Page
```

## Suggested Component Structure

```text
src/
  api/
    productsApi.ts

  components/
    ProductCard.tsx
    ProductGrid.tsx
    FilterSidebar.tsx
    CategoryFilter.tsx
    PriceRangeFilter.tsx
    BrandFilter.tsx
    Pagination.tsx
    LoadingState.tsx
    ErrorState.tsx
    EmptyState.tsx

  pages/
    ProductListingPage.tsx
    ProductDetailPage.tsx

  hooks/
    useProducts.ts
    useCategories.ts

  utils/
    filters.ts
    pagination.ts

  types/
    product.ts

  App.tsx
  main.tsx
```

## Suggested Product Type

```ts
export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  brand?: string;
  thumbnail: string;
  images?: string[];
}
```

## Suggested Listing State

```ts
type ListingFilters = {
  category: string | null;
  minPrice: string;
  maxPrice: string;
  selectedBrands: string[];
};

type ListingState = {
  products: Product[];
  categories: string[];
  filters: ListingFilters;
  currentPage: number;
  pageSize: number;
  loading: boolean;
  error: string | null;
};
```

---

# 6. Acceptance Checklist

## Product Listing

- [ ] Products are fetched from DummyJSON.
- [ ] Product cards show image, title, price, and rating.
- [ ] Clicking a card opens `/product/:id`.
- [ ] Product grid is responsive.
- [ ] Pagination works correctly.

## Filters

- [ ] Categories are fetched dynamically.
- [ ] Category filter updates products.
- [ ] Price range filter works.
- [ ] Unique brands are extracted from product data.
- [ ] Brand filter works.
- [ ] Filters work together.
- [ ] Pagination resets when filters change.
- [ ] Loading and error states are present.

## Product Detail

- [ ] Product detail data is fetched by ID.
- [ ] Image, title, price, rating, description, brand, and category are displayed.
- [ ] Back button returns to the listing page.
- [ ] Selected filters remain applied after returning.

## Code Quality

- [ ] Components are reusable.
- [ ] API calls are separated from UI components.
- [ ] Types/interfaces are defined.
- [ ] State is organized clearly.
- [ ] No unnecessary heavy UI libraries are used.
- [ ] README includes setup, assumptions, architecture, and future improvements.

---

# 7. Submission Requirements

Submit:

1. GitHub repository link
2. Live demo link
3. README file containing:
   - Setup instructions
   - Assumptions made
   - Architectural decisions
   - Improvements that would be made with more time

## Suggested README Sections

```md
# Project Name

## Demo

## Repository

## Tech Stack

## Setup Instructions

## Available Scripts

## API Integration

## Architecture

## Filtering Logic

## Assumptions

## Future Improvements
```

---

# 8. Suggested Future Improvements

- Debounced filter inputs
- Search by product title
- Sort by price, rating, or title
- URL query parameters for filters and pagination
- Persist filters in local storage
- Product image gallery
- Skeleton loaders
- Accessibility improvements
- Unit and integration tests
- Better mobile filter drawer
- Caching API responses
