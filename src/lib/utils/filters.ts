import type { Product, ProductFilters } from "@/types/product.types";

export function extractBrands(products: Product[]): string[] {
  return Array.from(
    new Set(
      products
        .map((product) => product.brand)
        .filter((brand): brand is string => typeof brand === "string" && brand.length > 0),
    ),
  ).sort((a, b) => a.localeCompare(b));
}

export function filterProducts(products: Product[], filters: ProductFilters): Product[] {
  const selectedBrands = new Set(filters.brands);

  return products.filter((product) => {
    const matchesCategory = !filters.category || product.category === filters.category;
    const matchesBrand = selectedBrands.size === 0 || selectedBrands.has(product.brand ?? "");
    const matchesMin = filters.minPrice === undefined || product.price >= filters.minPrice;
    const matchesMax = filters.maxPrice === undefined || product.price <= filters.maxPrice;

    return matchesCategory && matchesBrand && matchesMin && matchesMax;
  });
}
