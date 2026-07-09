import { Star } from "lucide-react";
import { clsx } from "clsx";

interface RatingProps {
  value: number;
  compact?: boolean;
}

export function Rating({ value, compact = false }: Readonly<RatingProps>) {
  const rounded = Math.round(value);

  return (
    <div className="flex items-center gap-1" aria-label={`Rated ${value.toFixed(1)} out of 5`}>
      <div className="flex" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            className={clsx(
              compact ? "h-3.5 w-3.5" : "h-4 w-4",
              index < rounded ? "fill-accent-500 text-accent-500" : "fill-slate-200 text-slate-200",
            )}
          />
        ))}
      </div>
      <span className={clsx("font-medium text-slate-700", compact ? "text-xs" : "text-sm")}>
        {value.toFixed(1)}
      </span>
    </div>
  );
}
