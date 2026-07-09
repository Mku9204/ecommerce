import { CheckCircle2, PackageX, ShieldCheck, Tags } from "lucide-react";
import { Price } from "@/components/common/Price";
import { Rating } from "@/components/common/Rating";
import { ProductImageGallery } from "@/components/products/ProductImageGallery";
import { formatCategoryName, formatPercent } from "@/lib/utils/formatters";
import type { Product } from "@/types/product.types";

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const hasStock = product.stock === undefined || product.stock > 0;

  return (
    <article className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.85fr)]">
      <ProductImageGallery
        images={product.images}
        thumbnail={product.thumbnail}
        title={product.title}
      />
      <section className="rounded-lg border border-line bg-white p-5 shadow-sm sm:p-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-normal text-brand-700">
            {product.brand ?? formatCategoryName(product.category)}
          </p>
          <h1 className="mt-2 text-3xl font-bold leading-tight text-ink sm:text-4xl">
            {product.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <Rating value={product.rating} />
            <span className="rounded-md bg-paper px-2 py-1 text-sm font-medium text-slate-700">
              {formatCategoryName(product.category)}
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-end gap-3">
          <Price size="lg" value={product.price} />
          {product.discountPercentage ? (
            <span className="mb-1 rounded-md bg-accent-100 px-2 py-1 text-sm font-bold text-accent-700">
              {formatPercent(product.discountPercentage)} off
            </span>
          ) : null}
        </div>

        <p className="mt-5 text-base leading-7 text-slate-700">{product.description}</p>

        <dl className="mt-6 grid gap-3 border-y border-line py-5 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-normal text-slate-500">
              Brand
            </dt>
            <dd className="mt-1 text-sm font-semibold text-ink">
              {product.brand ?? "Not specified"}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-normal text-slate-500">
              Category
            </dt>
            <dd className="mt-1 text-sm font-semibold text-ink">
              {formatCategoryName(product.category)}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-normal text-slate-500">
              Stock
            </dt>
            <dd className="mt-1 text-sm font-semibold text-ink">
              {product.stock === undefined ? "Available" : `${product.stock} units`}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-normal text-slate-500">
              Product ID
            </dt>
            <dd className="mt-1 text-sm font-semibold text-ink">#{product.id}</dd>
          </div>
        </dl>

        <div className="mt-5 flex flex-wrap gap-2">
          <span
            className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold ${
              hasStock ? "bg-emerald-50 text-success" : "bg-red-50 text-danger"
            }`}
          >
            {hasStock ? (
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <PackageX className="h-4 w-4" aria-hidden="true" />
            )}
            {hasStock ? "Ready to ship" : "Currently unavailable"}
          </span>
          <span className="inline-flex items-center gap-2 rounded-md bg-brand-50 px-3 py-2 text-sm font-semibold text-brand-700">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Verified marketplace item
          </span>
        </div>

        {product.tags && product.tags.length > 0 ? (
          <section className="mt-6" aria-label="Product tags">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Tags className="h-4 w-4" aria-hidden="true" />
              Tags
            </h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-paper px-2 py-1 text-xs font-medium text-slate-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>
        ) : null}
      </section>
    </article>
  );
}
