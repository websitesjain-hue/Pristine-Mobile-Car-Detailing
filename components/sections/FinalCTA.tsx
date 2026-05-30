"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { fadeUp, viewportOnce } from "@/lib/motion";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-void-black py-32 md:py-48">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1485463611174-f302f6a5c1c9?auto=format&fit=crop&w=2400&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-void-black via-void-black/80 to-void-black" />

      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={{
            visible: { transition: { staggerChildren: 0.12 } }
          }}
          className="relative z-10 mx-auto max-w-4xl text-center"
        >
          <motion.div variants={fadeUp}>
            <Badge variant="outline">[ TWO-WEEK WAITLIST ]</Badge>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="mt-6 font-display text-5xl uppercase leading-[0.95] tracking-tight md:text-8xl lg:text-9xl"
          >
            Bring us the
            <br />
            <span className="text-acid-green">car you care about.</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-8 max-w-xl text-base text-cream/70 md:text-lg"
          >
            By appointment, by the day, by the same two hands every time. Lock
            in a studio slot and we'll send you the brief and inspection times
            inside one business day.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-12">
            <a href="/booking">
              <Button variant="primary" size="lg">
                [ BOOK A SLOT ]
              </Button>
            </a>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
