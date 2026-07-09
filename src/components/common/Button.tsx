import type { ButtonHTMLAttributes, ReactNode } from "react";
import { clsx } from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
}

const variants = {
  primary: "bg-brand-700 text-white hover:bg-brand-900 focus-visible:ring-brand-600",
  secondary:
    "border border-line bg-white text-ink hover:border-brand-600 hover:text-brand-700 focus-visible:ring-brand-600",
  ghost: "text-brand-700 hover:bg-brand-50 focus-visible:ring-brand-600",
};

export function Button({
  children,
  className,
  variant = "primary",
  type = "button",
  ...props
}: Readonly<ButtonProps>) {
  return (
    <button
      className={clsx(
        "inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        variants[variant],
        className,
      )}
      type={type}
      {...props}
    >
      {children}
    </button>
  );
}
