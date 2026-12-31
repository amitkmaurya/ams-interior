export type ProjectCategory =
  | "Residential"
  | "Commercial"
  | "Structural & Facade"
  | "Turnkey";

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  location: string;
  year: string;
  area: string;
  scope: string;
  structuralSystem: string;
  image: string;
  gallery: string[];
  summary: string;
  narrative: string;
  engineeringChallenge: string;
  engineeringSolution: string;
  materials: { name: string; finish: string; swatch: string }[];
  highlights: string[];
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  deliverables: string[];
  metrics: { label: string; value: string }[];
}

export const COMPANY_INFO = {
  name: "AMS Engineer & Interior Work",
  shortName: "AMS",
  tagline: "Architectural Precision. Bespoke Interiors.",
  phone: "+91 99168 28590",
  email: "studio@amsengineerinterior.com",
  address: "No.1, complex, Byrasandra Main Rd, near A to Z supermarket, 1st Block East, Jaya Nagar 1st Block, Jayanagar, Bengaluru, Karnataka 560011, India",
  hours: "Mon – Sat, 09:30 AM – 06:30 PM",
  established: "2011",
};

export const STUDIO_METRICS = [
  { value: "15+", label: "Years of Engineering & Design" },
  { value: "180+", label: "Turnkey Spaces Delivered" },
  { value: "2.4M", label: "Sq. Ft. Engineered & Crafted" },
  { value: "98%", label: "On-Schedule Handover Rate" },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "the-travertine-pavilion",
    index: "01",
    title: "The Travertine Pavilion",
    subtitle: "Double-Height Contemporary Villa & Turnkey Interior",
    category: "Residential",
    location: "DLF Camellias, Gurugram",
    year: "2026",
    area: "6,400 SQ. FT.",
    scope: "Structural Remodeling, Interior Architecture, Custom Millwork & Lighting",
    structuralSystem: "Post-Tensioned Clear-Span Slab & Steel Portal Framing",
    image: "/images/hero-living.jpg",
    gallery: [
      "/images/hero-living.jpg",
      "/images/kitchen-bespoke.jpg",
      "/images/master-suite.jpg",
    ],
    summary:
      "A sunlit double-height sanctuary pairing monolithic Roman travertine, fluted European oak, and concealed structural steel framing for uninterrupted panoramic views.",
    narrative:
      "Conceived as a serene refuge from the city, The Travertine Pavilion began with a bold structural intervention: removing two load-bearing partitions to carve out a soaring 22-foot living volume. Natural light is choreographed across hand-honed stone surfaces, custom boucle upholstery, and warm bronze linear reveals.",
    engineeringChallenge:
      "Achieving a column-free 34-foot living span while integrating concealed acoustic damping, VRF climate ducts, and motorized floor-to-ceiling glazing tracks within a slim ceiling plenum.",
    engineeringSolution:
      "Our structural team engineered a concealed hybrid steel-beam transfer system anchored to perimeter shear cores, paired with a precision-coordinated BIM MEP layout that preserved full ceiling height.",
    materials: [
      { name: "Roman Travertine", finish: "Honed & Unfilled", swatch: "#D8CFC2" },
      { name: "Smoked European Oak", finish: "Fluted Matte", swatch: "#6E543E" },
      { name: "Brushed Bronze", finish: "Satin Patina", swatch: "#B08954" },
      { name: "Belgian Boucle", finish: "Warm Alabaster", swatch: "#EFECE6" },
    ],
    highlights: [
      "Column-free 34-foot double-height living pavilion",
      "Monolithic 18-foot book-matched travertine fireplace",
      "Zero-glare architectural cove and circadian lighting automation",
      "Delivered 2 weeks ahead of the 9-month turnkey schedule",
    ],
    featured: true,
  },
  {
    slug: "cantilever-crest-residence",
    index: "02",
    title: "Cantilever Crest Residence",
    subtitle: "Structural Architecture & Facade Engineering",
    category: "Structural & Facade",
    location: "Vasant Vihar, New Delhi",
    year: "2026",
    area: "8,900 SQ. FT.",
    scope: "Civil & Structural Engineering, Facade Design, Landscape & Lighting",
    structuralSystem: "Reinforced Concrete Cantilever with Tensioned Steel Tie-Backs",
    image: "/images/engineering-structure.jpg",
    gallery: [
      "/images/engineering-structure.jpg",
      "/images/hero-living.jpg",
      "/images/studio-craftsmanship.jpg",
    ],
    summary:
      "Dramatic floating concrete slabs, warm cedar soffits, and an engineered dark basalt reflection court define this private architectural landmark.",
    narrative:
      "Cantilever Crest Residence celebrates structural honesty. Extending 16 feet beyond its primary support line without perimeter columns, the upper volume hovers effortlessly above a tranquil water court, creating a dramatic indoor-outdoor threshold that glows at dusk.",
    engineeringChallenge:
      "Controlling long-term deflection and seismic lateral loads on a 16-foot habitable cantilever in Seismic Zone IV while maintaining razor-thin slab profiles.",
    engineeringSolution:
      "Utilized high-strength M50 architectural concrete reinforced with post-tensioned tendons and concealed structural steel trusses integrated into the upper parapet walls.",
    materials: [
      { name: "Fair-Faced Concrete", finish: "Board-Formed Matte", swatch: "#9A958E" },
      { name: "Western Red Cedar", finish: "Natural Oil Soffit", swatch: "#9B6D47" },
      { name: "Honed Basalt", finish: "Flamed Exterior", swatch: "#2C2B29" },
      { name: "Low-Iron Glazing", finish: "Triple Acoustic", swatch: "#C8D1D3" },
    ],
    highlights: [
      "16-foot column-free architectural cantilever engineered for Seismic Zone IV",
      "Integrated rainwater harvesting & thermal-break facade envelope",
      "Custom dark basalt reflection pool with submerged structural LED washes",
      "Full structural & MEP execution under a single AMS contract",
    ],
    featured: true,
  },
  {
    slug: "meridian-executive-hq",
    index: "03",
    title: "Meridian Executive HQ",
    subtitle: "Architectural Commercial Workspace & Acoustic Engineering",
    category: "Commercial",
    location: "Cyber City, Gurugram",
    year: "2025",
    area: "14,200 SQ. FT.",
    scope: "Turnkey Commercial Interior, Acoustic Engineering, MEP & Brand Architecture",
    structuralSystem: "Modular Steel Partitioning & Suspended Acoustic Baffle Grid",
    image: "/images/commercial-office.jpg",
    gallery: [
      "/images/commercial-office.jpg",
      "/images/studio-craftsmanship.jpg",
      "/images/kitchen-bespoke.jpg",
    ],
    summary:
      "A calm, gallery-like executive headquarters balancing open collaborative lounges with acoustically isolated boardrooms in smoked bronze and warm oak.",
    narrative:
      "Rejecting sterile corporate tropes, Meridian Executive HQ brings hospitality-grade warmth to high-performance commercial architecture. Custom timber slat walls conceal acoustic absorption chambers, while a monolithic carved stone reception desk anchors the arrival gallery.",
    engineeringChallenge:
      "Achieving STC-52 acoustic isolation across glass-fronted executive boardrooms while retrofitting an existing Grade-A commercial floorplate within a strict 120-day lease window.",
    engineeringSolution:
      "Engineered double-glazed laminated acoustic partitions with magnetic drop-seals, decoupled ceiling plenums, and prefabricated off-site millwork modules for rapid zero-defect installation.",
    materials: [
      { name: "Quarter-Sawn Oak", finish: "Acoustic Slat Panel", swatch: "#B5926B" },
      { name: "Smoked Bronze Glass", finish: "Laminated Acoustic", swatch: "#3D352E" },
      { name: "Honed Limestone", finish: "Monolithic Reception", swatch: "#DFD7CA" },
      { name: "Architectural Felt", finish: "Charcoal Backing", swatch: "#242220" },
    ],
    highlights: [
      "STC-52 acoustic rating across all glass executive boardrooms",
      "120-day fast-track turnkey handover with zero punch-list delays",
      "Smart DALI lighting & occupancy-driven HVAC zoning",
      "Custom monolithic stone reception crafted on-site by AMS artisans",
    ],
    featured: true,
  },
  {
    slug: "atelier-monolith-kitchen",
    index: "04",
    title: "Atelier Monolith Residence",
    subtitle: "Bespoke Culinary Architecture & Luxury Turnkey Fit-Out",
    category: "Turnkey",
    location: "Jor Bagh, New Delhi",
    year: "2025",
    area: "4,850 SQ. FT.",
    scope: "Turnkey Interior Design, Custom Cabinetry, Plumbing & Lighting Engineering",
    structuralSystem: "Reinforced Stone Island Subframe & Concealed Pocket Joinery",
    image: "/images/kitchen-bespoke.jpg",
    gallery: [
      "/images/kitchen-bespoke.jpg",
      "/images/master-suite.jpg",
      "/images/hero-living.jpg",
    ],
    summary:
      "A sculptural culinary centerpiece defined by a 14-foot Taj Mahal quartzite island, fluted dark walnut millwork, and pocket-door appliance walls.",
    narrative:
      "Designed for an art-collecting family who loves to entertain, the kitchen transitions seamlessly from a high-performance culinary lab to a warm architectural gallery. Every appliance, ventilation channel, and electrical service disappears cleanly behind precision-milled walnut facades.",
    engineeringChallenge:
      "Supporting a 1.8-ton monolithic natural stone island with an cantilevered dining overhang while routing concealed downdraft exhaust and pressurized water lines through an existing slab.",
    engineeringSolution:
      "Fabricated an internal laser-leveled structural steel chassis anchored beneath the quartzite cladding, paired with micro-slotted silent downdraft ducting.",
    materials: [
      { name: "Taj Mahal Quartzite", finish: "Leathered Monolith", swatch: "#E5DDD0" },
      { name: "American Walnut", finish: "Fluted Satin", swatch: "#4B382A" },
      { name: "Champagne Brass", finish: "Hand-Brushed", swatch: "#C2A170" },
      { name: "Mineral Limewash", finish: "Warm Chalk", swatch: "#F3EFE7" },
    ],
    highlights: [
      "14-foot seamless quartzite island on a concealed steel substructure",
      "Precision German hardware with custom-milled solid walnut fluting",
      "Whisper-quiet integrated downdraft extraction & water filtration",
      "100% bespoke millwork fabricated in AMS partner joinery workshops",
    ],
    featured: true,
  },
  {
    slug: "sanctuary-penthouse-suite",
    index: "05",
    title: "The Alabaster Penthouse",
    subtitle: "Private Master Suite & Tactile Residential Interiors",
    category: "Residential",
    location: "Worli Sea Face, Mumbai",
    year: "2025",
    area: "5,200 SQ. FT.",
    scope: "Luxury Residential Interiors, Limewash Finishes, Custom Furniture & Automation",
    structuralSystem: "Acoustic Floor Underlayment & Concealed Motorized Drapery Coves",
    image: "/images/master-suite.jpg",
    gallery: [
      "/images/master-suite.jpg",
      "/images/hero-living.jpg",
      "/images/kitchen-bespoke.jpg",
    ],
    summary:
      "Tactile hand-troweled limewash walls, warm walnut paneling, and effortless coastal daylight create an ultra-calm private penthouse sanctuary.",
    narrative:
      "Perched high above the Arabian Sea, The Alabaster Penthouse was stripped back to its concrete shell and re-imagined as a quiet study in light, texture, and acoustic stillness. Soft curved transitions and natural linen textiles balance the architectural geometry.",
    engineeringChallenge:
      "Combating coastal humidity, salt-air corrosion on metal finishes, and high-altitude wind noise through expansive panoramic glazing.",
    engineeringSolution:
      "Specified marine-grade PVD brushed brass fittings, breathable mineral lime plasters, dehumidified fresh-air ERV systems, and triple-laminated acoustic glazing.",
    materials: [
      { name: "Mineral Limewash", finish: "Hand-Troweled", swatch: "#EAE4D8" },
      { name: "PVD Brushed Brass", finish: "Marine Grade", swatch: "#B8935E" },
      { name: "Natural Belgian Linen", finish: "Heavy Weave", swatch: "#DDD5C7" },
      { name: "Fluted Walnut", finish: "Natural Wax", swatch: "#5A4231" },
    ],
    highlights: [
      "Marine-grade coastal material engineering for lifelong patina",
      "Integrated KNX scene automation for blinds, climate, and circadian light",
      "Custom low-profile upholstered furniture & hand-loomed wool rugs",
      "Whisper-quiet 26 dBA interior ambient noise floor",
    ],
  },
  {
    slug: "ams-atelier-studio",
    index: "06",
    title: "Veranda Design & Tech Studio",
    subtitle: "Boutique Architectural Office & Turnkey Retrofit",
    category: "Turnkey",
    location: "Indiranagar, Bengaluru",
    year: "2024",
    area: "7,600 SQ. FT.",
    scope: "Structural Retrofit, Turnkey Interior Build, Custom Workstations & Lighting",
    structuralSystem: "Exposed Steel Mezzanine & Concrete Slab Strengthening",
    image: "/images/studio-craftsmanship.jpg",
    gallery: [
      "/images/studio-craftsmanship.jpg",
      "/images/commercial-office.jpg",
      "/images/engineering-structure.jpg",
    ],
    summary:
      "An adaptive reuse structural retrofit transforming an aging commercial warehouse into a luminous, tactile design and engineering studio.",
    narrative:
      "By inserting a slender structural steel mezzanine and opening north-facing skylights, AMS doubled the usable floor area while celebrating the building's raw structural rhythm alongside refined oak drafting tables and curated material libraries.",
    engineeringChallenge:
      "Adding a 2,400 sq. ft. occupied mezzanine deck inside an existing 1990s RCC structure without overloading the original footings.",
    engineeringSolution:
      "Performed non-destructive core testing, micro-piled supplemental steel columns, and engineered a lightweight composite metal-deck mezzanine.",
    materials: [
      { name: "Micro-Topped Concrete", finish: "Satin Seal", swatch: "#CFCAC0" },
      { name: "Natural White Oak", finish: "Raw Matte", swatch: "#C8AE8A" },
      { name: "Blackened Steel", finish: "Waxed Mill Scale", swatch: "#262523" },
      { name: "Travertine Accent", finish: "Honed Slab", swatch: "#DBD2C4" },
    ],
    highlights: [
      "Non-destructive structural audit & composite steel mezzanine addition",
      "North-light architectural skylights reducing daytime lighting load by 62%",
      "Bespoke oak drafting tables and integrated material sample library",
      "Full structural certification and turnkey interior execution",
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "structural-engineering",
    index: "01",
    title: "Structural & Civil Engineering",
    tagline: "Seismic-resilient architecture engineered to the millimeter.",
    description:
      "Great interiors begin with fearless, dependable bones. Our licensed civil and structural engineers design and execute RCC frames, long-span cantilevers, structural steel retrofits, facade systems, and load-bearing renovations with uncompromising safety and code compliance.",
    image: "/images/engineering-structure.jpg",
    deliverables: [
      "Structural analysis, Seismic Zone IV/V design & load calculations",
      "Architectural concrete, post-tensioned slabs & steel portal frames",
      "Structural retrofitting, mezzanines & column-free remodeling",
      "Soil investigation coordination, foundation & waterproofing engineering",
      "Site supervision, QA/QC testing & municipal structural certification",
    ],
    metrics: [
      { label: "Safety Standard", value: "IS & Eurocode" },
      { label: "BIM Coordination", value: "LOD 400" },
    ],
  },
  {
    id: "luxury-residential",
    index: "02",
    title: "Luxury Residential Interiors",
    tagline: "Quietly opulent sanctuaries tailored to how you live.",
    description:
      "From expansive private villas to skyline penthouses, we craft deeply personal interiors rooted in proportion, natural light, and tactile materiality. Every stone vein, timber flute, and brass reveal is detailed in-house and executed by master artisans.",
    image: "/images/hero-living.jpg",
    deliverables: [
      "Spatial planning, 3D photorealistic visualization & material boards",
      "Bespoke kitchens, walk-in wardrobes & custom architectural millwork",
      "Natural stone cladding, mineral limewash & artisan wall finishes",
      "Circadian lighting architecture & smart-home KNX/Lutron integration",
      "Custom furniture design, soft furnishings & final art curation",
    ],
    metrics: [
      { label: "Bespoke Joinery", value: "100% Custom" },
      { label: "Finish Warranty", value: "5 Years" },
    ],
  },
  {
    id: "commercial-workspaces",
    index: "03",
    title: "Commercial & Executive Spaces",
    tagline: "High-performance environments that elevate your brand.",
    description:
      "We design and build flagship offices, boutique showrooms, executive lounges, and hospitality spaces that balance acoustic clarity, ergonomic flow, and unmistakable architectural presence—delivered on strict commercial timelines.",
    image: "/images/commercial-office.jpg",
    deliverables: [
      "Brand-aligned spatial architecture & executive suite design",
      "STC-rated acoustic engineering & glass partition systems",
      "Fast-track commercial fit-outs with zero-disruption scheduling",
      "HVAC, firefighting, electrical & IT infrastructure coordination",
      "Custom reception monoliths, conference tech & wayfinding signage",
    ],
    metrics: [
      { label: "Acoustic Standard", value: "Up to STC-55" },
      { label: "On-Time Delivery", value: "98% Record" },
    ],
  },
  {
    id: "turnkey-execution",
    index: "04",
    title: "Turnkey Design-Build & MEP",
    tagline: "Single-point accountability from blueprint to handover.",
    description:
      "Eliminate the friction between architects, structural engineers, and site contractors. With AMS Turnkey Execution, one integrated leadership team owns your budget, procurement, MEP engineering, site craftsmanship, and final deep-cleaned handover.",
    image: "/images/kitchen-bespoke.jpg",
    deliverables: [
      "Transparent BOQ budgeting, value engineering & milestone scheduling",
      "Complete MEP: VRF HVAC, pressurized plumbing, electrical & automation",
      "Direct sourcing of Italian marble, European veneers & architectural hardware",
      "Dedicated site engineer with weekly photographic progress reports",
      "Post-handover maintenance support & as-built engineering drawings",
    ],
    metrics: [
      { label: "Accountability", value: "Single Point" },
      { label: "Cost Overruns", value: "Zero Hidden" },
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery & Structural Audit",
    description:
      "We begin with an on-site architectural and structural assessment, evaluating spatial potential, light paths, load conditions, budget parameters, and lifestyle or operational goals.",
    duration: "Weeks 1 – 2",
  },
  {
    step: "02",
    title: "Spatial Concept & 3D Architecture",
    description:
      "Our architects and interior designers develop spatial layouts, photorealistic 3D perspectives, and curated physical material palettes—travertine, timber, metals, and textiles.",
    duration: "Weeks 3 – 6",
  },
  {
    step: "03",
    title: "Precision Engineering & Working Drawings",
    description:
      "Every millimeter is resolved before site work begins: structural calculations, coordinated MEP layouts, lighting circuits, custom joinery elevations, and a locked-in transparent BOQ.",
    duration: "Weeks 7 – 10",
  },
  {
    step: "04",
    title: "Turnkey Execution & Handover",
    description:
      "Dedicated AMS site engineers oversee civil works, millwork installation, and quality audits at every milestone—culminating in a white-glove, move-in-ready handover.",
    duration: "Execution Phase",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "AMS achieved what two separate firms told us was impossible—removing a central structural wall to create our double-height living room while delivering the most serene, refined interior we have ever lived in.",
    author: "Rajiv & Meera Malhotra",
    role: "Homeowners, The Travertine Pavilion",
    location: "Gurugram",
  },
  {
    quote:
      "Having structural engineers and luxury interior architects under one roof saved us months of coordination. Our 14,000 sq. ft. headquarters was handed over on the exact date promised, with extraordinary acoustic and material precision.",
    author: "Vikramaditya Sen",
    role: "Managing Director, Meridian Capital",
    location: "Cyber City",
  },
  {
    quote:
      "Their obsession with detail—from the concealed steel subframe inside our quartzite island to the way morning light hits the limewash walls—sets AMS in a league of its own.",
    author: "Ananya Kapoor",
    role: "Founder & Art Collector",
    location: "New Delhi",
  },
];

export const TEAM_MEMBERS = [
  {
    name: "Er. Arvind M. Sharma",
    role: "Founder & Principal Structural Engineer",
    credentials: "M.Tech Structural Engineering • 18+ Years",
    bio: "Leads structural innovation, seismic engineering, and complex architectural cantilevers across flagship residential and commercial commissions.",
  },
  {
    name: "Ar. Rhea Deshmukh",
    role: "Co-Founder & Design Director",
    credentials: "M.Arch Interior Architecture • 14+ Years",
    bio: "Directs spatial storytelling, bespoke materiality, and architectural lighting—infusing every project with timeless, quiet luxury.",
  },
  {
    name: "Er. Kabir Khanna",
    role: "Head of Turnkey Execution & MEP",
    credentials: "B.Tech Civil Engineering • PMP Certified",
    bio: "Oversees site engineering, procurement quality control, and milestone precision across all active turnkey builds.",
  },
  {
    name: "Nandini Verma",
    role: "Lead Material & Bespoke Millwork Specialist",
    credentials: "Industrial & Furniture Design",
    bio: "Curates stone quarries, architectural hardware, and custom joinery fabrication to ensure museum-grade tactile finishes.",
  },
];

export const FAQS = [
  {
    question: "How is AMS Engineer & Interior Work different from a typical interior designer?",
    answer:
      "Unlike pure styling studios that rely on third-party contractors, AMS integrates licensed civil & structural engineers, interior architects, MEP specialists, and master site execution teams under one roof. This means we can safely execute structural modifications, facades, and complex architectural details with single-point accountability.",
  },
  {
    question: "Do you handle both bare-shell new builds and renovations?",
    answer:
      "Yes. We undertake ground-up residential villas, bare-shell luxury apartments, Grade-A commercial floorplates, and complete structural-plus-interior renovations of existing properties.",
  },
  {
    question: "How do you ensure budget transparency during turnkey execution?",
    answer:
      "Before mobilization begins, we present a detailed, line-by-line Bill of Quantities (BOQ) linked to approved material samples and working drawings. Every variation is formally documented and approved in advance—so there are zero surprise cost overruns.",
  },
  {
    question: "What is the typical timeline for a full turnkey residence or office?",
    answer:
      "Design, 3D visualization, and technical engineering typically take 6 to 10 weeks. Turnkey execution ranges from 4 to 6 months for luxury apartments and commercial offices, and 10 to 16 months for ground-up architectural villas depending on scale.",
  },
];
