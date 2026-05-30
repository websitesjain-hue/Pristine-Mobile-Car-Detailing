"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteData } from "@/data/siteData";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <nav
        className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
          scrolled
            ? "bg-[#0F0F0F] border-b border-border"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-container items-center justify-between px-5 py-4 md:px-8 md:py-5">
          <a
            href="/"
            className="font-display text-xl uppercase tracking-tight text-cream"
          >
            {siteData.businessName}
            <span className="text-acid-green">.</span>
          </a>
          <ul className="hidden items-center gap-8 md:flex">
            {siteData.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-mono text-[11px] uppercase tracking-[0.2em] text-cream/80 transition-colors hover:text-acid-green"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="hidden md:block">
            <a href="/booking">
              <Button variant="primary" size="md">
                Book a slot
              </Button>
            </a>
          </div>
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="flex h-10 w-10 items-center justify-center md:hidden"
          >
            <div className="flex flex-col gap-1.5">
              <span className="block h-px w-6 bg-cream" />
              <span className="block h-px w-6 bg-cream" />
            </div>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-void-black md:hidden"
          >
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between px-5 py-4">
                <span className="font-display text-xl uppercase tracking-tight text-cream">
                  {siteData.businessName}
                  <span className="text-acid-green">.</span>
                </span>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="flex h-10 w-10 items-center justify-center text-cream"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M1 1L19 19M19 1L1 19"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                </button>
              </div>
              <motion.ul
                initial="hidden"
                animate="visible"
                variants={{
                  visible: {
                    transition: { staggerChildren: 0.08, delayChildren: 0.15 }
                  }
                }}
                className="flex flex-1 flex-col justify-center gap-2 px-8"
              >
                {siteData.navLinks.map((link) => (
                  <motion.li
                    key={link.href}
                    variants={{
                      hidden: { opacity: 0, x: 40 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: {
                          duration: 0.6,
                          ease: [0.16, 1, 0.3, 1]
                        }
                      }
                    }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block font-display text-5xl uppercase tracking-tight text-cream transition-colors hover:text-acid-green"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
              <div className="border-t border-border px-8 py-6 font-mono text-[11px] uppercase tracking-[0.2em] text-smoke">
                <p>{siteData.phone}</p>
                <p>{siteData.email}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
