"use client";

import { useEffect, useMemo, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";

interface PriceRangeFilterProps {
  minPrice?: number;
  maxPrice?: number;
  onChange: (range: { minPrice?: string; maxPrice?: string }) => void;
}

export function PriceRangeFilter({ minPrice, maxPrice, onChange }: PriceRangeFilterProps) {
  const [minimum, setMinimum] = useState(minPrice === undefined ? "" : String(minPrice));
  const [maximum, setMaximum] = useState(maxPrice === undefined ? "" : String(maxPrice));
  const debouncedMinimum = useDebounce(minimum, 450);
  const debouncedMaximum = useDebounce(maximum, 450);

  useEffect(() => {
    setMinimum(minPrice === undefined ? "" : String(minPrice));
  }, [minPrice]);

  useEffect(() => {
    setMaximum(maxPrice === undefined ? "" : String(maxPrice));
  }, [maxPrice]);

  useEffect(() => {
    onChange({
      minPrice: debouncedMinimum,
      maxPrice: debouncedMaximum,
    });
  }, [debouncedMaximum, debouncedMinimum, onChange]);

  const validationMessage = useMemo(() => {
    const parsedMinimum = Number(minimum);
    const parsedMaximum = Number(maximum);

    if (
      minimum !== "" &&
      maximum !== "" &&
      Number.isFinite(parsedMinimum) &&
      Number.isFinite(parsedMaximum) &&
      parsedMinimum > parsedMaximum
    ) {
      return "Minimum price cannot be greater than maximum price.";
    }

    return undefined;
  }, [maximum, minimum]);

  return (
    <fieldset>
      <legend className="text-sm font-semibold text-ink">Price range</legend>
      <div className="mt-2 grid grid-cols-2 gap-2">
        <label className="text-xs font-medium text-slate-600">
          Min
          <input
            aria-describedby={validationMessage ? "price-range-error" : undefined}
            aria-invalid={Boolean(validationMessage)}
            className="mt-1 h-10 w-full rounded-md border border-line px-3 text-sm outline-none transition focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
            inputMode="decimal"
            min="0"
            onChange={(event) => setMinimum(event.target.value)}
            placeholder="$0"
            type="number"
            value={minimum}
          />
        </label>
        <label className="text-xs font-medium text-slate-600">
          Max
          <input
            aria-describedby={validationMessage ? "price-range-error" : undefined}
            aria-invalid={Boolean(validationMessage)}
            className="mt-1 h-10 w-full rounded-md border border-line px-3 text-sm outline-none transition focus:border-brand-600 focus:ring-2 focus:ring-brand-100"
            inputMode="decimal"
            min="0"
            onChange={(event) => setMaximum(event.target.value)}
            placeholder="$100"
            type="number"
            value={maximum}
          />
        </label>
      </div>
      {validationMessage ? (
        <p className="mt-2 text-sm text-danger" id="price-range-error" role="status">
          {validationMessage}
        </p>
      ) : null}
    </fieldset>
  );
}
