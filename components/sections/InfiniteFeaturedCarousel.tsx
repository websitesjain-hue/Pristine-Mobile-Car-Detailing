"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useAnimationFrame, useMotionValue } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { featuredServices } from "@/data/servicesData";

const CARD_WIDTH = 340;
const GAP = 24;
const STEP = CARD_WIDTH + GAP;
const SPEED = 60;

interface InfiniteFeaturedCarouselProps {
  eyebrow?: string;
  title?: React.ReactNode;
}

export function InfiniteFeaturedCarousel({
  eyebrow = "[ FEATURED SERVICES ]",
  title
}: InfiniteFeaturedCarouselProps = {}) {
  const items = [...featuredServices, ...featuredServices, ...featuredServices];
  const setLength = featuredServices.length;
  const setWidth = setLength * STEP;

  const x = useMotionValue(-setWidth);
  const [paused, setPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const dragging = useRef(false);
  const dragDistance = useRef(0);
  const animating = useRef(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  // Wrap value into (-2w, 0] using a single modulo — survives large jumps
  function normalise(value: number, w: number) {
    let r = value % w;
    if (r > 0) r -= w;
    // r is now in (-w, 0]; shift into (-2w, -w] so we stay in the middle band
    return r - w;
  }

  function syncActiveFromX() {
    const localOffset = -normalise(x.get(), setWidth) - setWidth;
    const idx =
      (((Math.round(localOffset / STEP) % setLength) + setLength) % setLength);
    setActiveIndex(idx);
  }

  useAnimationFrame((_, delta) => {
    if (paused || dragging.current || animating.current) return;
    const next = x.get() - (SPEED * delta) / 1000;
    x.set(normalise(next, setWidth));
    syncActiveFromX();
  });

  // Wheel + trackpad — horizontal trackpad swipes register as deltaX,
  // vertical wheel is translated to horizontal too.
  useEffect(() => {
    const node = scrollRef.current;
    if (!node) return;
    const onWheel = (e: WheelEvent) => {
      const horiz = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(horiz) < 0.5) return;
      e.preventDefault();
      animating.current = false;
      x.set(normalise(x.get() - horiz, setWidth));
      syncActiveFromX();
    };
    node.addEventListener("wheel", onWheel, { passive: false });
    return () => node.removeEventListener("wheel", onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const focusCard = (i: number) => {
    animating.current = true;
    const idxInSet = ((i % setLength) + setLength) % setLength;
    setActiveIndex(idxInSet);
    // Canonical target for this card (one position within the centre band)
    const base = -(idxInSet * STEP) - setWidth;
    // Pick the equivalent target closest to current x to minimise animation distance
    const currentX = x.get();
    const k = Math.round((currentX - base) / setWidth);
    const target = base + k * setWidth;
    animate(x, target, {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1],
      onComplete: () => {
        x.set(normalise(x.get(), setWidth));
        animating.current = false;
      }
    });
  };

  return (
    <section
      className="overflow-hidden bg-void-black py-24 md:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Container>
        <div className="mb-12 flex items-end justify-between">
          <div>
            <span className="mono-label-bright">{eyebrow}</span>
            <h2
              className="mt-4 font-display font-black uppercase text-cream"
              style={{
                fontSize: "clamp(36px, 6vw, 80px)",
                lineHeight: 0.9,
                letterSpacing: "-0.02em"
              }}
            >
              {title ?? (
                <>
                  Studio bookings
                  <br />
                  in rotation.
                </>
              )}
            </h2>
          </div>
          <p className="mono-label hidden md:block">
            [ SCROLL · DRAG · CLICK ]
          </p>
        </div>
      </Container>

      <motion.div
        ref={scrollRef}
        drag="x"
        dragMomentum
        dragElastic={0.05}
        style={{ x, touchAction: "pan-y" }}
        onDragStart={() => {
          dragging.current = true;
          dragDistance.current = 0;
          animating.current = false;
        }}
        onDrag={(_, info) => {
          dragDistance.current = Math.max(
            dragDistance.current,
            Math.abs(info.offset.x)
          );
        }}
        onDragEnd={() => {
          dragging.current = false;
          x.set(normalise(x.get(), setWidth));
          syncActiveFromX();
        }}
        className="flex cursor-grab gap-6 active:cursor-grabbing"
      >
        {items.map((service, i) => {
          const idxInSet = i % setLength;
          const isActive = idxInSet === activeIndex;
          return (
            <motion.article
              key={`${service.id}-${i}`}
              role="button"
              tabIndex={0}
              aria-label={`Focus ${service.name}`}
              aria-pressed={isActive}
              onClick={() => {
                if (dragDistance.current > 6) return;
                focusCard(i);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  focusCard(i);
                }
              }}
              animate={{
                scale: isActive ? 1 : 0.92,
                opacity: isActive ? 1 : 0.55
              }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{ width: `${CARD_WIDTH}px`, flexShrink: 0 }}
              className="cursor-pointer select-none overflow-hidden border border-border bg-tile focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acid-green focus-visible:ring-offset-2 focus-visible:ring-offset-void-black"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src={service.image}
                  alt={service.name}
                  draggable={false}
                  loading="lazy"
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
              <div className="p-7">
                <p className="mono-label">{service.category}</p>
                <h3
                  className="mt-3 font-display font-extrabold uppercase text-cream"
                  style={{
                    fontSize: "clamp(24px, 2.4vw, 32px)",
                    lineHeight: 0.9
                  }}
                >
                  {service.name}
                </h3>
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
}
