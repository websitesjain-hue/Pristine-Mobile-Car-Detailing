"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[80vh] items-center overflow-hidden bg-void-black py-32">
      <motion.div
        aria-hidden="true"
        animate={{ backgroundPosition: ["0px 0px", "60px 60px"] }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, #2A2A2A 1px, transparent 1px), linear-gradient(to bottom, #2A2A2A 1px, transparent 1px)",
          backgroundSize: "60px 60px"
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-void-black/40 via-void-black/0 to-void-black" />

      <Container>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          className="relative z-10"
        >
          <motion.span
            variants={fade}
            className="mono-label-bright"
          >
            [ DEAD END ]
          </motion.span>
          <motion.h1
            variants={fade}
            className="mt-8 font-display font-black uppercase text-cream"
            style={{
              fontSize: "clamp(120px, 24vw, 360px)",
              lineHeight: 0.85,
              letterSpacing: "-0.03em"
            }}
          >
            404
          </motion.h1>
          <motion.h2
            variants={fade}
            className="mt-6 font-display font-extrabold uppercase text-cream"
            style={{
              fontSize: "clamp(28px, 4vw, 56px)",
              lineHeight: 0.95,
              letterSpacing: "-0.015em"
            }}
          >
            This page <span className="font-thin italic">isn't on the booking sheet.</span>
          </motion.h2>
          <motion.p variants={fade} className="editorial-body mt-8">
            The link you followed isn't part of the studio. Head back to the
            homepage or jump straight into the booking.
          </motion.p>
          <motion.div variants={fade} className="mt-12 flex flex-wrap gap-4">
            <a href="/">
              <Button variant="primary" size="lg">
                Return home →
              </Button>
            </a>
            <a href="/booking">
              <Button variant="outline" size="lg">
                Book a slot
              </Button>
            </a>
          </motion.div>
        </motion.div>
      </Container>
    </main>
  );
}

const fade = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
  }
};
