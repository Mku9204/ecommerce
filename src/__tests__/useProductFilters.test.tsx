import { renderHook, act } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useProductFilters } from "@/hooks/useProductFilters";

const replace = vi.fn();
const pathname = "/";
const searchParams = new URLSearchParams("page=2&category=beauty");

vi.mock("next/navigation", () => ({
  usePathname: () => pathname,
  useRouter: () => ({ replace }),
  useSearchParams: () => searchParams,
}));

describe("useProductFilters", () => {
  beforeEach(() => {
    replace.mockReset();
    searchParams.delete("page");
    searchParams.set("page", "2");
    searchParams.set("category", "beauty");
  });

  it("removes the page query param when navigating back to the first page", () => {
    const { result } = renderHook(() => useProductFilters());

    act(() => {
      result.current.updateFilters({ page: 1 }, false);
    });

    expect(replace).toHaveBeenCalledWith("/?category=beauty", { scroll: false });
  });
});
