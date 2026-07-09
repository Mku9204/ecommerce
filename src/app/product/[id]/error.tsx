"use client";

import Link from "next/link";
import { ArrowLeft, RefreshCw, WifiOff } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/layout/Container";

export default function ProductError({ reset }: { error: Error; reset: () => void }) {
  return (
    <main>
      <Container>
        <div className="py-10 sm:py-14">
          <section
            className="mx-auto max-w-2xl rounded-lg border border-line bg-white p-6 text-center shadow-sm sm:p-8"
            role="alert"
            aria-live="assertive"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-700">
              <WifiOff className="h-7 w-7" aria-hidden="true" />
            </div>
            <h1 className="mt-5 text-2xl font-bold text-ink">This product is taking a moment</h1>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-slate-600">
              The product details could not be loaded right now. Refresh this product, or return to
              the listing and keep browsing while the connection settles.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Button onClick={reset}>
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                Retry product
              </Button>
              <Link
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-line bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:border-brand-600 hover:text-brand-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
                href="/"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Browse products
              </Link>
            </div>
          </section>
        </div>
      </Container>
    </main>
  );
}
