"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/common/Button";

interface MobileFiltersProps {
  children: ReactNode;
}

export function MobileFilters({ children }: MobileFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }

      if (event.key !== "Tab" || !dialogRef.current) {
        return;
      }

      const focusableElements = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => !element.hasAttribute("disabled"));

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!firstElement || !lastElement) {
        return;
      }

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <Button className="w-full" onClick={() => setIsOpen(true)} variant="secondary">
        <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
        Filters
      </Button>

      {isOpen ? (
        <div className="fixed inset-0 z-50 bg-ink/40 p-4" role="presentation">
          <div
            aria-label="Product filters"
            aria-modal="true"
            className="ml-auto flex h-full max-w-md flex-col rounded-lg bg-white shadow-card"
            ref={dialogRef}
            role="dialog"
          >
            <div className="flex items-center justify-between border-b border-line p-4">
              <h2 className="text-base font-semibold text-ink">Filters</h2>
              <button
                aria-label="Close filters"
                className="rounded-md p-2 text-slate-600 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
                onClick={() => setIsOpen(false)}
                ref={closeButtonRef}
                type="button"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">{children}</div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
