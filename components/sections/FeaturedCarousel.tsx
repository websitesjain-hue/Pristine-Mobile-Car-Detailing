"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { featuredServices } from "@/data/servicesData";

const AUTO_INTERVAL = 3500;
const CARD_WIDTH = 380;
const GAP = 24;

export function FeaturedCarousel() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const dragState = useRef({ isDown: false, startX: 0, scrollStart: 0, moved: 0 });

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setActiveIndex((i) => (i + 1) % featuredServices.length);
    }, AUTO_INTERVAL);
    return () => clearInterval(interval);
  }, [paused]);

  useEffect(() => {
    const node = scrollRef.current;
    if (!node) return;
    const target = activeIndex * (CARD_WIDTH + GAP);
    node.scrollTo({ left: target, behavior: "smooth" });
  }, [activeIndex]);

  const handleMouseDown = (e: React.MouseEvent) => {
    const node = scrollRef.current;
    if (!node) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX - node.offsetLeft,
      scrollStart: node.scrollLeft,
      moved: 0
    };
    node.style.cursor = "grabbing";
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const node = scrollRef.current;
    if (!node || !dragState.current.isDown) return;
    e.preventDefault();
    const x = e.pageX - node.offsetLeft;
    const walk = x - dragState.current.startX;
    dragState.current.moved = Math.abs(walk);
    node.scrollLeft = dragState.current.scrollStart - walk;
  };

  const endDrag = () => {
    const node = scrollRef.current;
    if (!node) return;
    dragState.current.isDown = false;
    node.style.cursor = "grab";
    const idx = Math.round(node.scrollLeft / (CARD_WIDTH + GAP));
    setActiveIndex(Math.min(Math.max(idx, 0), featuredServices.length - 1));
  };

  return (
    <section
      className="bg-void-black py-20 md:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Container>
        <div className="mb-12 flex items-end justify-between">
          <div>
            <Badge variant="mono">[ FEATURED WORK ]</Badge>
            <h2 className="mt-4 font-display text-4xl uppercase tracking-tight md:text-6xl">
              Most-booked services
            </h2>
          </div>
          <div className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-smoke md:block">
            Drag · {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(featuredServices.length).padStart(2, "0")}
          </div>
        </div>
      </Container>

      <div
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        className="no-scrollbar flex cursor-grab gap-6 overflow-x-auto pl-5 pr-5 md:pl-[max(2rem,calc((100vw-1200px)/2))] md:pr-[max(2rem,calc((100vw-1200px)/2))]"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {featuredServices.map((service, i) => {
          const isActive = i === activeIndex;
          return (
            <motion.article
              key={service.id}
              role="button"
              tabIndex={0}
              aria-label={`Focus ${service.name}`}
              aria-pressed={isActive}
              onClick={() => {
                if (dragState.current.moved > 6) return;
                setActiveIndex(i);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveIndex(i);
                }
              }}
              animate={{ scale: isActive ? 1 : 0.94, opacity: isActive ? 1 : 0.65 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{
                scrollSnapAlign: "start",
                width: `${CARD_WIDTH}px`,
                flexShrink: 0
              }}
              className="cursor-pointer select-none overflow-hidden border border-border bg-tile focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acid-green focus-visible:ring-offset-2 focus-visible:ring-offset-void-black"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src={service.image}
                  alt={service.name}
                  draggable={false}
                  className="h-full w-full object-cover"
                />
                {service.tag && (
                  <div className="absolute left-4 top-4">
                    <Badge variant="feature">{service.tag}</Badge>
                  </div>
                )}
                <div className="absolute bottom-4 right-4">
                  <Badge variant="price">
                    From ${service.startingPrice} {service.priceUnit}
                  </Badge>
                </div>
              </div>
              <div className="p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-smoke">
                  {service.category}
                </p>
                <h3 className="mt-2 font-display text-2xl uppercase tracking-tight">
                  {service.name}
                </h3>
                <p className="mt-3 text-sm text-cream/70">
                  {service.shortDescription}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>

      <Container>
        <div className="mt-10 flex gap-2">
          {featuredServices.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-px w-12 transition-colors ${
                i === activeIndex ? "bg-acid-green" : "bg-border"
              }`}
            />
          ))}
        </div>
      </Container>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
