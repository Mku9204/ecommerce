import { PackageOpen } from "lucide-react";

interface EmptyStateProps {
  title?: string;
  message: string;
}

export function EmptyState({ title = "No products found", message }: Readonly<EmptyStateProps>) {
  return (
    <section
      className="rounded-lg border border-dashed border-line bg-white p-8 text-center"
      aria-live="polite"
    >
      <PackageOpen className="mx-auto h-10 w-10 text-brand-700" aria-hidden="true" />
      <h2 className="mt-4 text-lg font-semibold text-ink">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">{message}</p>
    </section>
  );
}
