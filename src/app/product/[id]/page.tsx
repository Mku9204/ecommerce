import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ProductDetail } from "@/components/products/ProductDetail";
import { Container } from "@/components/layout/Container";
import { ApiError } from "@/lib/api/client";
import { getProductById } from "@/lib/api/products";
import { STORE_NAME } from "@/lib/utils/constants";
import { formatCurrency } from "@/lib/utils/formatters";
import { sanitizeReturnPath } from "@/lib/utils/queryParams";

interface ProductPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ from?: string }>;
}

function parseProductId(id: string): number | undefined {
  const parsed = Number(id);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : undefined;
}

async function getProductOrNotFound(productId: number) {
  try {
    return await getProductById(productId);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }

    throw error;
  }
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const productId = parseProductId((await params).id);

  if (!productId) {
    return {
      title: "Product not found",
      description: "The requested product is unavailable.",
    };
  }

  try {
    const product = await getProductById(productId);

    return {
      title: product.title,
      description: `Buy ${product.title} for ${formatCurrency(product.price)}. View rating, category, brand, and description.`,
      alternates: {
        canonical: `/product/${product.id}`,
      },
      openGraph: {
        title: `${product.title} | ${STORE_NAME}`,
        description: product.description,
        images: product.thumbnail ? [{ url: product.thumbnail, alt: product.title }] : undefined,
        type: "website",
      },
    };
  } catch {
    return {
      title: "Product not found",
      description: "The requested product is unavailable.",
    };
  }
}

export default async function ProductPage({ params, searchParams }: Readonly<ProductPageProps>) {
  const productId = parseProductId((await params).id);
  const returnHref = sanitizeReturnPath((await searchParams).from);

  if (!productId) {
    notFound();
  }

  const product = await getProductOrNotFound(productId);

  return (
    <main>
      <Container>
        <div className="py-8 sm:py-10">
          <Link
            className="mb-4 inline-flex items-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-semibold text-brand-700 shadow-sm transition hover:text-brand-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
            href={returnHref}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to products
          </Link>
          <ProductDetail product={product} />
        </div>
      </Container>
    </main>
  );
}
