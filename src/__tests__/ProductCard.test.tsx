import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { EmptyState } from "@/components/common/EmptyState";
import { ErrorState } from "@/components/common/ErrorState";
import { ProductCard } from "@/components/products/ProductCard";
import type { Product } from "@/types/product.types";

const product: Product = {
  id: 42,
  title: "Premium Wireless Headphones",
  description: "Noise cancelling headphones",
  category: "audio",
  price: 199.99,
  rating: 4.6,
  brand: "SoundCo",
  thumbnail: "https://cdn.dummyjson.com/product-images/42/thumbnail.jpg",
  images: [],
  discountPercentage: 12,
  stock: 8,
};

describe("ProductCard", () => {
  it("renders product details and links to the product route", () => {
    render(<ProductCard listingHref="/?category=audio&page=2" product={product} />);

    expect(screen.getByRole("heading", { name: product.title })).toBeInTheDocument();
    expect(screen.getByText("$199.99")).toBeInTheDocument();
    expect(screen.getByText("SoundCo")).toBeInTheDocument();
    expect(screen.getByLabelText("Rated 4.6 out of 5")).toBeInTheDocument();
    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "/product/42?from=%2F%3Fcategory%3Daudio%26page%3D2",
    );
  });
});

describe("EmptyState", () => {
  it("renders a friendly empty result message", () => {
    render(<EmptyState message="Try clearing filters." />);

    expect(screen.getByRole("heading", { name: "No products found" })).toBeInTheDocument();
    expect(screen.getByText("Try clearing filters.")).toBeInTheDocument();
  });
});

describe("ErrorState", () => {
  it("renders a retry button when provided", async () => {
    const retry = vi.fn();
    const user = userEvent.setup();

    render(<ErrorState message="API failed." onRetry={retry} />);
    await user.click(screen.getByRole("button", { name: /try again/i }));

    expect(retry).toHaveBeenCalledTimes(1);
  });
});
