// ============================================================
//  Hasan's Triage Room — Master Content File
//  src/data/content.ts
// ============================================================

import type {
  SiteContent,
  SiteConfig,
  AvatarBubble,
  Project,
  Tool,
  EventItem,
  PersonalInterest,
} from '../types';

// ─── SITE CONFIG ─────────────────────────────────────────────
const config: SiteConfig = {
  owner:    'Mohammad Hasan',
  title:    "Hasan's Triage Room",
  tagline:  'Where business friction gets diagnosed.',
  heroLine:
    'Business and Systems Analyst. I find where businesses leak time and money, then design the system that stops it.',
  role:       'Business & Systems Analyst',
  university: 'UCSI University, Malaysia',
  location:   'Kuala Lumpur, Malaysia',

  avatarImage:   '/assets/avatar/hasan-3d-avatar.png',
  avatarHead:    '/assets/avatar/avatar-head.png',
  portraitImage: '/assets/portrait/hasan-portrait-cutout.png',

  palette: {
    electricPurple: '#5332C9',
    sunsetOrange:   '#FF5555',
    brightLemon:    '#F1F95A',
    pureWhite:      '#FFFFFF',
    deepCharcoal:   '#121214',
  },

  nav: [
    { id: 'hero',     label: 'Home',       href: '#hero'     },
    { id: 'diagnose', label: 'Diagnose',   href: '#diagnose' },
    { id: 'cases',    label: 'Cases',      href: '#cases'    },
    { id: 'about',    label: 'Experience', href: '#about'    },
    { id: 'toolkit',  label: 'Toolkit',    href: '#toolkit'  },
    { id: 'contact',  label: 'Contact',    href: '#contact', badge: 'RESOLVED' },
  ],

  contact: [
    {
      platform: 'email',
      label:    'mehedi.network.people@gmail.com',
      url:      'mailto:mehedi.network.people@gmail.com',
      icon:     'mail',
      primary:  true,
    },
    {
      platform: 'linkedin',
      label:    'LinkedIn',
      url:      'https://www.linkedin.com/in/mohammad-hasan',
      icon:     'linkedin',
    },
    {
      platform: 'github',
      label:    'GitHub',
      url:      'https://github.com/mohammad-hasan',
      icon:     'github',
    },
  ],

  openGraphImage: '/assets/og/triage-room-og.jpg',
};

// ─── AVATAR COMPANION BUBBLES ────────────────────────────────
const avatar: AvatarBubble[] = [
  {
    section: 'hero',
    message: "Hey, I'm Hasan. Welcome to my triage room.",
    subtext: "Pull up a chair. Let's diagnose something.",
  },
  {
    section: 'diagnose',
    message: "Every business leaks somewhere. Let's find it.",
    subtext: 'Friction discovered. System prescribed.',
  },
  {
    section: 'cases',
    message: 'Real problems. Real systems. Take a look.',
    subtext: 'Open a ticket — see how it was resolved.',
  },
  {
    section: 'gallery',
    message: "Hey, don't look at my creepy face, it's not me!",
    subtext: 'Official credentials accredited below.',
  },
  {
    section: 'toolkit',
    message: "My toolbox. Some I use, some I'm learning.",
    subtext: 'AI, data, methodology — the full stack of thinking.',
  },
  {
    section: 'about',
    message: 'Field experiences, systems and people. That is me off the clock.',
    subtext: 'Analyst by day, operations by night.',
  },
  {
    section: 'contact',
    message: 'Ticket resolved. Say hello!',
    subtext: 'Open a conversation. No SLA required.',
  },
];

// ─── PROJECTS (ONLY Flagships) ────────────────────────────────
const projects: Project[] = [
  // ── FLAGSHIP 1 — TriageSphere ──────────────────────────────
  {
    id:          'triagesphere',
    title:       'TriageSphere',
    subtitle:    'Enterprise AI Operations & Autonomous Triage Platform',
    status:      'RESOLVED',
    statusLabel: 'LIVE',
    category:    'ENTERPRISE_OPS',
    summary:
      'An enterprise-grade autonomous triage platform that classifies, escalates, and resolves operational incidents across five departments using AI and an ITIL Dual-SLA engine.',
    description:
      `TriageSphere is a full-scale AI-powered incident operations platform designed to replicate the demands of a real enterprise environment. 
      
      The platform serves five operational departments — Infrastructure, Security, Billing, IAM (Identity & Access Management), and Product — each with its own incident taxonomy, severity ladder, and resolution playbook.
      
      At its core sits an ITIL-aligned Dual-SLA engine: a 1-hour initial response guarantee and resolution windows of 8 hours (P1/P2) to 24 hours (P3/P4). The AI classification layer operates human-in-the-loop, handling real-world failure signatures including HTTP 503/429 errors, Kubernetes pod crashes, Okta/SAML authentication failures, and GDPR Article 20 data portability requests.
      
      **My contribution:** End-to-end requirements design, workflow architecture, SLA logic specification, department taxonomy, and incident classification rules. The build was executed with AI-assisted development tooling under my direction.`,
    tags: [
      { label: 'ITIL v4',           color: '#5332C9' },
      { label: 'AI Operations',     color: '#5332C9' },
      { label: 'SLA Engine',        color: '#FF5555' },
      { label: 'Human-in-the-Loop', color: '#FF5555' },
      { label: 'Incident Triage',   color: '#FF5555' },
      { label: 'Requirements',      color: '#FF5555' },
    ],
    links: [
      {
        label: 'Live Demo',
        url:   'https://triagesphere.vercel.app/',
        type:  'live',
      },
    ],
    sla: {
      responseTime:   '1h',
      resolutionTime: '8–24h',
      tier:           'P1',
    },
    note: {
      text: 'Requirements, workflow and SLA logic designed by me. Built with AI-assisted tools.',
      icon: '⚙️',
    },
    departments: [
      'Infrastructure',
      'Security',
      'Billing',
      'IAM',
      'Product',
    ],
    highlights: [
      '5 operational departments with full incident taxonomies',
      'ITIL Dual-SLA: 1h response, 8–24h resolution',
      'AI classification: HTTP 503/429, Kubernetes, Okta/SAML, GDPR Art. 20',
      'Human-in-the-loop escalation and override controls',
      'Real-time incident dashboard and audit trail',
    ],
    assets:   ['/assets/projects/triagesphere/'],
    flagship: true,
    order:    1,
  },

  // ── FLAGSHIP 2 — AUREVÉ ────────────────────────────────────
  {
    id:          'aureve',
    title:       'AUREVÉ',
    subtitle:    'The Malaysian Gift Atelier · Gifting & AI Concierge',
    status:      'RESOLVED',
    statusLabel: 'LIVE',
    badgeText:   'University Project',
    category:    'ECOMMERCE',
    summary:
      'An investor-ready personalized luxury gifting platform built for Malaysia—uniting Ready-Made Collections, a Budget-Smart Custom Box Builder, and Mira AI concierge in MYR.',
    description:
      `AUREVÉ ("Aw-reh-vay") is a technology-based luxury gifting platform engineered for young adults in Malaysia so buyers can compose and send a complete gift box online in under three minutes—solving scattered multi-shop buying, surprise add-on pricing, and slow manual Instagram DMs.

      At the core is a 7-step Budget-Aware Gift Builder with an active RM 100–RM 1,500 slider that filters out over-budget products by default while enforcing server-side MYR totals, weight, and physical box Capacity Units (CU). It pairs seamlessly with Mira—a zero-fabrication AI gifting concierge strictly grounded in live catalog inventory and pricing.

      Built with Next.js + TypeScript and tailored for Malaysia: 5-chapter scroll-scrubbed box storytelling (1080p desktop video & 60-frame WebP canvas on iOS), uncoated price-hidden gift slips, Klang Valley & nationwide zones, and DuitNow QR, Touch 'n Go eWallet, and Maybank checkout flows.`,
    tags: [
      { label: 'Next.js + TS',         color: '#5332C9' },
      { label: 'Mira AI Concierge',    color: '#5332C9' },
      { label: 'Budget-Smart Builder', color: '#FF5555' },
      { label: 'Server-Side MYR',      color: '#FF5555' },
      { label: 'DuitNow & TNG',        color: '#5332C9' },
      { label: 'University Project',   color: '#FF5555' },
    ],
    links: [
      {
        label: 'Live Demo',
        url:   'https://aureve-gifting-platform.vercel.app/',
        type:  'live',
      },
    ],
    note: {
      text: 'Created as a university assignment (Next.js + TypeScript functional prototype ready for commercial integration).',
      icon: '🎓',
    },
    modules: {
      label: '5 Core Platform Pillars:',
      items: [
        'Ready-Made Sets',
        'Budget-Smart Builder',
        'Mira AI Concierge',
        'Server-Side CU Fit',
        'DuitNow QR & TNG',
      ],
    },
    highlights: [
      'Curated collections cleanly separated across For Her, For Him, Bouquets, Chocolates & Cards',
      '7-step Budget-Smart Gift Builder (RM 100–1,500) with real-time box capacity (CU) & weight rules',
      'Zero-fabrication Mira AI concierge grounded strictly in live stock & MYR pricing',
      '5-chapter scroll-scrubbed box assembly story (1080p video on desktop, 60-frame WebP on mobile)',
      'Malaysian-first checkout (DuitNow QR, Touch \'n Go, Maybank) with price-hidden gift slips',
    ],
    assets:   ['/assets/projects/aureve/'],
    flagship: true,
    order:    2,
  },

  // ── FLAGSHIP 3 — Novellier ─────────────────────────────────
  {
    id:          'novellier',
    title:       'Novellier',
    subtitle:    'Luxury Retail Systems & Commerce Architecture',
    status:      'PILOT',
    statusLabel: 'System Pilot / In Progress',
    category:    'COMMERCE_ARCHITECTURE',
    summary:
      'A headless luxury commerce architecture featuring custom OMS inventory reconciliation, CRM automation, data analytics pipeline, and automated escalation to triage operations.',
    description:
      `Novellier is a luxury retail systems project focused on backend architecture design — not a storefront build. The objective is to model and implement the operational infrastructure that makes a premium e-commerce brand function without friction.
      
      **Architecture pillars:**
      - **Headless Commerce:** Decoupled frontend with a composable backend that can pivot to any CMS or presentation layer without touching business logic.
      - **Custom OMS (Order Management System):** Inventory reconciliation engine that syncs stock states across warehouse, 3PL, and storefront, preventing oversell and resolving discrepancy tickets automatically.
      - **CRM Automation:** Customer segmentation, re-engagement flows, and VIP escalation triggers based on purchase signals and lifetime value thresholds.
      - **Data Analytics Pipeline:** Transaction and behavioural data aggregation feeding into a reporting layer for business decision-making.
      - **Escalation Bridge:** Automatic ticket creation in the triage operations layer when anomalies (stock drift, payment gateway errors, fulfilment SLA breach) exceed defined thresholds.`,
    tags: [
      { label: 'Headless Commerce',    color: '#5332C9' },
      { label: 'OMS / Inventory',      color: '#5332C9' },
      { label: 'CRM Automation',       color: '#FF5555' },
      { label: 'Data Pipeline',        color: '#FF5555' },
      { label: 'Luxury Retail',        color: '#FF5555' },
      { label: 'Systems Architecture', color: '#5332C9' },
    ],
    links: [
      {
        label: 'Case Study (In Progress)',
        url:   '#',
        type:  'coming_soon',
      },
    ],
    modules: {
      label: '5 Core Architecture Modules:',
      items: [
        'Headless Commerce',
        'Custom OMS',
        'CRM Automation',
        'Analytics Pipeline',
        'SLA Escalation',
      ],
    },
    highlights: [
      'Headless luxury architecture — composable, CMS-agnostic',
      'Custom OMS: real-time inventory reconciliation across warehouse & 3PL',
      'CRM automation with VIP escalation and re-engagement logic',
      'Data analytics pipeline for executive reporting',
      'Auto-escalation bridge to triage operations on SLA breach',
    ],
    assets:   ['/assets/projects/novellier/'],
    flagship: true,
    order:    3,
  },
];

// ─── TOOLKIT ─────────────────────────────────────────────────
const tools: Tool[] = [
  // ── Using Now — AI Tools ─────────────────────────────────
  {
    id:          'claude',
    name:        'Claude',
    category:    'AI_TOOLS',
    proficiency: 'using_now',
    description: 'Primary AI reasoning partner for analysis, writing, and system design.',
  },
  {
    id:          'antigravity',
    name:        'Anti-Gravity',
    category:    'AI_TOOLS',
    proficiency: 'using_now',
    description: 'Agentic AI development environment — orchestrates complex multi-step workflows.',
  },

  // ── Using Now — Dev Tools ────────────────────────────────
  {
    id:          'vscode',
    name:        'VS Code',
    category:    'DEV_TOOLS',
    proficiency: 'using_now',
    description: 'Primary code editor for all development work.',
  },
  {
    id:          'github',
    name:        'GitHub',
    category:    'DEV_TOOLS',
    proficiency: 'using_now',
    description: 'Version control, project management, and collaboration.',
  },
  {
    id:          'git',
    name:        'Git',
    category:    'DEV_TOOLS',
    proficiency: 'using_now',
    description: 'Source control — branching, merging, and history tracking.',
  },
  {
    id:          'vite',
    name:        'Vite',
    category:    'DEV_TOOLS',
    proficiency: 'using_now',
    description: 'Fast frontend build tool and dev server.',
  },

  // ── Using Now — Languages ────────────────────────────────
  {
    id:          'typescript',
    name:        'TypeScript',
    category:    'LANGUAGES',
    proficiency: 'using_now',
    description: 'Typed superset of JavaScript for safer, scalable code.',
  },
  {
    id:          'sql',
    name:        'SQL',
    category:    'LANGUAGES',
    proficiency: 'using_now',
    description: 'Relational database querying, joins, and data extraction.',
  },
  {
    id:          'python-basics',
    name:        'Python (basics)',
    category:    'LANGUAGES',
    proficiency: 'using_now',
    description: 'Scripting, data manipulation, and automation basics.',
  },

  // ── Using Now — Frameworks ───────────────────────────────
  {
    id:          'react',
    name:        'React',
    category:    'FRAMEWORKS',
    proficiency: 'using_now',
    description: 'UI component library for building interactive interfaces.',
  },
  {
    id:          'nodejs',
    name:        'Node.js',
    category:    'FRAMEWORKS',
    proficiency: 'using_now',
    description: 'Server-side JavaScript runtime for backend scripting.',
  },
  {
    id:          'tailwindcss',
    name:        'Tailwind CSS',
    category:    'FRAMEWORKS',
    proficiency: 'using_now',
    description: 'Utility-first CSS framework for rapid UI construction.',
  },

  // ── Using Now — Data Tools ───────────────────────────────
  {
    id:          'google-sheets',
    name:        'Google Sheets',
    category:    'DATA_TOOLS',
    proficiency: 'using_now',
    description: 'Operational databases, trackers, and collaborative reporting.',
  },
  {
    id:          'excel',
    name:        'Excel',
    category:    'DATA_TOOLS',
    proficiency: 'using_now',
    description: 'Data validation, pivot tables, and business reporting.',
  },

  // ── Using Now — Methodology ──────────────────────────────
  {
    id:          'bpmn',
    name:        'BPMN 2.0',
    category:    'METHODOLOGY',
    proficiency: 'using_now',
    description: 'Business Process Model and Notation for workflow documentation.',
  },
  {
    id:          'uml',
    name:        'UML',
    category:    'METHODOLOGY',
    proficiency: 'using_now',
    description: 'Unified Modelling Language — use-case, sequence, and class diagrams.',
  },
  {
    id:          'itil',
    name:        'ITIL v4',
    category:    'METHODOLOGY',
    proficiency: 'using_now',
    description: 'IT service management framework for incident, change, and SLA design.',
  },
  {
    id:          'requirements-gathering',
    name:        'Requirements Gathering',
    category:    'METHODOLOGY',
    proficiency: 'using_now',
    description: 'Eliciting, structuring, and validating functional and non-functional requirements.',
  },
  {
    id:          'gap-analysis',
    name:        'Gap Analysis',
    category:    'METHODOLOGY',
    proficiency: 'using_now',
    description: 'Mapping current state vs. desired state to surface friction and inefficiency.',
  },
  {
    id:          'rca',
    name:        'Root-Cause Analysis',
    category:    'METHODOLOGY',
    proficiency: 'using_now',
    description: 'Structured investigation to find systemic causes behind operational failures.',
  },

  // ── Learning Next ────────────────────────────────────────
  {
    id:          'powerbi',
    name:        'Power BI',
    category:    'DATA_TOOLS',
    proficiency: 'learning_next',
    description: 'Business intelligence dashboards and interactive reporting.',
  },
  {
    id:          'tableau',
    name:        'Tableau',
    category:    'DATA_TOOLS',
    proficiency: 'learning_next',
    description: 'Data visualisation and analytics platform.',
  },
  {
    id:          'jira',
    name:        'Jira',
    category:    'DEV_TOOLS',
    proficiency: 'learning_next',
    description: 'Issue tracking and project management for agile workflows.',
  },
  {
    id:          'drawio',
    name:        'draw.io / Lucidchart',
    category:    'METHODOLOGY',
    proficiency: 'learning_next',
    description: 'Diagramming tools for process flows, architecture, and system maps.',
  },
  {
    id:          'advanced-sql',
    name:        'Advanced SQL',
    category:    'LANGUAGES',
    proficiency: 'learning_next',
    description: 'Window functions, CTEs, stored procedures, and query optimisation.',
  },
  {
    id:          'python-data',
    name:        'Python for Data Analysis',
    category:    'LANGUAGES',
    proficiency: 'learning_next',
    description: 'pandas, NumPy, and Matplotlib for structured data analysis.',
  },
];

// ─── FIELD EXPERIENCES (Including Flex App Operations) ───────
const events: EventItem[] = [
  // ── Flex App Operations ──────────────────────────────────
  {
    id:           'flex-operations',
    title:        'Flex App Operations',
    organiser:    'The Marvel, Be You — Dhaka',
    role:         'OFFICER',
    roleLabel:    'Customer Operations & Influencer Marketing',
    date:         'Aug 2025 – Apr 2026',
    description:
      `Dynamic operational and marketing role at a creator-economy platform. Managed frontline customer operations and resolved user escalations, while spearheading influencer marketing campaigns with prominent content creators in Bangladesh. Coordinated creator outreach, structured campaign performance tracking in Google Sheets, and aligned brand deliverables with operational timelines.`,
    tags:         ['Customer Operations', 'Influencer Marketing', 'Creator Campaigns', 'Brand Partnerships', 'Campaign Ops'],
    photos: [
      '/assets/flex/An event by Flex.jpeg',
      '/assets/flex/an event by Flex (2).jpeg',
      '/assets/flex/Eid Carnival Event By Flex.jpeg',
    ],
    certificates: [],
    hasCertificate: true,
  },

  // ── Rise Above All ───────────────────────────────────────
  {
    id:           'rise-above-all',
    title:        'Rise Above All',
    organiser:    'Don Sumdany',
    role:         'COORDINATOR',
    roleLabel:    'Event Operations & Coordination',
    date:         '2024 & 2025',
    description:
      `Premier annual national leadership summit drawing over 1,000 attendees per edition. Volunteered and coordinated across two consecutive annual summits (2024 and 2025), directing attendee flow management, stakeholder communication, and high-pressure operational logistics.`,
    attendees:    1000,
    tags:         ['Event Operations', 'Annual Summit', '1,000+ Attendees', 'Logistics'],
    photos: [
      '/assets/events/Rise Above All 2024 by Don Sumdany.jpeg',
      '/assets/events/Rise Above All 2025 by Don Sumdany.jpeg',
    ],
    certificates: [
      '/assets/events/Rise Above All Certificate.jpeg',
    ],
    hasCertificate: true,
  },

  // ── ICPC 2025 ────────────────────────────────────────────
  {
    id:        'icpc-2025',
    title:     'ICPC 2025 Preliminary',
    organiser: 'UCSI University (Bangladesh Branch Campus)',
    role:      'CONTESTANT',
    roleLabel: 'Contestant · Team UCSI_O(n^3)',
    date:      '2025',
    description:
      `Competed in the ICPC 2025 Preliminary Round hosted on-site at UCSI University (Bangladesh Branch Campus) as part of team UCSI_O(n^3). Solved complex algorithmic problems, runtime optimization, and logical constraint challenges under strict time pressure.`,
    tags:           ['ICPC', 'Competitive Programming', 'Algorithms', 'UCSI Bangladesh'],
    photos:         [],
    certificates: [
      '/assets/events/ICPC 2025 Certificate.jpeg',
    ],
    hasCertificate: true,
  },

  // ── IT Club — Publicity Secretary ────────────────────────
  {
    id:        'it-club-publicity',
    title:     'IT Club — Publicity Secretary',
    organiser: 'UCSI University (Bangladesh Branch Campus)',
    role:      'OFFICER',
    roleLabel: 'Publicity Secretary',
    date:      '2025',
    description:
      `Served as Publicity Secretary at UCSI University Bangladesh Branch Campus. Directed digital outreach, event communication channels, technical seminar marketing, and community engagement for the club.`,
    tags:           ['IT Club', 'Publicity', 'UCSI Bangladesh', 'Communications', 'Leadership'],
    photos:         [],
    certificates: [
      '/assets/events/IT Club Publicity Secretary Certificate.jpeg',
    ],
    hasCertificate: true,
  },
];

// ─── PERSONAL / OFF-THE-CLOCK ────────────────────────────────
const interests: PersonalInterest[] = [
  {
    id:    'networking',
    label: 'Networking',
    icon:  '🤝',
    note:  'Building genuine professional relationships across industries.',
  },
  {
    id:    'gaming',
    label: 'Gaming',
    icon:  '🎮',
    note:  'Strategic games, RPGs — systems thinking in disguise.',
  },
];

export const siteContent: SiteContent = {
  config,
  avatar,
  projects,
  tools,
  events,
  interests,
};

export { config, avatar, projects, tools, events, interests };
export default siteContent;
