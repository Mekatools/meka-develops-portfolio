/* ==========================================================================
   MEKA DEVELOPS — STRUCTURED STUDIO DATA
   Powers both Developing Lens and Intent Mirror experiences.
   ========================================================================== */

export const STUDIO_CONFIG = {
  name: 'Meka develops',
  email: 'hello@mekadevelops.com'
};

export const PROJECTS = [
  {
    id: 'aether-chronograph',
    shortLabel: '01 Aether',
    plateCode: 'Case 01',
    title: 'Aether Horology Flagship',
    serifAccent: 'Precision Craft',
    year: '2026',
    categoryLabel: 'Interactive Motion',
    client: 'Aether Mechanical Lab',
    role: 'Creative Direction & Engineering',
    summary: 'Bespoke kinetic launch showcase featuring real-time caliber inspection and tactile micro-physics.',
    problem: 'Watch collectors distrust flat e-commerce templates. The site needed to feel as tactile as inspecting an authentic mechanical movement.',
    notes: [
      'Replace boxy product grids with optical inspection',
      'Establish calm luxury trust inside 50 milliseconds',
      'Zero external animation bloat — pure 60 FPS motion'
    ],
    targetMetric: '4m+ Avg Session',
    gradient: 'linear-gradient(135deg, #1E3A8A 0%, #1D4ED8 55%, #172554 100%)',
    tags: ['Canvas Physics', 'Vanilla ES', '99 Lighthouse'],
    kpis: [
      { label: 'AVG SESSION', value: '4m 18s' },
      { label: 'INQUIRY LIFT', value: '+215%' },
      { label: 'FIRST PAINT', value: '0.6s' }
    ],
    challenge:
      'Luxury buyers rarely trust flat e-commerce grids. Aether needed an online flagship that felt as tactile and engineered as holding a mechanical caliber in natural daylight.',
    execution:
      'Meka develops built an ultra-lightweight interactive inspection bench driven by velocity-sensitive cursor physics, editorial typography, and an instant spec sheet drawer.',
    deliverables: ['Creative Direction', 'Custom Motion Engine', 'Responsive Architecture', 'Edge CDN Tuning'],
    liveUrl: 'https://github.com'
  },
  {
    id: 'vectra-treasury',
    shortLabel: '02 Vectra',
    plateCode: 'Case 02',
    title: 'Vectra Institutional Desk',
    serifAccent: 'Zero Latency',
    year: '2026',
    categoryLabel: 'Web Platform',
    client: 'Vectra Capital Systems',
    role: 'Principal Systems Architect',
    summary: 'High-density financial telemetry workspace engineered for zero-lag multi-account execution.',
    problem: 'Analysts were fighting sluggish legacy tables that froze during market spikes, delaying multi-currency settlements.',
    notes: [
      'Virtualized rendering for instant table updates',
      'Keyboard-first command flows for speed',
      'WCAG AA clarity across high-density data'
    ],
    targetMetric: '<12ms Render',
    gradient: 'linear-gradient(135deg, #134E4A 0%, #0F766E 55%, #042F2E 100%)',
    tags: ['TypeScript', 'Edge Workers', 'Design System'],
    kpis: [
      { label: 'RENDER LATENCY', value: '<12ms' },
      { label: 'DAILY VOLUME', value: '$180M+' },
      { label: 'ERROR RATE', value: '0.02%' }
    ],
    challenge:
      'Legacy enterprise tools sacrificed responsiveness for clutter, creating cognitive overload during high-stakes execution windows.',
    execution:
      'We re-architected the client shell with virtualized viewports, keyboard command palettes, and GPU-composited transitions locked at 60 FPS.',
    deliverables: ['UI Architecture', 'Keyboard Command System', 'Performance Audit', 'Accessibility AA'],
    liveUrl: 'https://github.com'
  },
  {
    id: 'monolith-system',
    shortLabel: '03 Monolith',
    plateCode: 'Case 03',
    title: 'Monolith UI Architecture',
    serifAccent: 'Unified System',
    year: '2025',
    categoryLabel: 'Product System',
    client: 'Kuroda Robotics',
    role: 'Design Systems Engineer',
    summary: 'Unified visual language and zero-dependency component kit powering 6 autonomous fleet dashboards.',
    problem: 'Six engineering teams were shipping mismatched controls and broken mobile views across critical hardware diagnostics.',
    notes: [
      'Distill 48 primitives with strict contrast rules',
      'Eliminate CSS conflicts with clean architecture',
      'Interactive documentation with live props'
    ],
    targetMetric: '2.8x Dev Velocity',
    gradient: 'linear-gradient(135deg, #7C2D12 0%, #C94A29 55%, #431407 100%)',
    tags: ['Design Tokens', 'WCAG AAA', '14 KB Kit'],
    kpis: [
      { label: 'UI CONSISTENCY', value: '100%' },
      { label: 'DEV VELOCITY', value: '2.8x' },
      { label: 'BUNDLE SIZE', value: '14 KB' }
    ],
    challenge:
      'Fragmented UI kits slowed down every release cycle and introduced visual inconsistency across robotics operator tools.',
    execution:
      'Meka develops consolidated 48 core primitives into an ultra-compact standard with automated contrast checks and fluid spacing scales.',
    deliverables: ['Visual Token Spec', '48 Core Primitives', 'Docs Portal', 'Visual QA Checks'],
    liveUrl: 'https://github.com'
  },
  {
    id: 'solis-exhibition',
    shortLabel: '04 Solis',
    plateCode: 'Case 04',
    title: 'Solis Spatial Pavilion',
    serifAccent: 'Quiet Scale',
    year: '2025',
    categoryLabel: 'Spatial Editorial',
    client: 'Solis Biennale',
    role: 'Lead Creative Technologist',
    summary: 'Editorial virtual pavilion translating concrete architecture into fluid browser choreography.',
    problem: 'Standard gallery templates flattened the sense of scale, proportion, and natural light central to the physical pavilion.',
    notes: [
      'Generous daylight negative space over dark clutter',
      'Crisp SVG drafting paths & fluid typography',
      '100/100 Lighthouse on mobile networks'
    ],
    targetMetric: '100/100 Lighthouse',
    gradient: 'linear-gradient(135deg, #292524 0%, #57534E 55%, #1C1917 100%)',
    tags: ['Editorial Type', 'SVG Motion', 'Edge Hosted'],
    kpis: [
      { label: 'VISITORS', value: '92,000+' },
      { label: 'BOUNCE DROP', value: '-48%' },
      { label: 'LIGHTHOUSE', value: '100/100' }
    ],
    challenge:
      'Convey architectural mass, shadow, and calm reverence inside a mobile and desktop browser without heavy 3D downloads.',
    execution:
      'Crafted an asymmetric daylight layout with bespoke SVG drafting paths, procedural textures, and instant edge caching.',
    deliverables: ['Spatial Art Direction', 'SVG Choreography', 'Mobile Craft', 'Cloudflare Pages'],
    liveUrl: 'https://github.com'
  }
];

export const INTENTS = {
  founder: {
    badge: 'For Founders & Brands',
    headline: 'Websites built to command trust in 50ms—and convert.',
    copy: 'Visitors decide whether your brand feels credible before reading a single sentence. Meka develops replaces generic templates with original interactive positioning that lifts engagement and inbound inquiries.',
    metrics: [
      { label: 'INBOUND LIFT', value: '+215%' },
      { label: 'FIRST PAINT', value: '0.6s' },
      { label: 'OWNERSHIP', value: '100% Yours' }
    ]
  },
  recruiter: {
    badge: 'For Tech Leads & Recruiters',
    headline: 'Zero-bloat engineering. 60 FPS craft under the hood.',
    copy: 'No fragile npm dependency chains or choppy animations. Every build ships with modular vanilla or React architecture, GPU-composited motion, keyboard accessibility, and strict security headers.',
    metrics: [
      { label: 'LIGHTHOUSE', value: '98–100' },
      { label: 'FRAME RATE', value: '60 FPS' },
      { label: 'ACCESSIBILITY', value: 'WCAG AA' }
    ]
  },
  explorer: {
    badge: 'For Designers & Curious Minds',
    headline: 'Original physical metaphors. Never recycled templates.',
    copy: 'Play with the instruments on the right to feel how Meka develops approaches speed, tactile spring physics, and fluid typographic proportions directly in the browser.',
    metrics: [
      { label: 'DARK CLICHÉS', value: 'Zero' },
      { label: 'TACTILE FEEL', value: 'Native' },
      { label: 'ARCHITECTURE', value: 'Bespoke' }
    ]
  }
};

export const DOSSIER_QUOTE =
  '“Meka develops completely reframed how enterprise buyers perceive us. Within two weeks of launch, prospects were referencing specific interactions from the homepage on our sales calls.” — Rohan Kulkarni, Co-Founder at Vectra';
