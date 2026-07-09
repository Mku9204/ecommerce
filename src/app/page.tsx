import type { Metadata } from "next";
import { EmptyState } from "@/components/common/EmptyState";
import { Container } from "@/components/layout/Container";
import { ProductFilters } from "@/components/products/ProductFilters";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Pagination } from "@/components/products/Pagination";
import { getCategories, getProducts } from "@/lib/api/products";
import { PAGE_SIZE, STORE_NAME } from "@/lib/utils/constants";
import { extractBrands, filterProducts } from "@/lib/utils/filters";
import { createListingHref, parseQueryParams } from "@/lib/utils/queryParams";
import { getPaginationState, paginateItems } from "@/lib/utils/pagination";
import type { RawSearchParams } from "@/lib/schemas/queryParams.schema";

interface HomePageProps {
  searchParams: Promise<RawSearchParams>;
}

export const metadata: Metadata = {
  title: "Products",
  description:
    "Shop products by category, brand, and price with responsive cards and accessible pagination.",
  alternates: {
    canonical: "/",
  },
};

export default async function HomePage({ searchParams }: Readonly<HomePageProps>) {
  const filters = parseQueryParams(await searchParams);
  const [categories, productResponse] = await Promise.all([
    getCategories(),
    getProducts(filters.category),
  ]);
  const baseProducts = productResponse.products;
  const brands = extractBrands(baseProducts);
  const filteredProducts = filterProducts(baseProducts, filters);
  const pagination = getPaginationState(filters.page, filteredProducts.length, PAGE_SIZE);
  const products = paginateItems(filteredProducts, pagination.currentPage, PAGE_SIZE);
  const listingHref = createListingHref({ ...filters, page: pagination.currentPage });
  const emptyStateMessage = filters.priceRangeError
    ? "Adjust the price range so the minimum is less than or equal to the maximum."
    : "Try clearing a filter or widening the price range to see more products.";

  if (products.length === 0) {
    return (
      <main>
        <Container>
          <section className="py-8 sm:py-10">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-normal text-brand-700">
                  {STORE_NAME}
                </p>
                <h1 className="mt-2 text-3xl font-bold tracking-normal text-ink sm:text-4xl">
                  Shop products
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                  Filter by category, brand, and price. Your selections stay in the URL for
                  refreshes, sharing, and browser navigation.
                </p>
              </div>
              <p className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                {filteredProducts.length} results
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
              <ProductFilters
                brands={brands}
                categories={categories}
                filters={filters}
                resultCount={filteredProducts.length}
              />
              <div>
                <EmptyState message={emptyStateMessage} />
              </div>
            </div>
          </section>
        </Container>
      </main>
    );
  }

  return (
    <main>
      <Container>
        <section className="py-8 sm:py-10">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-normal text-brand-700">
                {STORE_NAME}
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-normal text-ink sm:text-4xl">
                Shop products
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                Filter by category, brand, and price. Your selections stay in the URL for refreshes,
                sharing, and browser navigation.
              </p>
            </div>
            <p className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm">
              {filteredProducts.length} results
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
            <ProductFilters
              brands={brands}
              categories={categories}
              filters={filters}
              resultCount={filteredProducts.length}
            />
            <div>
              <ProductGrid listingHref={listingHref} products={products} />
              <Pagination pagination={pagination} />
            </div>
          </div>
        </section>
      </Container>
    </main>
  );
}
