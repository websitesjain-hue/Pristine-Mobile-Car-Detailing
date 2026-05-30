"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { PageHeadline } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { InfiniteFeaturedCarousel } from "@/components/sections/InfiniteFeaturedCarousel";
import {
  servicesData,
  serviceCategories,
  type ServiceCategory,
  type ServiceItem
} from "@/data/servicesData";

type Sort = "featured" | "price-asc" | "price-desc";
const ALL_PILL = "All" as const;

export default function ServicesPage() {
  const params = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | typeof ALL_PILL>(ALL_PILL);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("featured");

  useEffect(() => {
    const cat = params?.get("category");
    if (cat && (serviceCategories as string[]).includes(cat)) {
      setActiveCategory(cat as ServiceCategory);
    }
  }, [params]);

  const filtered = useMemo(() => {
    let list: ServiceItem[] = servicesData;
    if (activeCategory !== ALL_PILL) {
      list = list.filter((s) => s.category === activeCategory);
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.shortDescription.toLowerCase().includes(q)
      );
    }
    list = [...list];
    if (sort === "price-asc") list.sort((a, b) => a.startingPrice - b.startingPrice);
    if (sort === "price-desc") list.sort((a, b) => b.startingPrice - a.startingPrice);
    if (sort === "featured")
      list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    return list;
  }, [activeCategory, query, sort]);

  return (
    <main>
      <section className="bg-void-black pt-24 md:pt-32 pb-12 md:pb-20">
        <Container>
          <span className="mono-label-bright">[ THE FULL MENU ]</span>
          <PageHeadline className="mt-8">
            Services
            <br />
            <span className="font-thin italic">on the floor.</span>
          </PageHeadline>
          <p className="editorial-body mt-10">
            Every service runs through the same studio protocol: brief,
            inspection, climate-controlled bay, photographed at each stage. Pick
            a category below or search by name.
          </p>
        </Container>
      </section>

      <InfiniteFeaturedCarousel />

      <section className="bg-void-black pb-32 md:pb-48">
        <Container>
          <div className="sticky top-0 z-20 -mx-5 mb-12 border-y border-border bg-void-black/95 px-5 py-6 backdrop-blur md:-mx-8 md:px-8">
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap gap-2">
                <Pill
                  active={activeCategory === ALL_PILL}
                  onClick={() => setActiveCategory(ALL_PILL)}
                >
                  All
                </Pill>
                {serviceCategories.map((cat) => (
                  <Pill
                    key={cat}
                    active={activeCategory === cat}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </Pill>
                ))}
              </div>
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="SEARCH SERVICES..."
                  aria-label="Search services"
                  className="w-full max-w-md border border-border bg-transparent px-4 py-3 font-mono text-xs uppercase tracking-[0.2em] text-cream placeholder:text-smoke focus:border-acid-green focus:outline-none"
                />
                <div className="flex items-center gap-3">
                  <span className="mono-label">Sort</span>
                  <SortButton current={sort} value="featured" onClick={() => setSort("featured")}>
                    Featured
                  </SortButton>
                  <SortButton current={sort} value="price-asc" onClick={() => setSort("price-asc")}>
                    Price ↑
                  </SortButton>
                  <SortButton current={sort} value="price-desc" onClick={() => setSort("price-desc")}>
                    Price ↓
                  </SortButton>
                </div>
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="border border-border p-16 text-center">
              <p className="mono-label-bright">[ NO MATCH ]</p>
              <p
                className="mt-4 font-display font-extrabold uppercase text-cream"
                style={{ fontSize: "clamp(24px, 3vw, 40px)", lineHeight: 0.9 }}
              >
                Try a different search or category.
              </p>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((service) => (
                <motion.article
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex h-full flex-col bg-void-black p-7"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {service.tag && (
                      <div className="absolute left-4 top-4">
                        <Badge variant="feature">{service.tag}</Badge>
                      </div>
                    )}
                    <div className="absolute bottom-4 right-4">
                      <Badge variant="price">
                        From ${service.startingPrice}
                      </Badge>
                    </div>
                  </div>
                  <div className="mt-6 flex flex-1 flex-col">
                    <p className="mono-label">{service.category}</p>
                    <h3
                      className="mt-3 font-display font-extrabold uppercase text-cream"
                      style={{
                        fontSize: "clamp(24px, 2.2vw, 32px)",
                        lineHeight: 0.9
                      }}
                    >
                      {service.name}
                    </h3>
                    <p className="mt-4 flex-1 text-base font-light leading-[1.7] text-cream/70">
                      {service.shortDescription}
                    </p>
                    <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                      <span className="mono-label">
                        {service.durationHours}h studio time
                      </span>
                      <Button variant="ghost">Book →</Button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          )}
        </Container>
      </section>
    </main>
  );
}

function Pill({
  active,
  children,
  onClick
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors ${
        active
          ? "bg-acid-green text-void-black"
          : "border border-border text-cream/80 hover:border-acid-green hover:text-acid-green"
      }`}
    >
      {children}
    </button>
  );
}

function SortButton({
  current,
  value,
  onClick,
  children
}: {
  current: Sort;
  value: Sort;
  onClick: () => void;
  children: React.ReactNode;
}) {
  const active = current === value;
  return (
    <button
      type="button"
      onClick={onClick}
      className={`font-mono text-[11px] uppercase tracking-[0.2em] transition-colors ${
        active ? "text-acid-green" : "text-cream/60 hover:text-cream"
      }`}
    >
      {children}
    </button>
  );
}
