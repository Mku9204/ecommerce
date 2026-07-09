import type { PaginationState } from "@/types/product.types";

export function clampPage(page: number, totalItems: number, pageSize: number): number {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  return Math.min(Math.max(page, 1), totalPages);
}

export function getPaginationState(
  requestedPage: number,
  totalItems: number,
  pageSize: number,
): PaginationState {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const currentPage = Math.min(Math.max(requestedPage, 1), totalPages);
  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  return {
    currentPage,
    pageSize,
    totalItems,
    totalPages,
    startItem,
    endItem,
  };
}

export function paginateItems<T>(items: T[], page: number, pageSize: number): T[] {
  const currentPage = clampPage(page, items.length, pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  return items.slice(startIndex, startIndex + pageSize);
}
