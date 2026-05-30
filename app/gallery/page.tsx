"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { PageHeadline } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

type GalleryCategory = "All" | "Exterior" | "Interior" | "Correction" | "Ceramic";

interface GalleryItem {
  id: string;
  vehicle: string;
  service: string;
  category: Exclude<GalleryCategory, "All">;
  image: string;
}

const items: GalleryItem[] = [
  {
    id: "g-01",
    vehicle: "Porsche 911 Turbo S",
    service: "Two-Stage Correction · 7-Year Ceramic",
    category: "Ceramic",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "g-02",
    vehicle: "Range Rover Sport",
    service: "Deep Interior",
    category: "Interior",
    image:
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "g-03",
    vehicle: "Mercedes-AMG GT",
    service: "Concours Prep",
    category: "Exterior",
    image:
      "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "g-04",
    vehicle: "BMW M3 Competition",
    service: "Two-Stage Correction",
    category: "Correction",
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "g-05",
    vehicle: "Audi RS6 Avant",
    service: "Full Detail",
    category: "Exterior",
    image:
      "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "g-06",
    vehicle: "Tesla Model 3",
    service: "Ceramic Coating — 3 Year",
    category: "Ceramic",
    image:
      "https://images.unsplash.com/photo-1611016186353-9af58c69a533?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "g-07",
    vehicle: "Lexus LC 500",
    service: "Signature Exterior",
    category: "Exterior",
    image:
      "https://images.unsplash.com/photo-1485463611174-f302f6a5c1c9?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "g-08",
    vehicle: "Land Cruiser 300",
    service: "Maintenance Plus",
    category: "Exterior",
    image:
      "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "g-09",
    vehicle: "Porsche Panamera Turbo",
    service: "Paint Correction",
    category: "Correction",
    image:
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "g-10",
    vehicle: "Mercedes-Benz CLS",
    service: "Deep Interior",
    category: "Interior",
    image:
      "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "g-11",
    vehicle: "Audi Q5 SUV",
    service: "Two-Stage Correction",
    category: "Correction",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "g-12",
    vehicle: "Range Rover Velar",
    service: "7-Year Ceramic",
    category: "Ceramic",
    image:
      "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1600&q=80"
  }
];

const categories: GalleryCategory[] = [
  "All",
  "Exterior",
  "Interior",
  "Correction",
  "Ceramic"
];

export default function GalleryPage() {
  const [filter, setFilter] = useState<GalleryCategory>("All");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const filtered =
    filter === "All" ? items : items.filter((i) => i.category === filter);

  return (
    <main className="bg-void-black">
      <section className="pt-24 md:pt-32 pb-12">
        <Container>
          <span className="mono-label-bright">[ THE GALLERY ]</span>
          <PageHeadline className="mt-8">
            Studio
            <br />
            <span className="font-thin italic">in frame.</span>
          </PageHeadline>
          <p className="editorial-body mt-10">
            Selected work from the studio floor — paint, leather, glass.
            Every car photographed under controlled studio lighting at the
            handover.
          </p>
        </Container>
      </section>

      <section className="pb-12">
        <Container>
          <div className="flex flex-wrap gap-2 border-y border-border py-6">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                className={`px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors ${
                  filter === c
                    ? "bg-acid-green text-void-black"
                    : "border border-border text-cream/80 hover:border-acid-green hover:text-acid-green"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-32 md:pb-48">
        <Container>
          <motion.div layout className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, i) => (
              <motion.button
                key={item.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: (i % 6) * 0.05,
                  ease: [0.16, 1, 0.3, 1]
                }}
                type="button"
                onClick={() => setLightbox(item)}
                aria-label={`Open ${item.vehicle}`}
                className="group relative block aspect-[4/3] w-full overflow-hidden bg-tile text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acid-green focus-visible:ring-offset-2 focus-visible:ring-offset-void-black"
              >
                <img
                  src={item.image}
                  alt={item.vehicle}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void-black/85 via-void-black/0 to-void-black/0" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="mono-label-bright">{item.category.toUpperCase()}</p>
                  <h3
                    className="mt-3 font-display font-extrabold uppercase text-cream"
                    style={{ fontSize: "clamp(20px, 2vw, 28px)", lineHeight: 0.95 }}
                  >
                    {item.vehicle}
                  </h3>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-cream/65">
                    {item.service}
                  </p>
                </div>
              </motion.button>
            ))}
          </motion.div>

          <div className="mt-20 flex flex-col items-start justify-between gap-6 border border-border bg-tile p-8 md:flex-row md:items-center md:p-12">
            <div>
              <p className="mono-label-bright">[ READY FOR A BOOKING ]</p>
              <h3
                className="mt-3 font-display font-black uppercase text-cream"
                style={{
                  fontSize: "clamp(28px, 3.5vw, 48px)",
                  lineHeight: 0.95,
                  letterSpacing: "-0.02em"
                }}
              >
                Bring us the next one.
              </h3>
            </div>
            <a href="/booking">
              <Button variant="primary" size="lg">
                Book a slot →
              </Button>
            </a>
          </div>
        </Container>
      </section>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-void-black/95 p-4 md:p-8"
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              aria-label="Close gallery"
              onClick={() => setLightbox(null)}
              className="absolute right-6 top-6 z-10 flex h-12 w-12 items-center justify-center border border-border text-cream transition-colors hover:border-acid-green hover:text-acid-green"
            >
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M1 1L19 19M19 1L1 19" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-[1200px] overflow-hidden border border-border bg-tile"
            >
              <div className="relative aspect-[16/10] w-full">
                <img
                  src={lightbox.image}
                  alt={lightbox.vehicle}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="border-t border-border bg-void-black p-8">
                <p className="mono-label-bright">{lightbox.category.toUpperCase()}</p>
                <h3
                  className="mt-4 font-display font-black uppercase text-cream"
                  style={{
                    fontSize: "clamp(28px, 3.4vw, 48px)",
                    lineHeight: 0.95,
                    letterSpacing: "-0.02em"
                  }}
                >
                  {lightbox.vehicle}
                </h3>
                <p className="mt-3 mono-label">{lightbox.service}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
