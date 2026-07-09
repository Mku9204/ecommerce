import { describe, expect, it } from "vitest";
import { clampPage, getPaginationState, paginateItems } from "@/lib/utils/pagination";

describe("pagination utilities", () => {
  it("calculates visible result ranges", () => {
    expect(getPaginationState(2, 30, 12)).toEqual({
      currentPage: 2,
      endItem: 24,
      pageSize: 12,
      startItem: 13,
      totalItems: 30,
      totalPages: 3,
    });
  });

  it("clamps invalid page numbers", () => {
    expect(clampPage(99, 25, 12)).toBe(3);
    expect(clampPage(-1, 25, 12)).toBe(1);
  });

  it("paginates arrays", () => {
    const items = Array.from({ length: 25 }, (_, index) => index + 1);

    expect(paginateItems(items, 2, 10)).toEqual([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
  });
});
