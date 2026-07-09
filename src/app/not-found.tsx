import Link from "next/link";
import { EmptyState } from "@/components/common/EmptyState";
import { Container } from "@/components/layout/Container";

export default function NotFound() {
  return (
    <main>
      <Container>
        <div className="py-12">
          <EmptyState
            title="Page not found"
            message="The product or page you are looking for is unavailable."
          />
          <div className="mt-6 text-center">
            <Link
              className="inline-flex h-10 items-center justify-center rounded-md bg-brand-700 px-4 text-sm font-semibold text-white transition hover:bg-brand-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
              href="/"
            >
              Return to products
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}
