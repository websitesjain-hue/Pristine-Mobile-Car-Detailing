export type ServiceCategory =
  | "Exterior Detail"
  | "Interior Detail"
  | "Full Detail"
  | "Paint Correction"
  | "Ceramic Coating"
  | "Maintenance Wash";

export type ServiceTag = "[ MOST POPULAR ]" | "[ PREMIUM ]" | "[ NEW ]";

export interface ServiceItem {
  id: string;
  slug: string;
  category: ServiceCategory;
  name: string;
  shortDescription: string;
  description: string;
  durationHours: number;
  startingPrice: number;
  priceUnit: "AUD" | "USD";
  inclusions: string[];
  image: string;
  featured?: boolean;
  tag?: ServiceTag;
}

export const servicesData: ServiceItem[] = [
  {
    id: "ext-001",
    slug: "express-exterior",
    category: "Exterior Detail",
    name: "Express Exterior",
    shortDescription: "Two-bucket hand wash with foam pre-soak and decon rinse.",
    description:
      "A studio-grade exterior reset. Foam cannon pre-soak, two-bucket contact wash, wheels and arches degreased, and a soft microfiber dry. Built for cars that need a clean baseline without correction.",
    durationHours: 2,
    startingPrice: 149,
    priceUnit: "AUD",
    inclusions: [
      "Foam pre-soak and contact wash",
      "Wheel face and barrel clean",
      "Tar and iron spot removal",
      "Tyre dressing and trim refresh"
    ],
    image:
      "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "ext-002",
    slug: "signature-exterior",
    category: "Exterior Detail",
    name: "Signature Exterior",
    shortDescription:
      "Decon wash, clay treatment, and a hand-applied spray sealant.",
    description:
      "The full exterior protocol. Multi-stage decontamination, fine clay bar pass, and a six-month spray sealant for slick, beading paint. Wheels are removed from the contact line and treated face-and-barrel.",
    durationHours: 4,
    startingPrice: 289,
    priceUnit: "AUD",
    inclusions: [
      "Iron, tar, and fallout decon",
      "Fine clay bar treatment",
      "6-month spray sealant",
      "Door jambs and fuel cap",
      "Glass coating on windscreen"
    ],
    image:
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=1600&q=80",
    featured: true,
    tag: "[ MOST POPULAR ]"
  },
  {
    id: "int-001",
    slug: "express-interior",
    category: "Interior Detail",
    name: "Express Interior",
    shortDescription:
      "Vacuum, surface wipe-down, and glass for a quick cabin reset.",
    description:
      "A fast, focused interior reset. Carpets and mats vacuumed, dash and console wiped, glass clarified inside and out. Designed as a between-detail tune-up.",
    durationHours: 1.5,
    startingPrice: 129,
    priceUnit: "AUD",
    inclusions: [
      "Full interior vacuum",
      "Dash and console wipe down",
      "Door cards and sills",
      "Interior and exterior glass"
    ],
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "int-002",
    slug: "deep-interior",
    category: "Interior Detail",
    name: "Deep Interior",
    shortDescription:
      "Steam, extract, and leather treatment. Built for daily-driven cabins.",
    description:
      "A full reset for high-use interiors. Hot-water extraction on carpets and seats, steam on vents and stitch lines, pH-balanced leather clean and condition. Every cavity addressed, every panel finished.",
    durationHours: 5,
    startingPrice: 349,
    priceUnit: "AUD",
    inclusions: [
      "Steam clean of vents, switches, stitch lines",
      "Hot-water extraction on fabrics",
      "Leather clean and condition",
      "Headliner spot treatment",
      "Pet hair and odour neutralisation"
    ],
    image:
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1600&q=80",
    featured: true,
    tag: "[ MOST POPULAR ]"
  },
  {
    id: "full-001",
    slug: "full-detail",
    category: "Full Detail",
    name: "Full Detail",
    shortDescription:
      "Inside and out. Signature exterior paired with deep interior.",
    description:
      "Our most-booked full service. Combines the Signature Exterior with the Deep Interior, delivered over a single day in-studio. Returned with sealant on paint, conditioned leather, and clarified glass.",
    durationHours: 8,
    startingPrice: 549,
    priceUnit: "AUD",
    inclusions: [
      "Signature exterior decon and sealant",
      "Deep interior extract and steam",
      "Engine bay light dress",
      "Final inspection under studio lighting"
    ],
    image:
      "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=1600&q=80",
    featured: true,
    tag: "[ PREMIUM ]"
  },
  {
    id: "full-002",
    slug: "concours-prep",
    category: "Full Detail",
    name: "Concours Prep",
    shortDescription:
      "Multi-day prep for shows, photoshoots, and private sales.",
    description:
      "Built for the car you intend to be photographed. A multi-day stripped-back service: hand polish refinement, panel-by-panel inspection under multiple light temperatures, engine bay and underbody attention.",
    durationHours: 24,
    startingPrice: 1490,
    priceUnit: "AUD",
    inclusions: [
      "Two-day in-studio booking",
      "Single-stage hand polish refinement",
      "Engine bay detail",
      "Wheel-off underbody clean",
      "On-site delivery to event or studio"
    ],
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
    tag: "[ PREMIUM ]",
    featured: true
  },
  {
    id: "pc-001",
    slug: "single-stage-correction",
    category: "Paint Correction",
    name: "Single-Stage Correction",
    shortDescription:
      "One-stage machine polish. Removes 60–70% of light defects.",
    description:
      "A measured one-stage compound and polish, machine-applied. Removes swirl marks, wash marring, and light oxidation. Ideal for daily drivers being prepared for sealant or coating.",
    durationHours: 6,
    startingPrice: 690,
    priceUnit: "AUD",
    inclusions: [
      "Paint thickness gauge mapping",
      "Single-stage machine polish",
      "Panel wipe with IPA",
      "Spray sealant top-up"
    ],
    image:
      "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "pc-002",
    slug: "two-stage-correction",
    category: "Paint Correction",
    name: "Two-Stage Correction",
    shortDescription:
      "Compound and refine. 85–95% defect removal across all panels.",
    description:
      "A measured two-stage correction: cutting compound followed by a refining polish. Inspection under three lighting temperatures. Pairs naturally with a ceramic coating booking.",
    durationHours: 12,
    startingPrice: 1290,
    priceUnit: "AUD",
    inclusions: [
      "Cut and refine across all panels",
      "Tape-off of trims and badges",
      "Three-light inspection",
      "Pre-coating panel wipe"
    ],
    image:
      "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=1600&q=80",
    featured: true,
    tag: "[ PREMIUM ]"
  },
  {
    id: "cc-001",
    slug: "ceramic-3yr",
    category: "Ceramic Coating",
    name: "Ceramic Coating — 3 Year",
    shortDescription:
      "Professional 9H ceramic, three-year warranty, hand-applied.",
    description:
      "A three-year professional ceramic coating layered over a corrected surface. Adds chemical resistance, hydrophobic behaviour, and a hardened gloss. Includes coating on wheels and glass on request.",
    durationHours: 16,
    startingPrice: 1490,
    priceUnit: "AUD",
    inclusions: [
      "Single-stage correction prep",
      "9H ceramic on paint",
      "Glass coating on windscreen",
      "Wheel face coating",
      "3-year warranty"
    ],
    image:
      "https://images.unsplash.com/photo-1611016186353-9af58c69a533?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "cc-002",
    slug: "ceramic-7yr",
    category: "Ceramic Coating",
    name: "Ceramic Coating — 7 Year",
    shortDescription:
      "Two-stage corrected, multi-layer ceramic with seven-year warranty.",
    description:
      "The long-form ceramic program. Two-stage correction, two layers of ceramic over paint, plus dedicated coatings for glass, wheels, and trim. The slickest, longest-living finish we offer.",
    durationHours: 28,
    startingPrice: 2890,
    priceUnit: "AUD",
    inclusions: [
      "Two-stage correction prep",
      "Two layers of 9H ceramic",
      "Glass coating front and rear",
      "Wheel face and barrel coating",
      "Trim coating",
      "7-year warranty with annual inspection"
    ],
    image:
      "https://images.unsplash.com/photo-1485463611174-f302f6a5c1c9?auto=format&fit=crop&w=1600&q=80",
    featured: true,
    tag: "[ PREMIUM ]"
  },
  {
    id: "mw-001",
    slug: "maintenance-wash",
    category: "Maintenance Wash",
    name: "Maintenance Wash",
    shortDescription:
      "Designed for coated cars. Foam, contact wash, ceramic boost.",
    description:
      "A purpose-built wash for coated vehicles. Uses pH-neutral wash media, ceramic-boost rinse, and microfiber dry. Keeps your warranty current and your hydrophobics fresh.",
    durationHours: 1.5,
    startingPrice: 119,
    priceUnit: "AUD",
    inclusions: [
      "Foam pre-soak",
      "pH-neutral contact wash",
      "Ceramic-boost rinse",
      "Tyre dressing"
    ],
    image:
      "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=1600&q=80"
  },
  {
    id: "mw-002",
    slug: "maintenance-plus",
    category: "Maintenance Wash",
    name: "Maintenance Plus",
    shortDescription:
      "Maintenance wash with interior vacuum and quick-clarify glass.",
    description:
      "Pairs the maintenance wash with a brief interior reset: vacuum, glass, and surface wipe. The fastest way to keep a finished car looking finished.",
    durationHours: 2.5,
    startingPrice: 189,
    priceUnit: "AUD",
    inclusions: [
      "Maintenance exterior wash",
      "Interior vacuum",
      "Interior glass clarify",
      "Dash and console wipe"
    ],
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1600&q=80"
  }
];

export const serviceCategories: ServiceCategory[] = [
  "Exterior Detail",
  "Interior Detail",
  "Full Detail",
  "Paint Correction",
  "Ceramic Coating",
  "Maintenance Wash"
];

export const featuredServices = servicesData.filter((s) => s.featured);
