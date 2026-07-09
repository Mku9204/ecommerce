import { ProductGridSkeleton } from "@/components/common/LoadingSkeleton";
import { Container } from "@/components/layout/Container";

export default function Loading() {
  return (
    <main>
      <Container>
        <div className="grid gap-6 py-8 lg:grid-cols-[280px_minmax(0,1fr)]">
          <div className="hidden rounded-lg border border-line bg-white p-5 shadow-sm lg:block">
            <div className="h-5 w-24 animate-pulse rounded bg-slate-200" />
            <div className="mt-6 h-10 animate-pulse rounded bg-slate-200" />
            <div className="mt-6 h-24 animate-pulse rounded bg-slate-200" />
            <div className="mt-6 h-44 animate-pulse rounded bg-slate-200" />
          </div>
          <ProductGridSkeleton />
        </div>
      </Container>
    </main>
  );
}
