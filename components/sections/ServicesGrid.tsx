"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { servicesData } from "@/data/servicesData";

const previewServices = servicesData.slice(0, 6);

export function ServicesGrid() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="bg-void-black py-20 md:py-32">
      <Container>
        <div className="mb-12 flex items-end justify-between">
          <div>
            <Badge variant="mono">[ THE SERVICES ]</Badge>
            <h2 className="mt-4 font-display text-4xl uppercase tracking-tight md:text-6xl">
              A short menu, deeply considered.
            </h2>
          </div>
          <a
            href="/services"
            className="hidden font-mono text-[11px] uppercase tracking-[0.2em] text-cream/80 transition-colors hover:text-acid-green md:block"
          >
            All services →
          </a>
        </div>

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{
            visible: {
              transition: { staggerChildren: 0.1 }
            }
          }}
          className="grid grid-cols-1 gap-px bg-border sm:grid-cols-2 lg:grid-cols-3"
        >
          {previewServices.map((service) => (
            <motion.article
              key={service.id}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
                }
              }}
              className="group relative flex flex-col bg-void-black p-6"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src={service.image}
                  alt={service.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {service.tag && (
                  <div className="absolute left-3 top-3">
                    <Badge variant="feature">{service.tag}</Badge>
                  </div>
                )}
              </div>
              <div className="mt-5 flex flex-1 flex-col">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-smoke">
                    {service.category}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-acid-green">
                    ${service.startingPrice}+
                  </span>
                </div>
                <h3 className="mt-2 font-display text-2xl uppercase tracking-tight">
                  {service.name}
                </h3>
                <p className="mt-3 flex-1 text-sm text-cream/70">
                  {service.shortDescription}
                </p>
                <div className="mt-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-cream transition-colors group-hover:text-acid-green">
                  View detail
                  <span aria-hidden="true">→</span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
