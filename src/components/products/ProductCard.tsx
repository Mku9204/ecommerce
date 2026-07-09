import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, PackageX } from "lucide-react";
import { Price } from "@/components/common/Price";
import { Rating } from "@/components/common/Rating";
import { formatPercent } from "@/lib/utils/formatters";
import type { Product } from "@/types/product.types";

export interface ProductCardProps {
  product: Product;
  listingHref: string;
  priority?: boolean;
}

export function ProductCard({ product, listingHref, priority = false }: ProductCardProps) {
  const productHref = `/product/${product.id}?from=${encodeURIComponent(listingHref)}`;
  const hasStock = product.stock === undefined || product.stock > 0;

  return (
    <article className="group h-full rounded-lg border border-line bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-brand-600 hover:shadow-card">
      <Link
        className="flex h-full flex-col rounded-lg p-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
        href={productHref}
      >
        <div className="relative aspect-square overflow-hidden rounded-md bg-paper">
          {product.thumbnail ? (
            <Image
              alt={product.title}
              className="object-contain p-3 transition duration-300 group-hover:scale-105"
              fill
              priority={priority}
              sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              src={product.thumbnail}
            />
          ) : (
            <div className="flex h-full items-center justify-center px-4 text-center text-sm text-slate-500">
              Image unavailable
            </div>
          )}
          {product.discountPercentage ? (
            <span className="absolute left-2 top-2 rounded-md bg-accent-500 px-2 py-1 text-xs font-bold text-ink">
              {formatPercent(product.discountPercentage)} off
            </span>
          ) : null}
        </div>
        <div className="mt-3 flex flex-1 flex-col">
          {product.brand ? (
            <p className="truncate text-xs font-semibold uppercase tracking-normal text-brand-700">
              {product.brand}
            </p>
          ) : null}
          <h2 className="mt-1 line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-ink">
            {product.title}
          </h2>
          <div className="mt-2">
            <Rating compact value={product.rating} />
          </div>
          <div className="mt-3">
            <Price value={product.price} />
          </div>
          <div className="mt-auto pt-3 text-xs font-medium">
            {hasStock ? (
              <span className="inline-flex items-center gap-1 text-success">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {product.stock === undefined ? "In stock" : `${product.stock} in stock`}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-danger">
                <PackageX className="h-3.5 w-3.5" aria-hidden="true" />
                Out of stock
              </span>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
