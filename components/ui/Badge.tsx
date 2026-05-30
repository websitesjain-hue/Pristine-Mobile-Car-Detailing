import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant = "mono" | "price" | "feature" | "outline";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variants: Record<BadgeVariant, string> = {
  mono:
    "font-mono text-[11px] uppercase tracking-[0.18em] text-smoke",
  price:
    "font-mono text-xs uppercase tracking-wider bg-tile text-cream border border-border px-2.5 py-1",
  feature:
    "font-mono text-[10px] uppercase tracking-[0.22em] bg-acid-green text-void-black px-2 py-1",
  outline:
    "font-mono text-[11px] uppercase tracking-[0.2em] border border-border text-cream px-2.5 py-1"
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { className, variant = "mono", ...props },
  ref
) {
  return (
    <span
      ref={ref}
      className={cn("inline-flex items-center", variants[variant], className)}
      {...props}
    />
  );
});
