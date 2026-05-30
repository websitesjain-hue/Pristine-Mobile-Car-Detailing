"use client";

import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { siteData, type Testimonial } from "@/data/siteData";

function Card({ t }: { t: Testimonial }) {
  return (
    <article className="flex h-full w-[360px] shrink-0 flex-col justify-between border border-border bg-tile p-6 md:w-[440px]">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-acid-green">
          ★ ★ ★ ★ ★
        </p>
        <p className="mt-4 text-sm leading-relaxed text-cream/85 md:text-base">
          &ldquo;{t.quote}&rdquo;
        </p>
      </div>
      <div className="mt-6 border-t border-border pt-4">
        <p className="font-display text-lg uppercase tracking-tight">
          {t.name}
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-smoke">
          {t.vehicle} — {t.location}
        </p>
      </div>
    </article>
  );
}

function MarqueeRow({
  items,
  direction = "left",
  duration = 60
}: {
  items: Testimonial[];
  direction?: "left" | "right";
  duration?: number;
}) {
  const doubled = [...items, ...items];
  const animClass =
    direction === "left" ? "marquee-left" : "marquee-right";

  return (
    <div className="group relative overflow-hidden">
      <div
        className={`flex gap-6 ${animClass}`}
        style={{ animationDuration: `${duration}s` }}
      >
        {doubled.map((t, i) => (
          <Card key={`${t.id}-${i}`} t={t} />
        ))}
      </div>
    </div>
  );
}

export function TestimonialsMarquee() {
  const half = Math.ceil(siteData.testimonials.length / 2);
  const rowA = siteData.testimonials.slice(0, half);
  const rowB = siteData.testimonials.slice(half);

  return (
    <section className="overflow-hidden bg-void-black py-20 md:py-32">
      <Container>
        <div className="mb-12 max-w-2xl">
          <Badge variant="mono">[ THE CLIENTELE ]</Badge>
          <h2 className="mt-4 font-display text-4xl uppercase tracking-tight md:text-6xl">
            What our clients put on the record.
          </h2>
        </div>
      </Container>

      <div className="space-y-6">
        <MarqueeRow items={rowA} direction="left" duration={60} />
        <MarqueeRow items={rowB} direction="right" duration={70} />
      </div>

      <style jsx global>{`
        @keyframes marquee-left {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        .marquee-left {
          width: max-content;
          animation: marquee-left linear infinite;
        }
        .marquee-right {
          width: max-content;
          animation: marquee-right linear infinite;
        }
        .group:hover .marquee-left,
        .group:hover .marquee-right {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
