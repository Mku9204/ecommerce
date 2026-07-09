import { describe, expect, it } from "vitest";
import { extractBrands, filterProducts } from "@/lib/utils/filters";
import { parseQueryParams } from "@/lib/utils/queryParams";
import type { Product } from "@/types/product.types";

const products: Product[] = [
  {
    id: 1,
    title: "Phone",
    description: "Smart phone",
    category: "smartphones",
    price: 999,
    rating: 4.7,
    brand: "Apple",
    thumbnail: "https://cdn.dummyjson.com/product-images/1/thumbnail.jpg",
    images: [],
  },
  {
    id: 2,
    title: "Laptop",
    description: "Work laptop",
    category: "laptops",
    price: 1299,
    rating: 4.5,
    brand: "Samsung",
    thumbnail: "https://cdn.dummyjson.com/product-images/2/thumbnail.jpg",
    images: [],
  },
  {
    id: 3,
    title: "Lipstick",
    description: "Matte color",
    category: "beauty",
    price: 14,
    rating: 4.1,
    brand: "Essence",
    thumbnail: "https://cdn.dummyjson.com/product-images/3/thumbnail.jpg",
    images: [],
  },
];

describe("filterProducts", () => {
  it("filters by price range", () => {
    const result = filterProducts(products, { brands: [], maxPrice: 1000, minPrice: 10, page: 1 });

    expect(result.map((product) => product.id)).toEqual([1, 3]);
  });

  it("filters by multiple brands", () => {
    const result = filterProducts(products, {
      brands: ["Apple", "Essence"],
      page: 1,
    });

    expect(result.map((product) => product.brand)).toEqual(["Apple", "Essence"]);
  });

  it("filters by category", () => {
    const result = filterProducts(products, {
      brands: [],
      category: "beauty",
      page: 1,
    });

    expect(result).toHaveLength(1);
    expect(result[0]?.title).toBe("Lipstick");
  });

  it("combines category, brand, and price filters", () => {
    const result = filterProducts(products, {
      brands: ["Samsung", "Apple"],
      category: "smartphones",
      maxPrice: 1200,
      minPrice: 900,
      page: 1,
    });

    expect(result.map((product) => product.id)).toEqual([1]);
  });

  it("extracts sorted unique brands", () => {
    expect(extractBrands(products)).toEqual(["Apple", "Essence", "Samsung"]);
  });
});

describe("parseQueryParams", () => {
  it("parses validated URL state", () => {
    const parsed = parseQueryParams({
      brands: "Apple,Samsung",
      category: "smartphones",
      maxPrice: "1500",
      minPrice: "100",
      page: "2",
    });

    expect(parsed).toMatchObject({
      brands: ["Apple", "Samsung"],
      category: "smartphones",
      maxPrice: 1500,
      minPrice: 100,
      page: 2,
    });
  });

  it("flags invalid price ranges", () => {
    const parsed = parseQueryParams({ maxPrice: "50", minPrice: "100" });

    expect(parsed.priceRangeError).toBe("Minimum price cannot be greater than maximum price.");
  });
});
