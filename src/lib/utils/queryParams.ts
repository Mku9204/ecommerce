import { queryParamsSchema, type RawSearchParams } from "@/lib/schemas/queryParams.schema";
import type { ProductQueryParams } from "@/types/product.types";

export function parseQueryParams(searchParams: RawSearchParams): ProductQueryParams {
  const normalized = Object.fromEntries(
    Object.entries(searchParams).map(([key, value]) => [
      key,
      Array.isArray(value) ? value[0] : value,
    ]),
  );

  return queryParamsSchema.parse(normalized);
}

export function createListingHref(params: ProductQueryParams): string {
  const searchParams = new URLSearchParams();

  if (params.category) {
    searchParams.set("category", params.category);
  }

  if (params.brands.length > 0) {
    searchParams.set("brands", params.brands.join(","));
  }

  if (params.minPrice !== undefined) {
    searchParams.set("minPrice", String(params.minPrice));
  }

  if (params.maxPrice !== undefined) {
    searchParams.set("maxPrice", String(params.maxPrice));
  }

  if (params.page > 1) {
    searchParams.set("page", String(params.page));
  }

  const query = searchParams.toString();
  return query ? `/?${query}` : "/";
}

export function sanitizeReturnPath(value: string | undefined): string {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("://")) {
    return "/";
  }

  return value;
}
