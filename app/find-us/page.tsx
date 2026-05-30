"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { PageHeadline, SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const ADDRESS = "Mobile service across the Greater Toronto Area (GTA)";

const hours = [
  { day: "Monday", value: "Closed" },
  { day: "Tuesday", value: "08:00 — 18:00" },
  { day: "Wednesday", value: "08:00 — 18:00" },
  { day: "Thursday", value: "08:00 — 19:00" },
  { day: "Friday", value: "08:00 — 19:00" },
  { day: "Saturday", value: "09:00 — 16:00" },
  { day: "Sunday", value: "By appointment" }
];

export default function FindUsPage() {
  const [todayIndex, setTodayIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const now = new Date();
    const day = now.getDay();
    const map = [6, 0, 1, 2, 3, 4, 5];
    setTodayIndex(map[day]);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* noop */
    }
  };

  return (
    <main className="bg-void-black">
      <section className="pt-24 md:pt-32 pb-12">
        <Container>
          <span className="mono-label-bright">[ WHERE WE GO ]</span>
          <PageHeadline className="mt-8">
            Greater
            <br />
            <span className="font-thin italic">Toronto Area.</span>
          </PageHeadline>
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
            <div className="md:col-span-7">
              <div className="aspect-[16/11] w-full overflow-hidden border border-border">
                <iframe
                  title="Pristine Mobile Car Detailing service area"
                  src="https://www.google.com/maps?q=Greater+Toronto+Area&output=embed"
                  className="h-full w-full"
                  style={{ filter: "invert(0.92) hue-rotate(180deg) saturate(0.4) brightness(0.95)" }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="mt-8 border border-border p-7">
                <span className="mono-label-bright">[ SERVICE AREA ]</span>
                <p
                  className="mt-5 font-display font-extrabold uppercase text-cream"
                  style={{
                    fontSize: "clamp(28px, 3.2vw, 44px)",
                    lineHeight: 0.95,
                    letterSpacing: "-0.015em"
                  }}
                >
                  {ADDRESS}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button variant="primary" size="md" onClick={handleCopy}>
                    {copied ? "[ COPIED ]" : "Copy service area"}
                  </Button>
                  <a
                    href="https://maps.google.com/?q=Greater+Toronto+Area"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" size="md">
                      Open in Maps →
                    </Button>
                  </a>
                </div>
              </div>
            </div>

            <div className="md:col-span-5">
              <span className="mono-label-bright">[ HOURS THIS WEEK ]</span>
              <h2
                className="mt-4 font-display font-black uppercase text-cream"
                style={{
                  fontSize: "clamp(36px, 4.5vw, 64px)",
                  lineHeight: 0.9,
                  letterSpacing: "-0.02em"
                }}
              >
                Drop-off
                <br />
                <span className="font-thin italic">windows.</span>
              </h2>
              <ul className="mt-10 divide-y divide-border border-y border-border">
                {hours.map((row, i) => {
                  const isToday = i === todayIndex;
                  return (
                    <li
                      key={row.day}
                      className={`flex items-center justify-between py-5 transition-colors ${
                        isToday ? "bg-acid-green px-4 text-void-black" : ""
                      }`}
                    >
                      <span className="font-mono text-[11px] uppercase tracking-[0.28em]">
                        {row.day}
                        {isToday && (
                          <span className="ml-3 opacity-70">— TODAY</span>
                        )}
                      </span>
                      <span
                        className={`font-display font-extrabold uppercase tracking-tight ${
                          isToday ? "text-void-black" : "text-cream"
                        }`}
                        style={{ fontSize: "clamp(18px, 1.4vw, 24px)" }}
                      >
                        {row.value}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-border py-24 md:py-32">
        <Container>
          <SectionHeading eyebrow="[ ON ARRIVAL ]">
            Getting in,
            <br />
            <span className="font-thin italic">getting around.</span>
          </SectionHeading>

          <div className="mt-16 grid grid-cols-1 gap-px bg-border md:grid-cols-3">
            <InfoBlock
              eyebrow="[ DRIVEWAY ]"
              title="We set up on your driveway"
              body="Our mobile van carries water, power, and lighting. We need roughly two car-lengths of clear space and access to your driveway — no hose or outlet required from you."
            />
            <InfoBlock
              eyebrow="[ CONDOS & UNDERGROUND ]"
              title="Underground and visitor parking"
              body="For condo clients we work in visitor parking or your assigned spot. Send a photo of the bay during booking and we'll confirm ceiling clearance and lighting before the day."
            />
            <InfoBlock
              eyebrow="[ COVERAGE ]"
              title="Full GTA coverage"
              body="We cover Toronto, Mississauga, Brampton, Vaughan, Markham, Richmond Hill, Oakville, Burlington, Pickering, and Ajax. Anything outside that ring, ask — we'll quote travel."
            />
          </div>
        </Container>
      </section>
    </main>
  );
}

function InfoBlock({
  eyebrow,
  title,
  body
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <div className="bg-void-black p-10 md:p-12">
      <span className="mono-label-bright">{eyebrow}</span>
      <h3
        className="mt-6 font-display font-extrabold uppercase text-cream"
        style={{
          fontSize: "clamp(24px, 2.4vw, 32px)",
          lineHeight: 0.95,
          letterSpacing: "-0.015em"
        }}
      >
        {title}
      </h3>
      <p className="mt-6 text-base font-light leading-[1.7] text-cream/70">
        {body}
      </p>
    </div>
  );
}
