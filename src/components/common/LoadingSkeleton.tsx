import { clsx } from "clsx";

interface LoadingSkeletonProps {
  className?: string;
}

export function LoadingSkeleton({ className }: Readonly<LoadingSkeletonProps>) {
  return <div className={clsx("animate-pulse rounded-md bg-slate-200", className)} />;
}

export function ProductCardSkeleton() {
  return (
    <article className="rounded-lg border border-line bg-white p-3 shadow-sm">
      <LoadingSkeleton className="aspect-square w-full" />
      <LoadingSkeleton className="mt-4 h-4 w-11/12" />
      <LoadingSkeleton className="mt-2 h-4 w-7/12" />
      <LoadingSkeleton className="mt-4 h-5 w-20" />
      <LoadingSkeleton className="mt-3 h-4 w-28" />
    </article>
  );
}

export function ProductGridSkeleton({ count = 12 }: Readonly<{ count?: number }>) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }, (_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}
