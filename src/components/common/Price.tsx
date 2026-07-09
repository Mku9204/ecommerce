import { formatCurrency } from "@/lib/utils/formatters";

interface PriceProps {
  value: number;
  size?: "sm" | "lg";
}

export function Price({ value, size = "sm" }: Readonly<PriceProps>) {
  return (
    <span className={size === "lg" ? "text-3xl font-bold text-ink" : "text-lg font-bold text-ink"}>
      {formatCurrency(value)}
    </span>
  );
}
