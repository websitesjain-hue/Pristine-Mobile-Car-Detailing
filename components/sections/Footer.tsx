"use client";

import { Container } from "@/components/ui/Container";
import { siteData } from "@/data/siteData";

export function Footer() {
  return (
    <footer className="border-t border-border bg-void-black py-16 md:py-20">
      <Container>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <div>
            <p className="font-display text-2xl uppercase tracking-tight text-cream">
              {siteData.businessName}
              <span className="text-acid-green">.</span>
            </p>
            <p className="mt-4 max-w-sm text-sm text-cream/70">
              {siteData.tagline} A mobile detailing service covering the
              Greater Toronto Area, finishing paint, leather and glass to
              show-car standard.
            </p>
            <div className="mt-6 space-y-2 font-mono text-[11px] uppercase tracking-[0.2em] text-smoke">
              <p>{siteData.phone}</p>
              <p>{siteData.email}</p>
            </div>
            <a
              href={`https://instagram.com/${siteData.instagram.replace("@", "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex font-mono text-[11px] uppercase tracking-[0.2em] text-cream transition-colors hover:text-acid-green"
            >
              Instagram — {siteData.instagram}
            </a>
          </div>

          <div className="md:flex md:justify-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-smoke">
                Navigate
              </p>
              <ul className="mt-4 space-y-3">
                {siteData.navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="font-display text-xl uppercase tracking-tight text-cream transition-colors hover:text-acid-green"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-smoke md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {siteData.businessName}. All rights
            reserved.
          </p>
          <p>{siteData.serviceArea}</p>
        </div>
      </Container>
    </footer>
  );
}
