"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useTransition } from "react";

interface FilterUpdate {
  category?: string;
  brands?: string[];
  minPrice?: string;
  maxPrice?: string;
  page?: number;
}

function setOrDelete(params: URLSearchParams, key: string, value: string | undefined): void {
  if (value && value.trim() !== "") {
    params.set(key, value);
  } else {
    params.delete(key);
  }
}

export function useProductFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const updateFilters = useCallback(
    (updates: FilterUpdate, resetPage = true) => {
      const nextParams = new URLSearchParams(searchParams.toString());

      if ("category" in updates) {
        setOrDelete(nextParams, "category", updates.category);
      }

      if ("brands" in updates) {
        if (updates.brands && updates.brands.length > 0) {
          nextParams.set("brands", updates.brands.join(","));
        } else {
          nextParams.delete("brands");
        }
      }

      if ("minPrice" in updates) {
        setOrDelete(nextParams, "minPrice", updates.minPrice);
      }

      if ("maxPrice" in updates) {
        setOrDelete(nextParams, "maxPrice", updates.maxPrice);
      }

      if ("page" in updates) {
        if (updates.page && updates.page > 1) {
          nextParams.set("page", String(updates.page));
        } else {
          nextParams.delete("page");
        }
      } else if (resetPage) {
        nextParams.delete("page");
      }

      const query = nextParams.toString();
      startTransition(() => {
        router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
      });
    },
    [pathname, router, searchParams],
  );

  const clearFilters = useCallback(() => {
    startTransition(() => {
      router.replace(pathname, { scroll: false });
    });
  }, [pathname, router]);

  return {
    isPending,
    updateFilters,
    clearFilters,
  };
}
