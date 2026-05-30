import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  children: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  children,
  align = "left",
  className
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-[1000px]", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <span className="mono-label-bright">{eyebrow}</span>}
      <h2
        className="mt-6 font-display font-black uppercase text-cream"
        style={{
          fontSize: "clamp(36px, 7vw, 96px)",
          lineHeight: 0.9,
          letterSpacing: "-0.02em"
        }}
      >
        {children}
      </h2>
    </div>
  );
}

export function PageHeadline({
  children,
  className
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h1
      className={cn("font-display font-black uppercase text-cream", className)}
      style={{
        fontSize: "clamp(64px, 12vw, 180px)",
        lineHeight: 0.88,
        letterSpacing: "-0.025em"
      }}
    >
      {children}
    </h1>
  );
}
