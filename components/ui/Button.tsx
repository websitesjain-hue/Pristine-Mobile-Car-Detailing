import { forwardRef, type ButtonHTMLAttributes, type CSSProperties } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "outline" | "ghost";
export type ButtonSize = "md" | "lg" | "xl";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const base =
  "industrial-btn inline-flex items-center justify-center whitespace-nowrap font-display font-bold uppercase tracking-[0.18em] leading-none transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acid-green focus-visible:ring-offset-2 focus-visible:ring-offset-void-black disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<ButtonVariant, { class: string; hover: string }> = {
  primary: {
    class: "bg-acid-green text-void-black hover:text-void-black",
    hover: "#E8E3D5"
  },
  outline: {
    class: "border-2 border-cream text-cream hover:text-void-black",
    hover: "#B5FF2D"
  },
  ghost: { class: "", hover: "" }
};

const sizes: Record<ButtonSize, string> = {
  md: "h-14 px-8 text-[16px]",
  lg: "h-16 px-10 text-[18px] md:text-[20px]",
  xl: "h-[72px] px-12 text-[20px] md:text-[24px]"
};

const ghostClass =
  "ghost-btn group/ghost relative inline-flex items-center justify-center whitespace-nowrap font-display font-bold uppercase tracking-[0.18em] leading-none h-14 px-2 text-[16px] md:text-[18px] text-cream transition-colors duration-300 hover:text-acid-green";

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      className,
      variant = "primary",
      size = "lg",
      type = "button",
      style,
      children,
      ...props
    },
    ref
  ) {
    if (variant === "ghost") {
      return (
        <button ref={ref} type={type} className={cn(ghostClass, className)} {...props}>
          <span className="relative inline-flex items-center gap-2">
            {children}
            <span className="absolute -bottom-1 left-0 block h-[2px] w-full origin-left scale-x-0 bg-acid-green transition-transform duration-500 ease-out group-hover/ghost:scale-x-100" />
          </span>
        </button>
      );
    }

    const v = variants[variant];
    const mergedStyle: CSSProperties = {
      ...(style || {}),
      ["--btn-hover" as unknown as keyof CSSProperties]: v.hover as never
    };

    return (
      <button
        ref={ref}
        type={type}
        style={mergedStyle}
        className={cn(base, v.class, sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);
