import type { AcademicMilestone, BlogPost, GalleryItem, ProjectItem } from '../types/portfolio.ts';

export const DESIGNER_PROFILE = {
  name: 'Neha Yadav',
  monogram: 'NY',
  role: 'Graphic Designer',
  tagline: 'Graphic Designer · Brand Identity · Visual Storytelling',
  email: 'sendthemtoneha@gmail.com',
  phoneDisplay: '+91 90532 79706',
  phoneHref: 'tel:+919053279706',
  whatsappHref: 'https://wa.me/919053279706',
  location: 'New Delhi, India',
  availability: 'Available for freelance · Q4 2026',
  portraitImage: '/assets/aistudio/Warm_Creative_Workspace_Portrait_8a66547f.png',
  introStatement:
    "I'm Neha, a graphic designer crafting clean, bold and meaningful visuals for brands that want to stand out.",
  aboutBio:
    "I'm a graphic designer who believes good design is simple, honest and memorable. Over the past five years, I've helped independent studios, consumer brands, and cultural institutions find their voice through thoughtful typography, tactile packaging, and purposeful layout systems.",
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/nehaayadav.__?bqrl=NWU1bTRtdnhlbTEy' },
    { label: 'Behance', href: 'https://behance.net' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'Dribbble', href: 'https://dribbble.com' },
  ],
};

export const SERVICES = [
  {
    number: '01',
    title: 'Brand Identity',
    summary:
      'Complete visual universes built from strategy — wordmarks, typographic hierarchies, color systems, and art direction guidelines.',
    deliverables: ['Logo & Monogram Systems', 'Brand Guidelines Book', 'Stationery & Print Collateral'],
    previewImage: '/src/assets/images/project_solis_brand_1795938259423.jpg',
  },
  {
    number: '02',
    title: 'Social Media Design',
    summary:
      'Editorial campaign toolkits, modular carousel templates, and launch motion assets designed to stop the scroll without visual noise.',
    deliverables: ['Campaign Art Direction', 'Modular Grid Systems', 'Launch Motion Templates'],
    previewImage: '/src/assets/images/project_nava_editorial_1795938261285.jpg',
  },
  {
    number: '03',
    title: 'Print & Packaging',
    summary:
      'Tactile unboxing experiences crafted with precision dielines, uncoated paper stocks, blind debossing, and shelf-ready typography.',
    deliverables: ['Structural Packaging & Dielines', 'Label & Foil Production Files', 'Editorial Print Monographs'],
    previewImage: '/src/assets/images/project_kora_packaging_1795938260091.jpg',
  },
  {
    number: '04',
    title: 'Illustration',
    summary:
      'Expressive geometric and botanical artwork tailored for risograph posters, packaging storytelling, and editorial essays.',
    deliverables: ['Custom Editorial Artwork', 'Risograph & Screenprint Series', 'Brand Iconography & Mascots'],
    previewImage: '/src/assets/images/gallery_botanical_print_1795938260993.jpg',
  },
];

export const STATS = [
  { value: 50, suffix: '+', label: 'Projects Shipped', context: 'Across brand, print & digital' },
  { value: 30, suffix: '+', label: 'Happy Clients', context: 'Studios & consumer founders' },
  { value: 5, suffix: '+', label: 'Years Experience', context: 'Independent & agency practice' },
  { value: null, display: '∞', label: 'Cups of Coffee', context: 'Fueling kerning & grid checks' },
];

export const TESTIMONIALS = [
  {
    quote:
      'Neha stripped away years of visual clutter from our skincare line. Within three months of relaunching with her packaging and identity system, retail sell-through jumped 42%.',
    author: 'AVDHESH KUMAR',
    role: 'Founder, Aurora Botanica',
  },
  {
    quote:
      'Her sensitivity to rhythm, whitespace, and typography is rare. Every poster and monograph spread she delivered felt both timeless and unmistakably current.',
    author: 'AYUSH SAINI',
    role: 'Curator, Kunst & Grafik Zürich',
  },
  {
    quote:
      'Working with Neha feels calm and decisive. She translated a messy coffee roaster brief into tactile tins and pouches that customers keep on their shelves long after the beans are gone.',
    author: 'YATIN YADAV',
    role: 'Co-Founder, Origins & Solstice',
  },
];

export const CLIENT_TICKER = [
  'AURORA BOTANICA',
  'ORIGINS & SOLSTICE',
  'KUNST & GRAFIK',
  'ECHOES AUDIO',
  'KALA CERAMICS',
  'VERDANT PRESS',
  'MONOLITH ARCHITECTURE',
  'TARA TEA HOUSE',
];

export const ABOUT_PHILOSOPHY = [
  {
    number: '01',
    title: 'Simple',
    tagline: 'Less noise, more meaning.',
    description:
      'Every element on a page must earn its space. Removing the unnecessary sharpens the message until only the sharpest idea remains.',
  },
  {
    number: '02',
    title: 'Bold',
    tagline: 'Confident ideas that get noticed.',
    description:
      'Minimal never means timid. High-contrast typography, unexpected scale shifts, and one deliberate accent color command attention effortlessly.',
  },
  {
    number: '03',
    title: 'Human',
    tagline: 'Design that connects with people.',
    description:
      'Paper grain, warm proportions, and honest storytelling turn abstract brand values into objects and screens people genuinely remember.',
  },
];

export const SKILLS_LIST = [
  'Brand Identity',
  'Typography',
  'Editorial Layout',
  'Illustration',
  'Packaging Dielines',
  'Social Media Systems',
  'Motion Basics',
  'Art Direction',
];

export const TOOLS_PROFICIENCY = [
  { name: 'Adobe Illustrator', level: 96, focus: 'Vector Systems & Custom Lettering' },
  { name: 'Adobe Photoshop', level: 92, focus: 'Art Direction & Tactile Mockups' },
  { name: 'Figma', level: 94, focus: 'Design Systems & Web Interfaces' },
  { name: 'Adobe InDesign', level: 90, focus: 'Multi-Page Monographs & Print Prep' },
  { name: 'After Effects', level: 78, focus: 'Kinetic Type & Social Loops' },
  { name: 'Canva', level: 88, focus: 'Client-Ready Editable Brand Kits' },
];

export const EXPERIENCE_TIMELINE = [
  {
    year: '2024 — Present',
    role: 'Independent Graphic Designer & Art Director',
    company: 'Studio Neha Yadav',
    description:
      'Partnering with D2C founders, cultural exhibitions, and hospitality brands on holistic identities, packaging systems, and digital flagships.',
  },
  {
    year: '2022 — 2024',
    role: 'Senior Brand Designer',
    company: 'Form & Matter Collective, Bengaluru',
    description:
      'Led visual identity and packaging sprints for 18+ consumer startups; established print production standards and modular social design kits.',
  },
  {
    year: '2020 — 2022',
    role: 'Graphic Designer',
    company: 'Katha Editorial House, New Delhi',
    description:
      'Designed art books, exhibition posters, and bilingual typographic layouts with tight Swiss grid discipline.',
  },
  {
    year: '2019 — 2020',
    role: 'Junior Visual Designer',
    company: 'PixelCraft Studio',
    description:
      'Crafted campaign illustrations, pitch decks, and early-stage product UI concepts.',
  },
];

export const ACADEMIC_JOURNEY: AcademicMilestone[] = [
  {
    id: 'acad-10',
    stage: '10th',
    degree: 'Secondary School Certificate (Class X)',
    institution: 'CBSE Board · New Delhi',
    period: '2015 — 2016',
    scoreOrFocus: 'Fine Arts & Visual Foundation',
    description:
      'Built early discipline in sketching, geometry, and poster composition while leading school cultural art exhibitions.',
    order: 1,
  },
  {
    id: 'acad-12',
    stage: '12th',
    degree: 'Senior Secondary Certificate (Class XII)',
    institution: 'CBSE Board · Commerce & Informatics',
    period: '2017 — 2018',
    scoreOrFocus: 'Digital Media & Design Thinking',
    description:
      'Combined foundational business literacy with computer science, editing editorial yearbooks and campus event posters.',
    order: 2,
  },
  {
    id: 'acad-bca',
    stage: 'BCA',
    degree: 'Bachelor of Computer Applications',
    institution: 'SGT University',
    period: '2022 — 2025',
    scoreOrFocus: 'Computer Graphics, UI & Web Systems',
    description:
      'Mastered algorithmic design fundamentals, responsive web architecture, vector mathematics, and interactive typography.',
    order: 3,
  },
  {
    id: 'acad-mca',
    stage: 'MCA',
    degree: 'Master of Computer Applications',
    institution: 'DPG Degree College',
    period: '2025 — 2027',
    scoreOrFocus: 'Computer Application & Visual Systems',
    description:
      'Focused graduate coursework on design systems, motion choreography, and bridging tactile brand craft with modern software.',
    order: 4,
  },
];

export const FUN_FACTS = [
  {
    label: 'Paper Obsession',
    value: '140+ Swatch Books',
    detail: 'I keep an archive of uncoated cotton, recycled kraft, and Japanese textured papers on my studio shelf.',
    image: '/src/assets/images/project_kora_packaging_1795938260091.jpg',
    imageAlt: 'Tactile packaging and uncoated paper material study',
  },
  {
    label: 'Daily Ritual',
    value: 'Morning Grid Sketches',
    detail: 'Every identity begins in a dot-grid A5 notebook with a 0.5mm fineliner before touching a Bezier curve.',
    image: '/src/assets/images/gallery_botanical_print_1795938260993.jpg',
    imageAlt: 'Botanical risograph print and sketchbook form study',
  },
  {
    label: 'Typography Nerd',
    value: 'Kerning Detective',
    detail: 'I notice uneven letterspacing on restaurant menus and street signage from across the road.',
    image: '/src/assets/images/project_nava_editorial_1795938261285.jpg',
    imageAlt: 'Swiss typographic poster layout and editorial grid',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'p-01',
    number: '01',
    slug: 'aurora-botanica',
    title: 'Aurora Botanica',
    category: 'Branding',
    year: '2025',
    client: 'Aurora Skincare Lab',
    role: 'Brand Identity · Packaging · Art Direction',
    tools: ['Illustrator', 'InDesign', 'Photoshop'],
    summary:
      'Calm, tactile skincare identity anchored by blind-debossed botanical linework and apothecary glass.',
    image: '/src/assets/images/project_solis_brand_1795938259423.jpg',
    artworkVariant: 'botanical-mark',
    accentColor: '#D6A15C',
    surfaceTint: '#EFEBE6',
    featured: true,
    size: 'large',
    challenge:
      'Aurora Botanica wanted to transition from homemade farmers-market jars to boutique wellness retail without losing its quiet, raw ingredient honesty.',
    idea:
      'We paired understated wide-tracked serif wordmarks with tactile blind embossing on 350gsm cotton board, letting shadow and paper texture replace loud color claims.',
    outcome:
      'Launched across 28 curated concept stores with a +42% retail sell-through lift in the first quarter.',
    metrics: '+42% retail sell-through in Q1 post-rebrand',
    palette: [
      { name: 'Travertine Cream', hex: '#F2ECE1', role: 'Primary carton stock' },
      { name: 'Amber Apothecary', hex: '#8F5320', role: 'Glassware tint' },
      { name: 'Brushed Brass', hex: '#C7A262', role: 'Foil wordmark' },
      { name: 'Espresso Ink', hex: '#1E1A16', role: 'Ingredient typography' },
    ],
    typography: {
      displayFont: 'Fraunces Display',
      bodyFont: 'Plus Jakarta Sans',
      specimenLine: 'Nourishing Botanical Blend · 30ml',
    },
    hasBeforeAfter: true,
    beforeLabel: 'Legacy Kraft Label (2022)',
    afterLabel: 'Blind-Debossed Cotton System (2025)',
  },
  {
    id: 'p-02',
    number: '02',
    slug: 'origins-solstice',
    title: 'Origins & Solstice',
    category: 'Packaging',
    year: '2025',
    client: 'Solstice Coffee & Cacao Roasters',
    role: 'Packaging Architecture · Custom Iconography',
    tools: ['Illustrator', 'Photoshop', 'InDesign'],
    summary:
      'Geometric single-origin coffee pouches and fluted terracotta tins unified by a celestial origin mark.',
    image: '/src/assets/images/project_kora_packaging_1795938260091.jpg',
    artworkVariant: 'packaging-dieline',
    accentColor: '#FF5A36',
    surfaceTint: '#EFEBE6',
    featured: true,
    size: 'small',
    challenge:
      'Six coffee and cacao SKUs looked like unrelated products on café shelves, confusing repeat buyers about roast intensity and origin.',
    idea:
      'Built a modular label grid anchored by custom astronomical badges and dual matte palettes — sun-baked terracotta for bold roasts, warm cream for light florals.',
    outcome:
      'Reduced print plate costs by 24% via shared structural pouches and won two regional packaging honors.',
    metrics: '24% print production savings across 6 SKUs',
    palette: [
      { name: 'Matte Terracotta', hex: '#D97B5E', role: 'Dark roast & cacao bags' },
      { name: 'Oat Cotton', hex: '#F3EFE6', role: 'Single-origin canisters' },
      { name: 'Roasted Umber', hex: '#2B211B', role: 'Primary ink' },
      { name: 'Cacao Gold', hex: '#C87D4B', role: 'Accent sleeve' },
    ],
    typography: {
      displayFont: 'Bricolage Grotesque',
      bodyFont: 'JetBrains Mono',
      specimenLine: 'SOLSTICE · 70% SINGLE ORIGIN',
    },
    hasBeforeAfter: true,
    beforeLabel: 'Sticker-on-Bag Prototype',
    afterLabel: 'Unified Fluted Canister & Pouch',
  },
  {
    id: 'p-03',
    number: '03',
    slug: 'kunst-grafik-zurich',
    title: 'Kunst & Grafik Zürich',
    category: 'Poster',
    year: '2024',
    client: 'Museum für Gestaltung Exhibition',
    role: 'Exhibition Poster · Monograph Layout',
    tools: ['InDesign', 'Illustrator'],
    summary:
      'Swiss-inspired exhibition poster and 192-page monograph celebrating modular form and electric coral ink.',
    image: '/src/assets/images/project_nava_editorial_1795938261285.jpg',
    artworkVariant: 'swiss-grid',
    accentColor: '#FF5A36',
    surfaceTint: '#EFEBE6',
    featured: true,
    size: 'large',
    challenge:
      'Translate 70 years of Constructivist and Swiss typographic heritage into an exhibition identity that feels urgent to young contemporary designers.',
    idea:
      'Constructed a strict 4-quadrant geometric matrix where ink black arcs collide with fluorescent coral grid overlays across street posters and book spreads.',
    outcome:
      'Initial print run of 1,500 exhibition monographs sold out in three weeks.',
    metrics: '1,500 exhibition monographs sold out in 21 days',
    palette: [
      { name: 'Signal Coral', hex: '#FF5A36', role: 'Spot Pantone ink' },
      { name: 'Carbon Black', hex: '#111111', role: 'Geometric forms' },
      { name: 'Warm Rag Paper', hex: '#EDE8DE', role: 'Uncoated stock' },
    ],
    typography: {
      displayFont: 'Bricolage Grotesque',
      bodyFont: 'Plus Jakarta Sans',
      specimenLine: 'THE NEW SWISS VANGUARD · 2024',
    },
  },
  {
    id: 'p-04',
    number: '04',
    slug: 'echoes-spatial-audio',
    title: 'Echoes Spatial Audio',
    category: 'UI',
    year: '2025',
    client: 'Echoes Acoustics',
    role: 'Product UI · Visual System · Iconography',
    tools: ['Figma', 'After Effects', 'Illustrator'],
    summary:
      'Atmospheric dark-mode spatial listening interface pairing acoustic wave visuals with quiet editorial type.',
    image: '/src/assets/images/project_vesper_ui_1795938261039.jpg',
    artworkVariant: 'poster-kinetic',
    accentColor: '#B9A8FF',
    surfaceTint: '#1A1A1D',
    featured: true,
    size: 'small',
    challenge:
      'Ambient audio apps often overwhelm listeners with cluttered equalizer sliders and neon visualizers that break focus.',
    idea:
      'Designed an uncluttered listening surface in obsidian slate with fine topographic contour waves and restrained off-white typography.',
    outcome:
      'Beta retention reached 68% at Day 30 with 4.9/5 visual clarity feedback.',
    metrics: '68% Day-30 listener retention in private beta',
    palette: [
      { name: 'Obsidian Slate', hex: '#15171A', role: 'Player canvas' },
      { name: 'Acoustic Mist', hex: '#8F96A0', role: 'Wave contours' },
      { name: 'Pearl White', hex: '#F2F0EC', role: 'Track display' },
    ],
    typography: {
      displayFont: 'Plus Jakarta Sans',
      bodyFont: 'JetBrains Mono',
      specimenLine: 'SERENITY · AURA BLOOM · 05:28',
    },
  },
  {
    id: 'p-05',
    number: '05',
    slug: 'flora-form-riso',
    title: 'Flora & Form Riso',
    category: 'Poster',
    year: '2024',
    client: 'Jaipur Print Collective',
    role: 'Illustration · 3-Drum Risograph Edition',
    tools: ['Illustrator', 'Photoshop'],
    summary:
      'Limited edition three-color risograph print series exploring geometric arches, moons, and botanical stems.',
    image: '/src/assets/images/gallery_botanical_print_1795938260993.jpg',
    artworkVariant: 'bauhaus-rhythm',
    accentColor: '#B9A8FF',
    surfaceTint: '#EFEBE6',
    featured: false,
    size: 'small',
    challenge:
      'Celebrate imperfect soy-ink overprinting while maintaining razor-sharp modern geometric balance.',
    idea:
      'Separated artwork into three spot drums — Fluorescent Coral, Lavender Mist, and Soy Black — allowing intentional halftone overlaps.',
    outcome:
      'Numbered edition of 200 signed prints collected across 14 cities.',
    metrics: '200 numbered prints sold across 14 cities',
    palette: [
      { name: 'Fluorescent Coral', hex: '#FF5A36', role: 'Riso drum 01' },
      { name: 'Lavender Mist', hex: '#B9A8FF', role: 'Riso drum 02' },
      { name: 'Soy Charcoal', hex: '#181818', role: 'Riso drum 03' },
    ],
    typography: {
      displayFont: 'JetBrains Mono',
      bodyFont: 'Plus Jakarta Sans',
      specimenLine: 'RISO / EDITION 042 OF 200',
    },
  },
  {
    id: 'p-06',
    number: '06',
    slug: 'kala-ceramic-atelier',
    title: 'Kala Ceramic Atelier',
    category: 'Branding',
    year: '2024',
    client: 'Kala Studio, Pondicherry',
    role: 'Identity · Stamp Marks · Lookbook',
    tools: ['Illustrator', 'InDesign'],
    summary:
      'Kiln-stamped monogram system, woven linen hangtags, and seasonal catalog for handmade stoneware.',
    artworkVariant: 'ceramic-label',
    accentColor: '#FF5A36',
    surfaceTint: '#EFEBE6',
    featured: false,
    size: 'large',
    challenge:
      'Create a maker mark durable enough to be pressed cleanly into wet stoneware clay while scaling down gracefully onto social avatars.',
    idea:
      'Crafted an interlocking K+A arch mark inspired by pottery wheel silhouettes and kiln openings, paired with clean tabular catalog specs.',
    outcome:
      'Adopted across 40+ tableware silhouettes and international wholesale lookbooks.',
    metrics: '3x wholesale inquiries after lookbook launch',
    palette: [
      { name: 'Raw Clay', hex: '#E3D9CD', role: 'Lookbook paper' },
      { name: 'Kiln Black', hex: '#141413', role: 'Primary monogram' },
      { name: 'Glaze Coral', hex: '#FF5A36', role: 'Edition stamps' },
    ],
    typography: {
      displayFont: 'Fraunces Display',
      bodyFont: 'Plus Jakarta Sans',
      specimenLine: 'WHEEL-THROWN STONEWARE · SERIES IV',
    },
  },
  {
    id: 'p-07',
    number: '07',
    slug: 'pulse-culture-social',
    title: 'Pulse Culture Week',
    category: 'Social Media',
    year: '2025',
    client: 'Delhi Design & Arts Festival',
    role: 'Social Campaign · Motion Templates',
    tools: ['Figma', 'After Effects', 'Illustrator'],
    summary:
      'Modular 48-asset Instagram & LinkedIn launch kit built around kinetic typography and bold coral cutouts.',
    artworkVariant: 'social-campaign',
    accentColor: '#FF5A36',
    surfaceTint: '#EFEBE6',
    featured: false,
    size: 'small',
    challenge:
      'Empower a small festival editorial team to publish 60+ speaker announcements in three weeks without designer bottlenecks.',
    idea:
      'Built a strict grid of swipeable carousel frames with automated coral highlight bars and interchangeable speaker portrait masks.',
    outcome:
      'Drove 310K organic impressions and 4,200 festival pass registrations.',
    metrics: '310K organic impressions · 4,200 registrations',
    palette: [
      { name: 'Festival Coral', hex: '#FF5A36', role: 'Primary highlight' },
      { name: 'Paper Cream', hex: '#F7F5F2', role: 'Carousel canvas' },
      { name: 'Midnight Ink', hex: '#111111', role: 'Speaker headlines' },
    ],
    typography: {
      displayFont: 'Bricolage Grotesque',
      bodyFont: 'JetBrains Mono',
      specimenLine: 'DAY 02 · FORM & CITY KEYNOTE',
    },
  },
  {
    id: 'p-08',
    number: '08',
    slug: 'tara-tea-house',
    title: 'Tara Loose Leaf',
    category: 'Packaging',
    year: '2024',
    client: 'Tara Tea Estates, Darjeeling',
    role: 'Packaging System · Botanical Illustration',
    tools: ['Illustrator', 'InDesign'],
    summary:
      'Refillable matte aluminum tea caddies color-coded by harvest elevation and steeping temperature.',
    artworkVariant: 'monogram-system',
    accentColor: '#B9A8FF',
    surfaceTint: '#EFEBE6',
    featured: false,
    size: 'small',
    challenge:
      'Help casual tea drinkers understand first-flush vs. oolong tasting notes at a glance.',
    idea:
      'Replaced dense paragraphs with an instant topographic elevation dial and crisp mono steeping table right on the front label.',
    outcome:
      'Stocked in 15 specialty grocers across India and Singapore.',
    metrics: 'Stocked in 15 specialty retailers at launch',
    palette: [
      { name: 'Mist Lavender', hex: '#B9A8FF', role: 'High-altitude floral' },
      { name: 'Chalk White', hex: '#F7F5F2', role: 'Label surface' },
      { name: 'Charcoal', hex: '#1A1A1D', role: 'Steeping specs' },
    ],
    typography: {
      displayFont: 'Bricolage Grotesque',
      bodyFont: 'JetBrains Mono',
      specimenLine: 'FIRST FLUSH · 2,100M · 85°C',
    },
  },
  {
    id: 'p-09',
    number: '09',
    slug: 'monolith-arch-expo',
    title: 'Monolith Concrete Expo',
    category: 'Poster',
    year: '2023',
    client: 'South Asia Architecture Forum',
    role: 'Wayfinding · Large-Format Posters',
    tools: ['InDesign', 'Illustrator'],
    summary:
      'Brutalist typographic poster series and pavilion wayfinding anchored on raw architectural proportions.',
    artworkVariant: 'arch-expo',
    accentColor: '#FF5A36',
    surfaceTint: '#EFEBE6',
    featured: false,
    size: 'large',
    challenge:
      'Guide 8,000+ visitors across three open-air concrete pavilions while creating collector-worthy print posters.',
    idea:
      'Used oversized directional numerals and architectural elevation lines rendered in matte black and high-visibility coral.',
    outcome:
      'Featured in two regional graphic design annuals.',
    metrics: 'Selected for 2024 Indian Typography Annual',
    palette: [
      { name: 'Cast Concrete', hex: '#D6D2CB', role: 'Background tone' },
      { name: 'Signal Coral', hex: '#FF5A36', role: 'Directional arrows' },
      { name: 'Graphite', hex: '#111111', role: 'Monumental numerals' },
    ],
    typography: {
      displayFont: 'Bricolage Grotesque',
      bodyFont: 'JetBrains Mono',
      specimenLine: 'PAVILION 03 · BRUTALISM & CLIMATE',
    },
  },
  {
    id: 'p-10',
    number: '10',
    slug: 'forma-design-system',
    title: 'Forma Editorial Web',
    category: 'UI',
    year: '2025',
    client: 'Forma Architecture Studio',
    role: 'Web Design · Component Library',
    tools: ['Figma', 'After Effects'],
    summary:
      'Minimalist digital portfolio and interactive archive engineered around a strict 12-column editorial grid.',
    artworkVariant: 'brand-manual',
    accentColor: '#B9A8FF',
    surfaceTint: '#EFEBE6',
    featured: false,
    size: 'small',
    challenge:
      'Present 40+ architectural residential projects without sluggish galleries or visual clutter.',
    idea:
      'Designed an index-first interface pairing clean tabular project rows with instant hover previews and balanced asymmetric grids.',
    outcome:
      'Cut average time-to-inquiry in half for prospective residential clients.',
    metrics: '2.1x increase in qualified studio inquiries',
    palette: [
      { name: 'Warm Limestone', hex: '#F7F5F2', role: 'Canvas' },
      { name: 'Ink', hex: '#111111', role: 'Primary typography' },
      { name: 'Lavender', hex: '#B9A8FF', role: 'Interactive index' },
    ],
    typography: {
      displayFont: 'Bricolage Grotesque',
      bodyFont: 'Plus Jakarta Sans',
      specimenLine: 'INDEX · 40 BUILT WORKS',
    },
  },
  {
    id: 'p-11',
    number: '11',
    slug: 'nomad-zine-series',
    title: 'Nomad Dispatch Zine',
    category: 'Social Media',
    year: '2024',
    client: 'Nomad Creative Journal',
    role: 'Editorial Art Direction · Social Drops',
    tools: ['InDesign', 'Photoshop', 'Figma'],
    summary:
      'Bimonthly visual essay series pairing tactile paper cutouts with crisp social teaser animations.',
    artworkVariant: 'editorial-spread',
    accentColor: '#FF5A36',
    surfaceTint: '#EFEBE6',
    featured: false,
    size: 'small',
    challenge:
      'Bridge long-form print storytelling with short-form social feeds without feeling like clickbait.',
    idea:
      'Created serialized micro-spreads that mirror the exact 2-column magazine layout inside mobile 4:5 frames.',
    outcome:
      'Grew print subscriber base from 600 to 2,800 readers.',
    metrics: '+360% growth in paid print subscribers',
    palette: [
      { name: 'Newsprint', hex: '#EFEBE6', role: 'Spread canvas' },
      { name: 'Coral Ink', hex: '#FF5A36', role: 'Issue badges' },
      { name: 'Ink Black', hex: '#111111', role: 'Editorial columns' },
    ],
    typography: {
      displayFont: 'Fraunces Display',
      bodyFont: 'Plus Jakarta Sans',
      specimenLine: 'ISSUE 08 · SLOW CITIES',
    },
  },
  {
    id: 'p-12',
    number: '12',
    slug: 'verve-type-foundry',
    title: 'Verve Type Specimen',
    category: 'Branding',
    year: '2023',
    client: 'Verve Foundry',
    role: 'Type Specimen · Brand Collateral',
    tools: ['Illustrator', 'InDesign'],
    summary:
      'Fold-out newsprint type specimen and identity toolkit showcasing optical weights from hairline to black.',
    artworkVariant: 'type-specimen',
    accentColor: '#FF5A36',
    surfaceTint: '#EFEBE6',
    featured: false,
    size: 'large',
    challenge:
      'Make a variable display typeface feel approachable and expressive to art directors evaluating licensing.',
    idea:
      'Structured the specimen as an oversized broadsheet contrasting 180pt glyph anatomy with crisp 9pt technical kerning tables.',
    outcome:
      '4,000 specimens distributed across design conferences in Mumbai and London.',
    metrics: '4,000 broadsheet specimens distributed',
    palette: [
      { name: 'Off-White', hex: '#F7F5F2', role: 'Broadsheet paper' },
      { name: 'Electric Coral', hex: '#FF5A36', role: 'Anchor highlights' },
      { name: 'Ink', hex: '#111111', role: 'Specimen glyphs' },
    ],
    typography: {
      displayFont: 'Bricolage Grotesque',
      bodyFont: 'JetBrains Mono',
      specimenLine: 'Aa Bb Cc · 12–180PT OPTICAL',
    },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-01',
    title: 'Flora & Form Riso No. 04',
    year: '2025',
    medium: '3-Color Risograph on Cotton',
    aspect: 'tall',
    image: '/src/assets/images/gallery_botanical_print_1795938260993.jpg',
    artworkVariant: 'bauhaus-rhythm',
    accentColor: '#FF5A36',
    description: 'Soy-ink risograph study exploring overlapping botanical stems and brutalist arches.',
  },
  {
    id: 'g-02',
    title: 'Kunst & Grafik Poster Study',
    year: '2024',
    medium: 'Screenprint · 50×70cm',
    aspect: 'square',
    image: '/src/assets/images/project_nava_editorial_1795938261285.jpg',
    artworkVariant: 'swiss-grid',
    accentColor: '#FF5A36',
    description: 'Modular quadrant composition built on an 8×8 Swiss typographic grid.',
  },
  {
    id: 'g-03',
    title: 'Solstice Tin Prototype',
    year: '2025',
    medium: 'Tactile Packaging Study',
    aspect: 'wide',
    image: '/src/assets/images/project_kora_packaging_1795938260091.jpg',
    artworkVariant: 'packaging-dieline',
    accentColor: '#FF5A36',
    description: 'Surface texture and matte terracotta pigment calibration for specialty coffee.',
  },
  {
    id: 'g-04',
    title: 'Aurora Emboss Trial',
    year: '2025',
    medium: 'Blind Deboss on 350gsm Board',
    aspect: 'square',
    image: '/src/assets/images/project_solis_brand_1795938259423.jpg',
    artworkVariant: 'botanical-mark',
    accentColor: '#D6A15C',
    description: 'Studio lighting test evaluating depth of custom brass embossing dies.',
  },
  {
    id: 'g-05',
    title: 'Verve Specimen Sheet 02',
    year: '2024',
    medium: 'Typographic Experiment',
    aspect: 'tall',
    artworkVariant: 'type-specimen',
    accentColor: '#FF5A36',
    description: 'Exploring negative counterforms and tight display tracking at poster scale.',
  },
  {
    id: 'g-06',
    title: 'Echoes Waveforms',
    year: '2025',
    medium: 'UI & Generative Contour',
    aspect: 'wide',
    image: '/src/assets/images/project_vesper_ui_1795938261039.jpg',
    artworkVariant: 'poster-kinetic',
    accentColor: '#B9A8FF',
    description: 'Quiet topographic sound field visualization crafted for ambient audio playback.',
  },
  {
    id: 'g-07',
    title: 'Kala Kiln Stamps',
    year: '2024',
    medium: 'Monogram Construction',
    aspect: 'square',
    artworkVariant: 'ceramic-label',
    accentColor: '#FF5A36',
    description: 'Geometric emblem grid constructed from golden-ratio circular arcs.',
  },
  {
    id: 'g-08',
    title: 'Monolith Pavilion III',
    year: '2023',
    medium: 'Architectural Wayfinding',
    aspect: 'tall',
    artworkVariant: 'arch-expo',
    accentColor: '#FF5A36',
    description: 'Oversized stencil numerals designed for raw cast-concrete exhibition halls.',
  },
  {
    id: 'g-09',
    title: 'Pulse Launch Frames',
    year: '2025',
    medium: 'Social Motion System',
    aspect: 'square',
    artworkVariant: 'social-campaign',
    accentColor: '#FF5A36',
    description: 'Modular grid templates built for rapid multi-speaker festival announcements.',
  },
  {
    id: 'g-10',
    title: 'Nomad Issue 08 Spread',
    year: '2024',
    medium: 'Editorial Layout',
    aspect: 'wide',
    artworkVariant: 'editorial-spread',
    accentColor: '#B9A8FF',
    description: 'Asymmetric two-column essay pairing italic pull quotes with bold margin notes.',
  },
  {
    id: 'g-11',
    title: 'Tara Elevation Dial',
    year: '2024',
    medium: 'Information Design',
    aspect: 'square',
    artworkVariant: 'monogram-system',
    accentColor: '#B9A8FF',
    description: 'Minimalist harvest-altitude circular diagram for single-estate Darjeeling tea.',
  },
  {
    id: 'g-12',
    title: 'Forma Grid Manual',
    year: '2025',
    medium: 'Brand Architecture',
    aspect: 'tall',
    artworkVariant: 'brand-manual',
    accentColor: '#FF5A36',
    description: 'Strict 12-column proportion study for digital and print brand consistency.',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b-01',
    slug: '5-rules-for-clean-typography',
    title: '5 Rules for Clean Typography',
    category: 'Design Tips',
    date: 'October 14, 2026',
    readTime: '5 min read',
    featured: true,
    image: '/src/assets/images/project_nava_editorial_1795938261285.jpg',
    artworkVariant: 'type-specimen',
    excerpt:
      'How restraint, optical contrast, and disciplined measure turn ordinary layouts into unmistakable editorial work.',
    pullQuote:
      'Typography is 80% decision-making about space and only 20% choosing a typeface.',
    sections: [
      {
        heading: '01. Limit your voices to two families',
        paragraphs: [
          'Every additional font introduces another personality competing for the reader’s trust. Pair one expressive display face for character with one quiet, sturdy body face for effortless reading.',
          'When you need hierarchy inside dense specifications—years, deliverables, pricing, or dimensions—switch to a crisp monospace cut with tabular numerals rather than inventing a fourth decorative style.',
        ],
      },
      {
        heading: '02. Respect the 65-character measure',
        paragraphs: [
          'Lines that stretch edge-to-edge across a 1440px screen force the eye to work twice as hard to find the next line. Constrain prose columns to 60–72 characters so reading feels effortless.',
          'On display headlines, tighten letter-spacing slightly (-0.03em) and balance line breaks manually so a single orphan word never hangs alone at the bottom.',
        ],
      },
      {
        heading: '03. Contrast scale, not just color',
        paragraphs: [
          'Before reaching for bright accents or bold boxes, test whether your layout works in pure black and off-white. Clear jumps between display scale, body text, and small mono labels establish instant reading order.',
        ],
      },
    ],
  },
  {
    id: 'b-02',
    slug: 'how-i-choose-a-color-palette',
    title: 'How I Choose a Color Palette',
    category: 'Process',
    date: 'September 28, 2026',
    readTime: '6 min read',
    artworkVariant: 'packaging-dieline',
    excerpt:
      'The 90/10 neutral-to-accent framework I use on brand identities so color feels confident rather than chaotic.',
    pullQuote:
      'A single confident accent carries ten times more authority than five competing highlights.',
    sections: [
      {
        heading: 'Start with paper and shadow, not swatches',
        paragraphs: [
          'Instead of opening a digital color wheel first, I begin by asking what physical surface this brand lives on: warm uncoated cotton, brushed concrete, or obsidian glass. That material defines 90% of the palette.',
        ],
      },
      {
        heading: 'Reserve your accent for intent',
        paragraphs: [
          'Electric coral or lavender mist only stays magnetic when surrounded by calm off-whites and deep charcoal inks. When every card and badge shouts in accent color, nothing remains clickable or memorable.',
        ],
      },
    ],
  },
  {
    id: 'b-03',
    slug: 'from-sketch-to-brand-identity',
    title: 'From Sketch to Brand Identity',
    category: 'Process',
    date: 'August 19, 2026',
    readTime: '7 min read',
    artworkVariant: 'botanical-mark',
    excerpt:
      'A look inside my sketchbook-first workflow—from rough fineliner thumbnails to vector grids and print proofs.',
    pullQuote:
      'If a logo idea cannot survive a messy thumbnail sketch on dot-grid paper, gradients will not save it.',
    sections: [
      {
        heading: 'Quantity before precision',
        paragraphs: [
          'I spend the first two days of every identity project away from Illustrator. Drawing 30 tiny thumbnails forces you past obvious clichés into genuinely fresh silhouettes.',
        ],
      },
      {
        heading: 'Stress-testing at 16px and 4 meters',
        paragraphs: [
          'Before locking any mark, I test it simultaneously as a tiny browser favicon and as a full-scale storefront sign. Simplicity makes both extremes effortless.',
        ],
      },
    ],
  },
  {
    id: 'b-04',
    slug: 'minimalism-is-not-empty',
    title: 'Minimalism Is Not Empty',
    category: 'Inspiration',
    date: 'July 07, 2026',
    readTime: '4 min read',
    artworkVariant: 'swiss-grid',
    excerpt:
      'Why generous whitespace is an active structural material—not missing content waiting to be filled.',
    pullQuote:
      'Whitespace gives an idea room to breathe so the viewer can actually hear what the brand is saying.',
    sections: [
      {
        heading: 'Pacing attention like music',
        paragraphs: [
          'Good editorial design alternates between dense, tactile proof and quiet open rest. Without silence between notes, even the sharpest visual composition turns into static noise.',
        ],
      },
    ],
  },
  {
    id: 'b-05',
    slug: 'tools-i-cant-design-without',
    title: "Tools I Can't Design Without",
    category: 'Tools',
    date: 'June 12, 2026',
    readTime: '5 min read',
    artworkVariant: 'brand-manual',
    excerpt:
      'From a brass scale ruler and Pantone uncoated bridge to Figma tokens and InDesign baseline grids.',
    pullQuote:
      'Software changes every five years, but a physical paper swatch book never lies about ink absorption.',
    sections: [
      {
        heading: 'Analog anchors for digital work',
        paragraphs: [
          'My desk always holds a Japanese A5 grid notebook, a metal pica ruler, and three uncoated paper swatch decks. Measuring physical print proofs keeps digital layouts grounded in human scale.',
        ],
      },
    ],
  },
];
