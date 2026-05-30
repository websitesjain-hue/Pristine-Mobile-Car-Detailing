"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { siteData } from "@/data/siteData";
import { cinematicSection, staggerContainer, viewportOnce } from "@/lib/motion";

export function Process() {
  return (
    <section className="border-y border-border bg-tile/20 py-20 md:py-32">
      <Container>
        <div className="mb-16 max-w-2xl">
          <Badge variant="mono">[ THE PROCESS ]</Badge>
          <h2 className="mt-4 font-display text-4xl uppercase tracking-tight md:text-6xl">
            Four stages. No surprises.
          </h2>
          <p className="mt-6 text-base text-cream/70">
            Every booking moves through the same protocol — from the brief to
            the handover under studio lighting.
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="grid grid-cols-1 gap-px bg-border md:grid-cols-4"
        >
          {siteData.processSteps.map((step) => (
            <motion.div
              key={step.step}
              variants={cinematicSection}
              className="bg-void-black p-8 md:p-10"
            >
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-acid-green">
                Step / {step.step}
              </p>
              <h3 className="mt-6 font-display text-3xl uppercase tracking-tight md:text-4xl">
                {step.title}
              </h3>
              <p className="mt-4 text-sm text-cream/70">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
