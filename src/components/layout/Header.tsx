import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Container } from "@/components/layout/Container";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <Container>
        <div className="flex min-h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2 rounded-md text-lg font-bold text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-brand-700 text-white">
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            </span>
            Product Store
          </Link>
          <p className="hidden text-sm font-medium text-slate-600 sm:block">
            Fast product discovery with persistent filters
          </p>
        </div>
      </Container>
    </header>
  );
}
