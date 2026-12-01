/* ==========================================================================
   MEKA DEVELOPS — STRUCTURED STUDIO DATA
   Edit any project, metric, or testimonial here to update the entire site.
   ========================================================================== */

export const STUDIO_CONFIG = {
  name: 'Meka develops',
  email: 'hello@mekadevelops.com',
  locationLabel: 'IN / GLOBAL REMOTE'
};

export const PROJECTS = [
  {
    id: 'aether-chronograph',
    plateCode: 'PLATE // 01',
    title: 'Aether Horology Flagship',
    year: '2026',
    category: 'interactive',
    categoryLabel: 'Interactive Motion',
    client: 'Aether Mechanical Lab',
    role: 'Creative Direction & Lead Engineering',
    summary: 'Bespoke kinetic launch showcase featuring real-time mechanical caliber inspection and tactile micro-physics.',
    gradient: 'linear-gradient(135deg, #1E1715 0%, #3A1912 52%, #0F0F12 100%)',
    accent: '#FF3B1D',
    tags: ['Canvas 2D Physics', 'Vanilla ES Modules', 'Custom Shaders', '99 Lighthouse'],
    kpis: [
      { label: 'AVG SESSION', value: '4m 18s' },
      { label: 'INQUIRY LIFT', value: '+215%' },
      { label: 'FIRST PAINT', value: '0.6s' }
    ],
    challenge:
      'Luxury watch buyers rarely trust flat e-commerce grids. Aether needed an online flagship that felt as tactile and engineered as holding a tourbillon movement in natural light.',
    execution:
      'Meka develops built an ultra-lightweight, zero-bloat interactive lens bench driven by velocity-sensitive cursor kinematics, masked editorial typography, and an instant spec sheet drawer.',
    deliverables: ['Creative Direction', 'Custom Motion Engine', 'Responsive Architecture', 'Edge CDN Tuning'],
    liveUrl: 'https://github.com',
    repoUrl: 'https://github.com'
  },
  {
    id: 'vectra-treasury',
    plateCode: 'PLATE // 02',
    title: 'Vectra Institutional Desk',
    year: '2026',
    category: 'platform',
    categoryLabel: 'Web Platforms',
    client: 'Vectra Capital Systems',
    role: 'Principal Frontend & Systems Architect',
    summary: 'High-density financial telemetry workspace engineered for zero-lag multi-account execution.',
    gradient: 'linear-gradient(135deg, #10161B 0%, #192B36 55%, #0C0E11 100%)',
    accent: '#38E58B',
    tags: ['TypeScript', 'Edge Workers', 'Real-Time Streams', 'Design System'],
    kpis: [
      { label: 'RENDER LATENCY', value: '<12ms' },
      { label: 'DAILY VOLUME', value: '$180M+' },
      { label: 'ERROR RATE', value: '0.02%' }
    ],
    challenge:
      'Analysts were fighting sluggish legacy tables that froze during market spikes, causing costly delays across multi-currency settlements.',
    execution:
      'We re-architected the client shell with virtualized viewports, keyboard-first command palettes, and GPU-composited state transitions that stay locked at 60 FPS under heavy load.',
    deliverables: ['UI Architecture', 'Keyboard Command System', 'Performance Audit', 'Accessibility AA'],
    liveUrl: 'https://github.com',
    repoUrl: 'https://github.com'
  },
  {
    id: 'monolith-design-system',
    plateCode: 'PLATE // 03',
    title: 'Monolith UI Architecture',
    year: '2025',
    category: 'system',
    categoryLabel: 'Product Systems',
    client: 'Kuroda Robotics',
    role: 'Design Systems Engineer',
    summary: 'Unified visual language and zero-dependency component kit powering 6 autonomous hardware dashboards.',
    gradient: 'linear-gradient(135deg, #18171C 0%, #2C2938 50%, #101013 100%)',
    accent: '#F5B841',
    tags: ['CSS Cascade Layers', 'WCAG AAA Contrast', 'Web Components', 'Docs Portal'],
    kpis: [
      { label: 'UI CONSISTENCY', value: '100%' },
      { label: 'DEV VELOCITY', value: '2.8x' },
      { label: 'BUNDLE SIZE', value: '14 KB' }
    ],
    challenge:
      'Six engineering squads were shipping mismatched controls and broken mobile views across mission-critical fleet diagnostics.',
    execution:
      'Meka develops distilled 48 core primitives into an ultra-compact standard with automated contrast guarantees, fluid spacing scales, and interactive live documentation.',
    deliverables: ['Visual Token Spec', '48 Core Primitives', 'Documentation Site', 'CI Visual Checks'],
    liveUrl: 'https://github.com',
    repoUrl: 'https://github.com'
  },
  {
    id: 'solis-exhibition',
    plateCode: 'PLATE // 04',
    title: 'Solis Spatial Exhibition',
    year: '2025',
    category: 'interactive',
    categoryLabel: 'Interactive Motion',
    client: 'Solis Architecture Biennale',
    role: 'Lead Creative Technologist',
    summary: 'Editorial virtual pavilion translating brutalist concrete architecture into fluid browser choreography.',
    gradient: 'linear-gradient(135deg, #1E1B16 0%, #382F22 50%, #0D0D0F 100%)',
    accent: '#E8DFCF',
    tags: ['Editorial Typography', 'Scroll Kinematics', 'SVG Blueprints', 'Edge Hosted'],
    kpis: [
      { label: 'VISITORS', value: '92,000+' },
      { label: 'BOUNCE DROP', value: '-48%' },
      { label: 'LIGHTHOUSE', value: '100/100' }
    ],
    challenge:
      'Translate a physical architectural gallery into a browser experience that conveys spatial scale, shadow, and quiet reverence on both phones and 4K displays.',
    execution:
      'Crafted an asymmetric light-and-shadow layout with bespoke SVG drafting paths, instant image-free procedural textures, and keyboard-accessible room navigation.',
    deliverables: ['Spatial Art Direction', 'SVG Choreography', 'Mobile Craft', 'Cloudflare Pages'],
    liveUrl: 'https://github.com',
    repoUrl: 'https://github.com'
  }
];

export const PROCESS_STAGES = [
  {
    code: 'STAGE 01 // STRATEGY',
    duration: 'DAYS 01 – 04',
    title: 'Blueprint & Behavioral Psychology',
    description:
      'Before writing a single line of layout, we map the visitor’s first 50 milliseconds, define an original visual metaphor, and structure conversion paths around human curiosity rather than template checklists.',
    deliverables: ['Positioning Architecture', 'Visual Metaphor Spec', 'Wireframe Flows', 'Performance Budget']
  },
  {
    code: 'STAGE 02 // MOTION LAB',
    duration: 'DAYS 05 – 09',
    title: 'Kinetic Prototyping & Feel',
    description:
      'Great studios are felt in motion. We prototype cursor physics, masked typography timings, drawer transitions, and micro-feedback directly in the browser so you test the real tactile feel early.',
    deliverables: ['Interactive Motion Study', '60 FPS Timing Curves', 'Custom Canvas Elements', 'Responsive Prototypes']
  },
  {
    code: 'STAGE 03 // BUILD',
    duration: 'DAYS 10 – 18',
    title: 'Precision Frontend & Systems Code',
    description:
      'Clean, modular, zero-bloat engineering built for longevity. Every interactive surface supports keyboard navigation, reduced-motion preferences, and strict security hygiene.',
    deliverables: ['Semantic Markup', 'Modular Architecture', 'Cross-Device QA', 'Security Headers']
  },
  {
    code: 'STAGE 04 // DEPLOY',
    duration: 'DAYS 19 – 21',
    title: 'Calibration, Audit & Edge Launch',
    description:
      'We stress-test Lighthouse scores, tune instant initial paint, configure edge caching on Cloudflare, and hand over a transparent codebase you fully own.',
    deliverables: ['95+ Lighthouse Verification', 'SEO & OG Metadata', 'Edge CDN Rollout', 'Studio Handoff']
  }
];

export const TESTIMONIALS = [
  {
    quote:
      '“Meka develops completely reframed how enterprise buyers perceive us. Within two weeks of launch, prospects were referencing specific interactions from the homepage on our sales calls.”',
    author: 'Rohan Kulkarni',
    role: 'Co-Founder & CEO, Vectra Capital Systems',
    impact: '+215% QUALIFIED INBOUND'
  },
  {
    quote:
      '“Rarely do you find a studio that obsesses equally over editorial typography, 60 FPS motion physics, and sub-second page speed. Zero fluff, pure craft from day one.”',
    author: 'Elena Vance',
    role: 'Head of Brand, Aether Mechanical Lab',
    impact: '99/100 PERFORMANCE SCORE'
  },
  {
    quote:
      '“Our entire engineering org adopted their design system in days. Every token, contrast rule, and edge case was already solved before handoff.”',
    author: 'Kenji Takahashi',
    role: 'VP Product, Kuroda Robotics',
    impact: '2.8X FASTER SHIPPING'
  }
];
