import { cache } from "react";
import {
  categoriesResponseSchema,
  productListResponseSchema,
  productSchema,
} from "@/lib/schemas/product.schema";
import { PRODUCT_REVALIDATE_SECONDS } from "@/lib/utils/constants";
import { fetchJson } from "@/lib/api/client";
import type { Category, Product, ProductListResponse } from "@/types/product.types";

const productFetchOptions = {
  next: {
    revalidate: PRODUCT_REVALIDATE_SECONDS,
    tags: ["products"],
  },
};

export const getCategories = cache(async (): Promise<Category[]> => {
  return fetchJson("/products/categories", categoriesResponseSchema, productFetchOptions);
});

export const getProducts = cache(async (category?: string): Promise<ProductListResponse> => {
  const path = category
    ? `/products/category/${encodeURIComponent(category)}?limit=0`
    : "/products?limit=0";

  return fetchJson(path, productListResponseSchema, productFetchOptions);
});

export const getProductById = cache(async (id: number): Promise<Product> => {
  return fetchJson(`/products/${id}`, productSchema, productFetchOptions);
});
