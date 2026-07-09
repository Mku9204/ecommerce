import { z } from "zod";
import type { ProductQueryParams } from "@/types/product.types";

const positivePageSchema = z.coerce.number().int().positive().catch(1);
const priceSchema = z.preprocess((value) => {
  if (typeof value !== "string" || value.trim() === "") {
    return undefined;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}, z.number().nonnegative().optional());

const brandsSchema = z.preprocess((value) => {
  if (typeof value !== "string" || value.trim() === "") {
    return [];
  }

  return value
    .split(",")
    .map((brand) => brand.trim())
    .filter(Boolean);
}, z.array(z.string()));

export const queryParamsSchema = z
  .object({
    category: z.string().trim().min(1).optional().catch(undefined),
    minPrice: priceSchema,
    maxPrice: priceSchema,
    brands: brandsSchema,
    page: positivePageSchema,
  })
  .transform((params): ProductQueryParams => {
    const priceRangeError =
      params.minPrice !== undefined &&
      params.maxPrice !== undefined &&
      params.minPrice > params.maxPrice
        ? "Minimum price cannot be greater than maximum price."
        : undefined;

    return {
      category: params.category,
      minPrice: params.minPrice,
      maxPrice: params.maxPrice,
      brands: params.brands,
      page: params.page,
      priceRangeError,
    };
  });

export type RawSearchParams = Record<string, string | string[] | undefined>;
