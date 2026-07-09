"use client";

import { clsx } from "clsx";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useProductFilters } from "@/hooks/useProductFilters";
import type { PaginationState } from "@/types/product.types";

interface PaginationProps {
  pagination: PaginationState;
}

function getVisiblePages(currentPage: number, totalPages: number): number[] {
  const start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, currentPage + 2);
  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

export function Pagination({ pagination }: PaginationProps) {
  const { updateFilters, isPending } = useProductFilters();
  const pages = getVisiblePages(pagination.currentPage, pagination.totalPages);
  const hasPrevious = pagination.currentPage > 1;
  const hasNext = pagination.currentPage < pagination.totalPages;

  const goToPage = (page: number) => {
    updateFilters({ page }, false);
  };

  return (
    <nav
      aria-label="Product pagination"
      className="mt-8 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="text-sm text-slate-600" aria-live="polite">
        Showing {pagination.startItem}-{pagination.endItem} of {pagination.totalItems} products
      </p>
      <div className="flex flex-col gap-2 sm:items-end">
        <p className="text-sm font-semibold text-ink">
          Page {pagination.currentPage} of {pagination.totalPages}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button
            aria-label="Go to previous page"
            className="inline-flex h-10 items-center gap-1 rounded-md border border-line bg-white px-3 text-sm font-semibold text-ink transition hover:border-brand-600 hover:bg-brand-50 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
            disabled={!hasPrevious || isPending}
            onClick={() => goToPage(pagination.currentPage - 1)}
            type="button"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Prev
          </button>
          {pages.map((page) => {
            const isCurrentPage = page === pagination.currentPage;

            return (
              <button
                aria-current={isCurrentPage ? "page" : undefined}
                aria-label={isCurrentPage ? `Current page, page ${page}` : `Go to page ${page}`}
                className={clsx(
                  "h-10 min-w-10 rounded-md border px-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2",
                  isCurrentPage
                    ? "border-brand-900 bg-brand-900 text-white shadow-card ring-2 ring-brand-100"
                    : "border-line bg-white text-ink hover:border-brand-600 hover:bg-brand-50 hover:text-brand-700",
                )}
                disabled={isPending || isCurrentPage}
                key={page}
                onClick={() => goToPage(page)}
                type="button"
              >
                {page}
              </button>
            );
          })}
          <button
            aria-label="Go to next page"
            className="inline-flex h-10 items-center gap-1 rounded-md border border-line bg-white px-3 text-sm font-semibold text-ink transition hover:border-brand-600 hover:bg-brand-50 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
            disabled={!hasNext || isPending}
            onClick={() => goToPage(pagination.currentPage + 1)}
            type="button"
          >
            Next
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </nav>
  );
}
