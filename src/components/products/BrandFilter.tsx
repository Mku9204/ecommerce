"use client";

interface BrandFilterProps {
  brands: string[];
  selectedBrands: string[];
  onChange: (brands: string[]) => void;
}

export function BrandFilter({ brands, selectedBrands, onChange }: BrandFilterProps) {
  const selected = new Set(selectedBrands);

  const toggleBrand = (brand: string) => {
    const next = selected.has(brand)
      ? selectedBrands.filter((selectedBrand) => selectedBrand !== brand)
      : [...selectedBrands, brand];

    onChange(next);
  };

  return (
    <fieldset>
      <legend className="text-sm font-semibold text-ink">Brand</legend>
      <div className="mt-2 max-h-56 space-y-2 overflow-y-auto pr-1">
        {brands.length === 0 ? (
          <p className="text-sm text-slate-500">No brands available.</p>
        ) : (
          brands.map((brand) => (
            <label
              key={brand}
              className="flex cursor-pointer items-center gap-2 rounded-md px-1 py-1 text-sm text-slate-700 transition hover:bg-brand-50"
            >
              <input
                checked={selected.has(brand)}
                className="h-4 w-4 rounded border-line text-brand-700 focus:ring-brand-600"
                onChange={() => toggleBrand(brand)}
                type="checkbox"
              />
              <span className="min-w-0 truncate">{brand}</span>
            </label>
          ))
        )}
      </div>
    </fieldset>
  );
}
