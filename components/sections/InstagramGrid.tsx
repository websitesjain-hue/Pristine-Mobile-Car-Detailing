"use client";

import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { siteData } from "@/data/siteData";

const tiles = [
  {
    src: "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1000&q=80",
    likes: 1820,
    comments: 47
  },
  {
    src: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1000&q=80",
    likes: 2410,
    comments: 62
  },
  {
    src: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80",
    likes: 1340,
    comments: 28
  },
  {
    src: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=80",
    likes: 988,
    comments: 19
  },
  {
    src: "https://images.unsplash.com/photo-1611016186353-9af58c69a533?auto=format&fit=crop&w=1000&q=80",
    likes: 3120,
    comments: 84
  },
  {
    src: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1000&q=80",
    likes: 1670,
    comments: 36
  }
];

export function InstagramGrid() {
  return (
    <section className="bg-void-black py-20 md:py-32">
      <Container>
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Badge variant="mono">[ THE FEED ]</Badge>
            <h2 className="mt-4 font-display text-4xl uppercase tracking-tight md:text-6xl">
              Latest from the studio.
            </h2>
          </div>
          <a
            href={`https://instagram.com/${siteData.instagram.replace("@", "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-cream/80 transition-colors hover:text-acid-green"
          >
            Follow {siteData.instagram} →
          </a>
        </div>

        <div className="grid grid-cols-2 gap-px bg-border md:grid-cols-3">
          {tiles.map((tile, i) => (
            <a
              key={i}
              href={`https://instagram.com/${siteData.instagram.replace("@", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden bg-tile"
            >
              <img
                src={tile.src}
                alt={`Instagram post ${i + 1}`}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-void-black/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="flex items-center gap-6 font-mono text-xs uppercase tracking-[0.2em] text-cream">
                  <span className="flex items-center gap-2">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 21s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 11c0 5.65-7 10-7 10z" />
                    </svg>
                    {tile.likes.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-2">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                    {tile.comments}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
