"use client";

import { ErrorState } from "@/components/common/ErrorState";
import { Container } from "@/components/layout/Container";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main>
      <Container>
        <div className="py-10">
          <ErrorState
            message={error.message || "We could not load the product experience. Please retry."}
            onRetry={reset}
          />
        </div>
      </Container>
    </main>
  );
}
