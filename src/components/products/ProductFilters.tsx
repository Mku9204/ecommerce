"use client";

import { useCallback, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/common/Button";
import { BrandFilter } from "@/components/products/BrandFilter";
import { CategoryFilter } from "@/components/products/CategoryFilter";
import { MobileFilters } from "@/components/products/MobileFilters";
import { PriceRangeFilter } from "@/components/products/PriceRangeFilter";
import { useProductFilters } from "@/hooks/useProductFilters";
import { getApiBaseUrl } from "@/lib/api/client";
import { categoriesResponseSchema } from "@/lib/schemas/product.schema";
import { PRODUCT_REVALIDATE_SECONDS } from "@/lib/utils/constants";
import type { Category, ProductQueryParams } from "@/types/product.types";

interface ProductFiltersProps {
  categories: Category[];
  brands: string[];
  filters: ProductQueryParams;
  resultCount: number;
}

type UpdateFilters = ReturnType<typeof useProductFilters>["updateFilters"];

async function fetchCategories(): Promise<Category[]> {
  const response = await fetch(`${getApiBaseUrl()}/products/categories`);
  const json: unknown = await response.json();
  return categoriesResponseSchema.parse(json);
}

function FilterFields({
  brands,
  categories,
  filters,
  onClear,
  onUpdate,
}: {
  brands: string[];
  categories: Category[];
  filters: ProductQueryParams;
  onClear: () => void;
  onUpdate: UpdateFilters;
}) {
  const minPrice = filters.minPrice === undefined ? "" : String(filters.minPrice);
  const maxPrice = filters.maxPrice === undefined ? "" : String(filters.maxPrice);

  const handlePriceChange = useCallback(
    (range: { minPrice?: string; maxPrice?: string }) => {
      if ((range.minPrice ?? "") === minPrice && (range.maxPrice ?? "") === maxPrice) {
        return;
      }

      onUpdate(range);
    },
    [maxPrice, minPrice, onUpdate],
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-ink">
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          Refine
        </div>
        <button
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold text-brand-700 transition hover:bg-brand-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
          onClick={onClear}
          type="button"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
          Clear
        </button>
      </div>
      <CategoryFilter
        categories={categories}
        onChange={(category) => onUpdate({ category })}
        selectedCategory={filters.category}
      />
      <PriceRangeFilter
        maxPrice={filters.maxPrice}
        minPrice={filters.minPrice}
        onChange={handlePriceChange}
      />
      <BrandFilter
        brands={brands}
        onChange={(selectedBrands) => onUpdate({ brands: selectedBrands })}
        selectedBrands={filters.brands}
      />
      {filters.priceRangeError ? (
        <p className="rounded-md bg-red-50 p-3 text-sm text-danger" role="status">
          {filters.priceRangeError}
        </p>
      ) : null}
    </div>
  );
}

export function ProductFilters({
  brands,
  categories: initialCategories,
  filters,
  resultCount,
}: ProductFiltersProps) {
  const { clearFilters, isPending, updateFilters } = useProductFilters();
  const { data: categories = initialCategories } = useQuery({
    queryKey: ["product-categories"],
    queryFn: fetchCategories,
    initialData: initialCategories,
    staleTime: PRODUCT_REVALIDATE_SECONDS * 1000,
  });

  const activeFilterCount = useMemo(() => {
    return (
      Number(Boolean(filters.category)) +
      Number(filters.minPrice !== undefined) +
      Number(filters.maxPrice !== undefined) +
      filters.brands.length
    );
  }, [filters.brands.length, filters.category, filters.maxPrice, filters.minPrice]);

  const fields = (
    <FilterFields
      brands={brands}
      categories={categories}
      filters={filters}
      onClear={clearFilters}
      onUpdate={updateFilters}
    />
  );

  return (
    <>
      <div className="mb-4 flex items-center gap-3 lg:hidden">
        <MobileFilters>{fields}</MobileFilters>
        {activeFilterCount > 0 ? (
          <Button onClick={clearFilters} variant="ghost">
            Clear {activeFilterCount}
          </Button>
        ) : null}
      </div>

      <aside className="hidden lg:block">
        <div className="sticky top-24 rounded-lg border border-line bg-white p-5 shadow-sm">
          {fields}
        </div>
      </aside>

      <p className="sr-only" aria-live="polite">
        {isPending ? "Updating products" : `${resultCount} products match the current filters`}
      </p>
    </>
  );
}
