import { z } from "zod";

export const productSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().min(1),
  description: z.string().default(""),
  category: z.string().min(1),
  price: z.number().nonnegative(),
  rating: z.number().nonnegative(),
  brand: z.string().min(1).optional(),
  thumbnail: z.string().url().or(z.literal("")).default(""),
  images: z.array(z.string()).default([]),
  discountPercentage: z.number().optional(),
  stock: z.number().int().optional(),
  tags: z.array(z.string()).optional(),
});

export const productListResponseSchema = z.object({
  products: z.array(productSchema),
  total: z.number().int().nonnegative(),
  skip: z.number().int().nonnegative(),
  limit: z.number().int().nonnegative(),
});

const categoryStringSchema = z
  .string()
  .min(1)
  .transform((slug) => ({
    slug,
    name: slug
      .split("-")
      .filter(Boolean)
      .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
      .join(" "),
  }));

const categoryObjectSchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  url: z.string().url().optional(),
});

export const categoriesResponseSchema = z.array(
  z.union([categoryStringSchema, categoryObjectSchema]),
);
