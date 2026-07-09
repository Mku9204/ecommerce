import { LoadingSkeleton } from "@/components/common/LoadingSkeleton";
import { Container } from "@/components/layout/Container";

export default function ProductLoading() {
  return (
    <main>
      <Container>
        <div className="grid gap-8 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.85fr)]">
          <LoadingSkeleton className="aspect-square w-full" />
          <section className="rounded-lg border border-line bg-white p-6">
            <LoadingSkeleton className="h-5 w-36" />
            <LoadingSkeleton className="mt-5 h-10 w-5/6" />
            <LoadingSkeleton className="mt-4 h-5 w-52" />
            <LoadingSkeleton className="mt-8 h-10 w-40" />
            <LoadingSkeleton className="mt-6 h-24 w-full" />
          </section>
        </div>
      </Container>
    </main>
  );
}
