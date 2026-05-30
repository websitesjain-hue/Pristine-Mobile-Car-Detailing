"use client";

import { Container } from "@/components/ui/Container";
import { siteData, type SpecStat } from "@/data/siteData";
import { useCountUp } from "@/hooks/useCountUp";

function StatCell({ stat }: { stat: SpecStat }) {
  const { ref, value } = useCountUp<HTMLDivElement>({
    end: stat.value,
    duration: 1800
  });

  return (
    <div
      ref={ref}
      className="border-t border-border py-10 md:border-t-0 md:border-l md:px-8 md:py-0 md:first:border-l-0"
    >
      <div className="font-display text-5xl uppercase tracking-tight text-cream md:text-7xl">
        {value.toLocaleString()}
        {stat.suffix ?? ""}
      </div>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-acid-green">
        {stat.label}
      </p>
      <p className="mt-2 text-sm text-smoke">{stat.caption}</p>
    </div>
  );
}

export function SpecStrip() {
  return (
    <section className="border-y border-border bg-tile/40 py-20 md:py-24">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4">
          {siteData.specStats.map((stat) => (
            <StatCell key={stat.label} stat={stat} />
          ))}
        </div>
      </Container>
    </section>
  );
}
