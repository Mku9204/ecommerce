"use client";

import { AlertCircle, RotateCcw } from "lucide-react";
import { Button } from "@/components/common/Button";

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ title = "Something went wrong", message, onRetry }: Readonly<ErrorStateProps>) {
  return (
    <section
      className="rounded-lg border border-red-200 bg-red-50 p-6 text-red-950"
      role="alert"
      aria-live="assertive"
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-1 h-5 w-5 shrink-0 text-danger" aria-hidden="true" />
        <div>
          <h2 className="text-base font-semibold">{title}</h2>
          <p className="mt-1 text-sm text-red-900">{message}</p>
          {onRetry ? (
            <Button className="mt-4" onClick={onRetry} variant="secondary">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Try again
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
