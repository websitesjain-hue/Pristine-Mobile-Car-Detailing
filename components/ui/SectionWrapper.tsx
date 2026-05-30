import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface SectionWrapperProps extends HTMLAttributes<HTMLDivElement> {
  bleed?: boolean;
}

export const SectionWrapper = forwardRef<HTMLDivElement, SectionWrapperProps>(
  function SectionWrapper({ className, bleed = false, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cn(
          "relative w-full",
          bleed ? "py-0" : "py-20 md:py-32",
          "bg-void-black text-cream",
          className
        )}
        {...props}
      />
    );
  }
);
