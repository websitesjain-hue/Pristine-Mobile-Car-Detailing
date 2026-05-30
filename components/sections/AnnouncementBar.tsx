"use client";

import { useEffect, useState } from "react";

const messages = [
  "[ NOW BOOKING ] — June ceramic coating slots are open. Two-day turnaround.",
  "[ STUDIO HOURS ] — Tue–Sat, 8am to 6pm. Sunday by appointment only.",
  "[ FREE INSPECTION ] — Pre-coating paint mapping included with every quote."
];

const STORAGE_KEY = "pd:announcement-dismissed";

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);
  const [index, setIndex] = useState(0);
  const [fadeIn, setFadeIn] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined") {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "1") setDismissed(true);
    }
  }, []);

  useEffect(() => {
    if (dismissed) return;
    const interval = setInterval(() => {
      setFadeIn(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % messages.length);
        setFadeIn(true);
      }, 350);
    }, 4000);
    return () => clearInterval(interval);
  }, [dismissed]);

  if (!mounted || dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, "1");
    }
  };

  return (
    <div className="relative z-50 bg-acid-green text-void-black">
      <div className="mx-auto flex max-w-container items-center justify-between px-5 py-2.5 md:px-8">
        <div className="flex-1 overflow-hidden">
          <p
            key={index}
            className={`font-mono text-[11px] uppercase tracking-[0.18em] transition-opacity duration-300 ease-out ${
              fadeIn ? "opacity-100" : "opacity-0"
            }`}
          >
            {messages[index]}
          </p>
        </div>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss announcement"
          className="ml-4 flex h-6 w-6 shrink-0 items-center justify-center text-void-black/80 transition-colors hover:text-void-black"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M1 1L13 13M13 1L1 13"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
