"use client";

import type { Category } from "@/types/product.types";

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory?: string;
  onChange: (category?: string) => void;
}

export function CategoryFilter({ categories, selectedCategory, onChange }: CategoryFilterProps) {
  return (
    <div>
      <label className="text-sm font-semibold text-ink" htmlFor="category-filter">
        Category
      </label>
      <select
        id="category-filter"
        className="mt-2 h-10 w-full rounded-md border border-line bg-white px-3 text-sm text-ink outline-none transition focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
        value={selectedCategory ?? ""}
        onChange={(event) => onChange(event.target.value || undefined)}
      >
        <option value="">All categories</option>
        {categories.map((category) => (
          <option key={category.slug} value={category.slug}>
            {category.name}
          </option>
        ))}
      </select>
    </div>
  );
}
