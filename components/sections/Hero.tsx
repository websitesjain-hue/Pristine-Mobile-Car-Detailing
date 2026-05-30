"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { siteData } from "@/data/siteData";

const lines = [
  ["Concours-Grade", "Detail."],
  ["Studio-Hour", "Precision."]
];

export function Hero() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.4]);

  return (
    <section
      ref={ref}
      className="relative h-screen w-full overflow-hidden bg-void-black"
    >
      <motion.div
        style={{ y, scale: 1.15 }}
        className="absolute inset-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=2400&q=80')"
          }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-void-black/70 via-void-black/50 to-void-black" />
      <div className="absolute inset-0 bg-void-black/40" />

      <motion.div
        style={{ opacity }}
        className="relative z-10 flex h-full items-end pb-20 md:pb-28"
      >
        <div className="w-full pl-5 pr-5 md:pl-10 lg:pl-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6"
          >
            <Badge variant="outline">[ {siteData.serviceArea} ]</Badge>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: { staggerChildren: 0.08, delayChildren: 0.2 }
              }
            }}
            className="font-display text-[40px] uppercase leading-[0.95] tracking-tight text-cream sm:text-5xl md:text-7xl lg:text-8xl"
          >
            {lines.flat().map((word, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 60, filter: "blur(8px)" },
                  visible: {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] }
                  }
                }}
                className="block"
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.7 }}
            className="mt-8 flex flex-row flex-wrap gap-3"
          >
            <a href="/booking">
              <Button variant="primary">Book a slot</Button>
            </a>
            <a href="/services">
              <Button variant="outline">View services</Button>
            </a>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-cream/60">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-10 w-px bg-cream/40"
          />
        </div>
      </motion.div>
    </section>
  );
}
