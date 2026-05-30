"use client";

import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";

export function WhoWeAre() {
  return (
    <section className="bg-void-black py-20 md:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-20">
          <div className="md:col-span-1">
            <div className="md:sticky md:top-28">
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-border">
                <img
                  src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=80"
                  alt="Detailer working on luxury paintwork"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-smoke">
                [ MOBILE — GREATER TORONTO AREA ]
              </p>
            </div>
          </div>

          <div className="md:col-span-1">
            <Badge variant="mono">[ WHO WE ARE ]</Badge>
            <h2 className="mt-4 font-display text-4xl uppercase tracking-tight md:text-6xl">
              A mobile detailing service built for cars that matter.
            </h2>

            <div className="mt-10 space-y-8 text-base text-cream/75">
              <p>
                Pristine Mobile Car Detailing opened in 2019 with one van, one
                polisher, and a refusal to take walk-ins. Six years later
                Pristine covers the entire Greater Toronto Area, with mobile
                rigs built for paint inspection at three colour temperatures.
              </p>
              <p>
                We are a small team led by owner Ifran. Every car booked is
                briefed in person, mapped with a paint thickness gauge before
                the polisher comes near it, and photographed at every stage.
              </p>
              <p>
                We don't take more than one full detail per van per day. We
                don't outsource any stage of the work. We don't take payment
                until you've walked the car under our lighting and signed off
                on it yourself.
              </p>
              <p>
                What we offer is narrow and deliberate: a small menu, a long
                waitlist, and a finish that will photograph as well as it
                drives.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8 border-t border-border pt-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-acid-green">
                  Owner
                </p>
                <p className="mt-2 font-display text-2xl uppercase tracking-tight">
                  Ifran
                </p>
                <p className="mt-1 text-sm text-smoke">
                  Founder. Runs every booking across the GTA personally.
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-acid-green">
                  Service area
                </p>
                <p className="mt-2 font-display text-2xl uppercase tracking-tight">
                  Greater Toronto Area
                </p>
                <p className="mt-1 text-sm text-smoke">
                  Mobile coverage across the GTA, seven days a week.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
