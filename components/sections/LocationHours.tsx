"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const hours = [
  { day: "Monday", value: "Closed" },
  { day: "Tuesday", value: "08:00 — 18:00" },
  { day: "Wednesday", value: "08:00 — 18:00" },
  { day: "Thursday", value: "08:00 — 19:00" },
  { day: "Friday", value: "08:00 — 19:00" },
  { day: "Saturday", value: "09:00 — 16:00" },
  { day: "Sunday", value: "By appointment" }
];

export function LocationHours() {
  const [todayIndex, setTodayIndex] = useState<number | null>(null);

  useEffect(() => {
    const now = new Date();
    const day = now.getDay();
    const map = [6, 0, 1, 2, 3, 4, 5];
    setTodayIndex(map[day]);
  }, []);

  return (
    <section className="bg-void-black py-20 md:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-12 border border-border md:grid-cols-2">
          <div className="border-b border-border p-8 md:border-b-0 md:border-r md:p-12">
            <Badge variant="mono">[ SERVICE AREA ]</Badge>
            <h2 className="mt-4 font-display text-3xl uppercase tracking-tight md:text-5xl">
              Greater Toronto Area.
            </h2>
            <p className="mt-6 text-cream/75">
              We come to you across the GTA — Toronto, Mississauga, Brampton,
              Vaughan, Markham, Richmond Hill, Oakville and beyond. By
              appointment only — exact arrival window confirmed the day before.
            </p>
            <div className="mt-8 space-y-2 font-mono text-[11px] uppercase tracking-[0.2em] text-smoke">
              <p>Owner — Ifran</p>
              <p>Phone — +1 (437) 215-8836</p>
              <p>Email — studio@pristinemobile.co</p>
            </div>

            <div className="mt-10 aspect-[16/10] w-full overflow-hidden border border-border">
              <img
                src="https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=1600&q=80"
                alt="Pristine Mobile Car Detailing van"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="p-8 md:p-12">
            <Badge variant="mono">[ HOURS ]</Badge>
            <h2 className="mt-4 font-display text-3xl uppercase tracking-tight md:text-5xl">
              This week.
            </h2>

            <ul className="mt-8 divide-y divide-border border-y border-border">
              {hours.map((row, i) => {
                const isToday = i === todayIndex;
                return (
                  <li
                    key={row.day}
                    className={`flex items-center justify-between py-4 transition-colors ${
                      isToday ? "bg-acid-green text-void-black px-4" : ""
                    }`}
                  >
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
                      {row.day}
                      {isToday && (
                        <span className="ml-2 opacity-70">— TODAY</span>
                      )}
                    </span>
                    <span
                      className={`font-display text-xl uppercase tracking-tight ${
                        isToday ? "text-void-black" : "text-cream"
                      }`}
                    >
                      {row.value}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-6 border border-border bg-tile p-8 md:flex-row md:px-12">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-acid-green">
              [ TWO-WEEK WAITLIST ]
            </p>
            <h3 className="mt-2 font-display text-3xl uppercase tracking-tight md:text-4xl">
              Lock in your studio day.
            </h3>
          </div>
          <a href="/booking">
            <Button variant="primary" size="lg">
              [ BOOK NOW ]
            </Button>
          </a>
        </div>
      </Container>
    </section>
  );
}
