import { Hero } from "@/components/sections/Hero";
import { InfiniteFeaturedCarousel } from "@/components/sections/InfiniteFeaturedCarousel";
import { SpecStrip } from "@/components/sections/SpecStrip";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { WhoWeAre } from "@/components/sections/WhoWeAre";
import { Process } from "@/components/sections/Process";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { TestimonialsMarquee } from "@/components/sections/TestimonialsMarquee";
import { LocationHours } from "@/components/sections/LocationHours";
import { InstagramGrid } from "@/components/sections/InstagramGrid";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <InfiniteFeaturedCarousel
        eyebrow="[ FEATURED WORK ]"
        title={
          <>
            Most-booked
            <br />
            services.
          </>
        }
      />
      <SpecStrip />
      <ServicesGrid />
      <WhoWeAre />
      <Process />
      <BeforeAfter />
      <TestimonialsMarquee />
      <LocationHours />
      <InstagramGrid />
      <FinalCTA />
    </main>
  );
}
