export interface NavLink {
  label: string;
  href: string;
}

export interface SpecStat {
  label: string;
  value: number;
  suffix?: string;
  caption: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqCategory {
  category: string;
  items: { question: string; answer: string }[];
}

export interface Testimonial {
  id: string;
  name: string;
  vehicle: string;
  service: string;
  location: string;
  quote: string;
  rating: 5;
}

export interface SiteData {
  businessName: string;
  tagline: string;
  serviceArea: string;
  phone: string;
  email: string;
  instagram: string;
  navLinks: NavLink[];
  specStats: SpecStat[];
  processSteps: ProcessStep[];
  faq: FaqCategory[];
  testimonials: Testimonial[];
}

export const siteData: SiteData = {
  businessName: "Pristine Mobile Car Detailing",
  tagline: "Mobile detailing across the GTA.",
  serviceArea: "Greater Toronto Area (GTA)",
  phone: "+1 (437) 215-8836",
  email: "studio@pristinemobile.co",
  instagram: "@pristine.mobile.detailing",
  navLinks: [
    { label: "Services", href: "/services" },
    { label: "Gallery", href: "/gallery" },
    { label: "About", href: "/about" },
    { label: "Find Us", href: "/find-us" },
    { label: "Book", href: "/booking" }
  ],
  specStats: [
    {
      label: "Vehicles finished",
      value: 1840,
      suffix: "+",
      caption: "Since the studio opened in 2019."
    },
    {
      label: "Studio bays",
      value: 4,
      caption: "Climate-controlled, individually lit."
    },
    {
      label: "Average paint correction",
      value: 92,
      suffix: "%",
      caption: "Measured defect removal on two-stage."
    },
    {
      label: "Coating warranty (max)",
      value: 7,
      suffix: " YR",
      caption: "Professional ceramic with annual check."
    }
  ],
  processSteps: [
    {
      step: "01",
      title: "Brief",
      description:
        "Share photos, the use case, and the timeline. We respond inside one business day with a recommendation and a quote."
    },
    {
      step: "02",
      title: "Inspection",
      description:
        "Pre-booking studio visit. Paint thickness measured, panels mapped, interior assessed. Scope is locked before any work begins."
    },
    {
      step: "03",
      title: "Studio Day",
      description:
        "The car spends the day in a climate-controlled bay. Every stage is photographed and timestamped."
    },
    {
      step: "04",
      title: "Handover",
      description:
        "Walkaround under studio lighting. Care guide, coating documentation, and a maintenance schedule delivered with the keys."
    }
  ],
  faq: [
    {
      category: "Bookings",
      items: [
        {
          question: "How far in advance should I book?",
          answer:
            "Maintenance washes can usually slot in inside the week. Full details and coatings typically sit on a two to four week waitlist."
        },
        {
          question: "Do you take a deposit?",
          answer:
            "Yes. Coating and correction bookings hold the bay with a 20% deposit, refundable up to 72 hours before the booking."
        }
      ]
    },
    {
      category: "On the day",
      items: [
        {
          question: "Where is the studio?",
          answer:
            "We come to you. As a mobile service we cover the Greater Toronto Area — exact arrival window is confirmed the day before your booking."
        },
        {
          question: "Can I wait while the car is being detailed?",
          answer:
            "Short services, yes — there is a small lounge. For full details and coatings we recommend dropping off and collecting the next day."
        }
      ]
    },
    {
      category: "Coatings & correction",
      items: [
        {
          question: "Do I need correction before a ceramic coating?",
          answer:
            "Almost always. A coating locks in the surface beneath it — including defects. We won't apply a coating without at least a single-stage correction."
        },
        {
          question: "How long do ceramic coatings actually last?",
          answer:
            "Our 3-year coating is rated to three years with maintenance. The 7-year program requires an annual studio inspection to keep the warranty current."
        }
      ]
    },
    {
      category: "Aftercare",
      items: [
        {
          question: "Can I take my car through an automatic wash?",
          answer:
            "No. Automatic washes will scratch any surface, coated or not. We supply a list of approved hand-wash partners, or you can book a maintenance wash with us."
        },
        {
          question: "What products should I use at home?",
          answer:
            "We hand-fill a small home kit at handover: pH-neutral shampoo, drying towel, and a ceramic-boost spray. Re-orders are available through the studio."
        }
      ]
    }
  ],
  testimonials: [
    {
      id: "t-01",
      name: "Daniel R.",
      vehicle: "Porsche 911 GT3",
      service: "Ceramic Coating — 7 Year",
      location: "Bondi",
      quote:
        "The depth on the paint after the seven-year program is genuinely different from any coating I've had elsewhere. Photographed under three lights, signed off panel by panel. That is what I was paying for.",
      rating: 5
    },
    {
      id: "t-02",
      name: "Priya M.",
      vehicle: "Range Rover Sport",
      service: "Deep Interior",
      location: "Paddington",
      quote:
        "Two dogs, two kids, three years of road trips. They returned it looking like a showroom car. The smell of new leather, no chemical residue. Booked the next slot before I left.",
      rating: 5
    },
    {
      id: "t-03",
      name: "Marcus L.",
      vehicle: "BMW M3 Competition",
      service: "Two-Stage Correction",
      location: "Mosman",
      quote:
        "I am the kind of customer who asks too many questions. They answered every one of them with paint thickness readings and before-and-afters under each lighting temperature. Real professionals.",
      rating: 5
    },
    {
      id: "t-04",
      name: "Anika S.",
      vehicle: "Audi RS6 Avant",
      service: "Full Detail",
      location: "Surry Hills",
      quote:
        "Dropped it off Friday, picked it up Saturday afternoon, and it has not looked this good since I drove it out of the dealership. The handover walkaround is a class act.",
      rating: 5
    },
    {
      id: "t-05",
      name: "James K.",
      vehicle: "Mercedes-AMG GT",
      service: "Concours Prep",
      location: "Double Bay",
      quote:
        "Booked for a private sale viewing. The car photographed better than the dealer's own listing. Sold inside three days. The investment paid for itself.",
      rating: 5
    },
    {
      id: "t-06",
      name: "Sofia D.",
      vehicle: "Tesla Model 3",
      service: "Ceramic Coating — 3 Year",
      location: "Newtown",
      quote:
        "Studio is spotless, the brief was clear, and the price did not change between the quote and the invoice. The water beading still looks like the day I picked it up.",
      rating: 5
    },
    {
      id: "t-07",
      name: "Henry W.",
      vehicle: "Land Cruiser 300",
      service: "Signature Exterior",
      location: "Vaucluse",
      quote:
        "Used as a family truck and a tow rig. They got every bit of tar, every iron speck, and the wheels off the truck looked better than the day I bought it. Going back monthly.",
      rating: 5
    },
    {
      id: "t-08",
      name: "Olivia C.",
      vehicle: "Lexus LC 500",
      service: "Maintenance Plus",
      location: "Balmain",
      quote:
        "I have used three other detailers across the GTA. None of them communicated the way Pristine does. Confirmations, timing windows, photo updates. The detail itself is the best in the city.",
      rating: 5
    }
  ]
};
