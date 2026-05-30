"use client";

import { useRef, useState, useCallback } from "react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

interface ComparisonItem {
  id: string;
  vehicle: string;
  service: string;
  before: string;
  after: string;
}

const items: ComparisonItem[] = [
  {
    id: "ba-1",
    vehicle: "Porsche 911 Turbo S",
    service: "Two-Stage Correction · 7-Year Ceramic",
    before:
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1600&q=80",
    after:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "ba-2",
    vehicle: "Range Rover Sport",
    service: "Deep Interior · Leather Recondition",
    before:
      "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1600&q=80",
    after:
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "ba-3",
    vehicle: "Mercedes-AMG GT",
    service: "Concours Prep",
    before:
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1600&q=80",
    after:
      "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1600&q=80"
  }
];

function ComparisonSlider({ item }: { item: ComparisonItem }) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromEvent = useCallback((clientX: number) => {
    const node = containerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    updateFromEvent(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    updateFromEvent(e.clientX);
  };
  const onPointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <div className="group">
      <div
        ref={containerRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative aspect-[16/10] w-full cursor-ew-resize overflow-hidden border border-border bg-tile select-none"
      >
        <img
          src={item.after}
          alt={`${item.vehicle} after`}
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <img
          src={item.before}
          alt={`${item.vehicle} before`}
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        />

        <div className="pointer-events-none absolute left-4 top-4">
          <span className="bg-void-black/70 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-cream">
            Before
          </span>
        </div>
        <div className="pointer-events-none absolute right-4 top-4">
          <span className="bg-acid-green px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-void-black">
            After
          </span>
        </div>

        <div
          className="pointer-events-none absolute inset-y-0 w-px bg-acid-green"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-acid-green bg-void-black">
            <span className="font-mono text-[10px] text-acid-green">⇆</span>
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-baseline justify-between">
        <div>
          <h3 className="font-display text-xl uppercase tracking-tight">
            {item.vehicle}
          </h3>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-smoke">
            {item.service}
          </p>
        </div>
      </div>
    </div>
  );
}

export function BeforeAfter() {
  return (
    <section className="bg-void-black py-20 md:py-32">
      <Container>
        <div className="mb-12 flex items-end justify-between">
          <div>
            <Badge variant="mono">[ BEFORE / AFTER ]</Badge>
            <h2 className="mt-4 font-display text-4xl uppercase tracking-tight md:text-6xl">
              Drag to compare.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <ComparisonSlider key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <a href="/gallery">
            <Button variant="outline" size="lg">
              View the full gallery →
            </Button>
          </a>
        </div>
      </Container>
    </section>
  );
}
