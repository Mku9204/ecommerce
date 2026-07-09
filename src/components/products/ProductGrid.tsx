import { ProductCard } from "@/components/products/ProductCard";
import type { Product } from "@/types/product.types";

interface ProductGridProps {
  products: Product[];
  listingHref: string;
}

export function ProductGrid({ products, listingHref }: ProductGridProps) {
  return (
    <section
      aria-label="Products"
      className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4"
    >
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          listingHref={listingHref}
          priority={index < 4}
          product={product}
        />
      ))}
    </section>
  );
}
