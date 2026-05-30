"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { PageHeadline, SectionHeading } from "@/components/ui/SectionHeading";

const team = [
  {
    name: "Ifran",
    role: "Owner",
    bio: "Founder of Pristine. Runs every booking across the GTA personally.",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Ren Tomasz",
    role: "Studio lead",
    bio: "Coatings specialist. Gtechniq and Modesta accredited.",
    image:
      "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Sofia Park",
    role: "Interiors",
    bio: "Leather, fabric, and headliner — every cabin reset.",
    image:
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Jules Anand",
    role: "Studio coordinator",
    bio: "Bookings, briefs, and the calendar. The first voice on the line.",
    image:
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=900&q=80"
  }
];

const milestones = [
  {
    year: "2021",
    title: "First studio bay",
    body: "Ifran launches Pristine out of a single van in Toronto. One polisher, one detailer, six clients a month."
  },
  {
    year: "2022",
    title: "Concours judge selection",
    body: "Ifran selected as a national concours judge. Pristine's first ceramic warranty programme begins."
  },
  {
    year: "2023",
    title: "Second + third bays online",
    body: "Studio expansion to three bays with controlled lighting at three colour temperatures."
  },
  {
    year: "2024",
    title: "Modesta partnership",
    body: "Authorised Modesta coating installer. Seven-year warranty programme launched."
  },
  {
    year: "2025",
    title: "Four-bay studio + mobile",
    body: "Pristine expands its mobile fleet across the full Greater Toronto Area."
  }
];

export default function AboutPage() {
  return (
    <main className="bg-void-black">
      <section className="pt-24 md:pt-32 pb-16">
        <Container>
          <span className="mono-label-bright">[ THE STUDIO ]</span>
          <PageHeadline className="mt-8">
            Built by
            <br />
            <span className="font-thin italic">the people who</span>
            <br />
            drive the work.
          </PageHeadline>
        </Container>
      </section>

      <section className="pb-24 md:pb-32">
        <Container>
          <div className="grid grid-cols-1 gap-16 md:grid-cols-12 md:gap-20">
            <div className="md:col-span-5">
              <div className="aspect-[3/4] w-full overflow-hidden border border-border">
                <img
                  src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1400&q=80"
                  alt="Pristine Mobile Car Detailing van"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="md:col-span-7">
              <span className="mono-label-bright">[ THE BRIEF ]</span>
              <h2
                className="mt-6 font-display font-black uppercase text-cream"
                style={{
                  fontSize: "clamp(36px, 5vw, 72px)",
                  lineHeight: 0.9,
                  letterSpacing: "-0.02em"
                }}
              >
                Pristine Mobile
                <br />
                <span className="font-thin italic">opened in 2019.</span>
              </h2>
              <div className="mt-10 space-y-7 text-[18px] font-light leading-[1.7] text-cream/70 md:text-[20px]">
                <p>
                  One room, one polisher, one rule: no walk-ins. Six years
                  later the studio runs four climate-controlled bays, each
                  individually lit for paint inspection at three colour
                  temperatures, with a small team that hasn't grown faster than
                  the standard could keep up with.
                </p>
                <p>
                  Every vehicle is briefed in person, measured with a paint
                  thickness gauge before a polisher comes near it, and
                  photographed at every stage. We don't take more than one full
                  detail per bay per day. We don't outsource a single stage of
                  the work. We don't take payment until you've walked the car
                  under studio lighting and signed off on it yourself.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-tile/20 py-32 md:py-48">
        <Container>
          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-[1100px] text-center"
          >
            <p
              className="font-display italic text-cream"
              style={{
                fontSize: "clamp(36px, 6vw, 88px)",
                lineHeight: 1.05,
                letterSpacing: "-0.01em",
                fontWeight: 300
              }}
            >
              &ldquo;We're not building the biggest detailing service in the GTA.
              We're building the one that photographs the same as it drives.&rdquo;
            </p>
            <footer className="mt-12 mono-label-bright">
              — IFRAN, OWNER
            </footer>
          </motion.blockquote>
        </Container>
      </section>

      <section className="py-24 md:py-32">
        <Container>
          <SectionHeading eyebrow="[ THE TEAM ]">
            Four hands,
            <br />
            <span className="font-thin italic">one studio.</span>
          </SectionHeading>

          <div className="mt-16 grid grid-cols-1 gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <article
                key={member.name}
                className="group bg-void-black p-6"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition-all duration-500 ease-out group-hover:grayscale-0"
                  />
                </div>
                <p className="mt-6 mono-label-bright">{member.role}</p>
                <h3
                  className="mt-3 font-display font-extrabold uppercase text-cream"
                  style={{
                    fontSize: "clamp(22px, 2vw, 28px)",
                    lineHeight: 0.95
                  }}
                >
                  {member.name}
                </h3>
                <p className="mt-3 text-base font-light leading-[1.7] text-cream/65">
                  {member.bio}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-border py-24 md:py-32">
        <Container>
          <SectionHeading eyebrow="[ THE TIMELINE ]">
            Five years
            <br />
            <span className="font-thin italic">on the floor.</span>
          </SectionHeading>

          <ol className="relative mt-20 border-l border-border pl-8 md:pl-16">
            {milestones.map((m, i) => (
              <motion.li
                key={m.year}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.1,
                  ease: [0.16, 1, 0.3, 1]
                }}
                className="relative mb-20 last:mb-0"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 -z-10 -translate-x-1/4 -translate-y-1/3 select-none font-display font-black uppercase text-cream/[0.04]"
                  style={{
                    fontSize: "clamp(120px, 22vw, 320px)",
                    lineHeight: 0.85,
                    letterSpacing: "-0.04em"
                  }}
                >
                  {m.year}
                </span>
                <span className="absolute -left-[41px] top-3 block h-3 w-3 -translate-x-1/2 bg-acid-green md:-left-[65px]" />
                <p className="mono-label-bright">{m.year}</p>
                <h3
                  className="mt-4 font-display font-extrabold uppercase text-cream"
                  style={{
                    fontSize: "clamp(32px, 3.6vw, 56px)",
                    lineHeight: 0.95,
                    letterSpacing: "-0.02em"
                  }}
                >
                  {m.title}
                </h3>
                <p className="mt-5 max-w-[640px] text-base font-light leading-[1.7] text-cream/70 md:text-[18px]">
                  {m.body}
                </p>
              </motion.li>
            ))}
          </ol>
        </Container>
      </section>
    </main>
  );
}
