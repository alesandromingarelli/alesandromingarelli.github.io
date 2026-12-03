// Portfolio content in English (published at the site root).
// Edit text and numbers here, then run `node build.mjs` to regenerate /docs.

export const site = {
  name: 'Alesandro Mingarelli',
  handle: 'alesandro.mingarelli',
  role: 'Lead Product Designer & Design Manager',
  email: 'alesandromingarelli@gmail.com',
  linkedin: 'https://www.linkedin.com/in/amingarelli/',
  location: 'Córdoba, Argentina',
  cv: 'cv/Alesandro-Mingarelli-CV-EN.pdf',
  description:
    'Lead Product Designer & Design Manager. I lead design teams that scale digital products, with clear processes, research-backed decisions and AI built into everyday work.',
};

export const home = {
  tag: 'UX/UI Manager @ PwC · Córdoba, Argentina',
  h1: 'Lead Product Designer & Design Manager.',
  h1Muted: 'Teams that scale, decisions backed by data.',
  lead:
    'I lead design teams that scale digital products, with clear processes, research-backed decisions and AI built into everyday work.',
  kpis: [
    ['Initiatives per quarter', '6 → 16'],
    ['AI adoption across the team', '100%'],
    ['Design system reuse', '84%'],
    ['Customs entry time', '−82%'],
  ],
  casesTitle: 'Five case studies, measured end to end.',
  casesLead:
    'Each case covers the problem, the decisions I made and what changed, with before-and-after numbers.',
  pillarsTitle: 'How I lead design teams',
  pillars: [
    ['People', 'Mentoring, career paths and biweekly 1:1s. Four years training designers as lead UX/UI instructor at CoderHouse.', '100%', 'annual team retention'],
    ['Operations', 'A single intake, critiques and shared templates to scale output without losing quality.', '18 → 9', 'days from request to handoff'],
    ['Product', 'Continuous discovery and dual-track work, so the roadmap rests on evidence rather than opinions.', '85%', 'features validated before development'],
    ['AI', 'An approved stack, validated prompts and AI Labs: AI as part of the team’s real work.', '12% → 100%', 'AI adoption across the team'],
  ],
  aboutTitle: 'From industrial design to leading digital design',
  about: [
    'I trained as an industrial designer (UNC), and that shapes how I think about products: understand how people use things, then design for that. I started leading people in 2015, before I designed my first interface, and that experience still shapes how I build teams.',
    'Since 2022 I’ve been UX/UI Manager at PwC, where I lead a team of 8 designers and built the design operations (DesignOps) that let us scale without losing quality. From 2021 to 2025 I was lead UX/UI instructor at CoderHouse.',
    'I focus on three things: clear processes, research-backed decisions, and generative AI as part of the team’s real work rather than an experiment.',
  ],
  experience: [
    ['Aug 2022 – present', 'UX/UI Manager', 'PwC'],
    ['Jun 2021 – Jun 2025', 'Lead UX/UI Instructor', 'CoderHouse'],
    ['Sep 2020 – Aug 2022', 'Lead UX/UI Designer', 'Coderio'],
    ['2018 – present', 'Product Designer', 'Freelance'],
  ],
  education: [
    ['Degree', 'Industrial Design', 'National University of Córdoba (UNC)'],
    ['Postgraduate', 'UX Research Specialization', 'Acámica'],
  ],
  tools: ['Figma', 'Framer', 'Design systems', 'Figma AI', 'Relume', 'Claude', 'Hotjar', 'Google Analytics', 'Maze', 'Jira', 'English C2'],
  contactTitle: 'Looking for someone to lead your design team?',
  contactAccent: 'Let’s talk.',
};

// tiles / side: [label, before, after, change]
export const cases = [
  {
    id: '01', slug: 'designops-pwc', illus: 'flow',
    tag: 'DesignOps · PwC',
    meta: 'Big Four consulting firm (PwC) · 2022 – present',
    title: 'From 6 to 16 initiatives per quarter with the same team',
    short: 'From 6 to 16 initiatives per quarter',
    sub: 'DesignOps at a Big Four consulting firm',
    value: '2.7x', caption: 'initiatives per quarter',
    spark: [100, 145, 210, 265],
    facts: [
      ['Company', 'Big Four consulting firm (PwC)'],
      ['Platforms', '25+ B2B products · 15,000+ users'],
      ['Period', 'Aug 2022 – present'],
      ['Role', 'UX/UI Manager & DesignOps Lead'],
      ['Team', '8 designers · 6 PMs · 45+ devs'],
    ],
    tiles: [
      ['Initiatives delivered per quarter', '6', '16', '2.7x'],
      ['Request-to-handoff cycle (business days)', '18', '9', '−50%'],
      ['Post-handoff rework (% of tickets)', '35%', '11%', '−24 pp'],
      ['Features validated before development', '20%', '85%', '+65 pp'],
    ],
    challenge:
      'The team had grown fast but worked in silos: every designer had their own workflow and there were no entry criteria for requests. Design joined the cycle late, without discovery, and PMs asked for screens at the last minute. The result was 35% rework, bottlenecks and an exhausted team.',
    decisions: [
      ['A single intake with weekly triage', 'Priority by impact, and no request gets in without minimum discovery. Initiatives fall into three levels (quick experiment, standard feature and new product), so not everything gets the same rigor.'],
      ['Shared rituals and standards', 'Design critiques focused on business and usability metrics; master Figma templates for discovery, research and handoff; and discovery and delivery running in parallel (dual-track).'],
      ['Growing the team', 'A career matrix and biweekly 1:1s tied to OKRs, so senior designers gain autonomy and the team doesn’t depend on my review.'],
    ],
    illusTitle: 'The process',
    chart: { title: 'Delivery speed index · baseline 100', values: [100, 145, 210, 265], labels: ['Q3 22', 'Q1 23', 'Q3 23', 'Q1 24'], fmt: ['100', '145', '210', '265'], yMax: 300 },
    side: [
      ['Time to market for core features (weeks)', '10', '5', '−50%'],
      ['PM satisfaction with Design (CSAT, 1–5)', '3.2', '4.7', '+1.5'],
      ['Annual team retention', '75%', '100%', '+25 pp'],
    ],
    note: 'An index of 265 means 2.7 times the baseline delivery capacity, with the same team.',
    learn: [
      'At first the intake was too rigid: PMs saw it as red tape and went back to asking for things over chat. I added a fast lane for tweaks under 4 hours.',
      'I stopped measuring screens delivered, because it rewarded shallow work, and started measuring complete discovery, rework and stakeholder satisfaction. I also co-created the rituals with the team, which explains much of the retention.',
    ],
    methods: ['Operational audit', 'eNPS and internal surveys', 'Capacity Kanban in Jira', 'Design critiques', 'Quarterly retros'],
    stakeholders: ['Practice partners', 'Product Managers', 'Engineering leads', 'Technology operations'],
  },
  {
    id: '02', slug: 'ia-generativa', illus: 'aistack',
    tag: 'Generative AI · PwC',
    meta: 'Big Four consulting firm (PwC) · 2024 – present',
    title: 'From 12% to 100% adoption: generative AI in the design workflow',
    short: 'From 12% to 100% AI adoption',
    sub: 'AI strategy and change management at a Big Four consulting firm',
    value: '3.3x', caption: 'prototypes tested with users per quarter',
    spark: [25, 62, 88, 100],
    facts: [
      ['Company', 'Big Four consulting firm (PwC)'],
      ['Scope', '12 B2B web and mobile projects'],
      ['Period', '2024 – present · 18 months'],
      ['Role', 'UX/UI Manager & AI Adoption Lead'],
      ['Team', '8 designers · 6 PMs · Security'],
    ],
    tiles: [
      ['Designers using AI in production workflows', '12%', '100%', '+88 pp'],
      ['Prototypes tested with users per quarter', '4', '13', '3.3x'],
      ['Architecture and wireframing (hours per project)', '24', '9', '−63%'],
      ['Interview synthesis (hours per study)', '16', '5', '−69%'],
    ],
    challenge:
      'Exploration, information architecture, microcopy and prototypes took up 50% of every sprint. At that cost, the team could test a single hypothesis per cycle. AI use was isolated and informal, and it raised concerns about data security and quality.',
    decisions: [
      ['A secure stack approved with Security', 'Figma AI, Relume for sitemaps and wireframes, Adobe Firefly for assets, and Claude or ChatGPT with anonymized prompts for research synthesis.'],
      ['A library of validated prompts', 'Templates by use case (interview synthesis, edge cases, UX writing), with domain glossaries and a living playbook that is part of every new designer’s onboarding.'],
      ['Biweekly AI Labs', 'Each designer showed a real problem solved with AI. That is what broke the team’s resistance.'],
    ],
    illusTitle: 'How we work',
    chart: { title: 'Team adoption of the AI stack · %', values: [25, 62, 88, 100], labels: ['Month 1', 'Month 3', 'Month 6', 'Month 12'], fmt: ['25%', '62%', '88%', '100%'], yMax: 110 },
    side: [
      ['Variants explored before testing (per flow)', '2', '5', '2.5x'],
      ['Synthesis of one interview round (days)', '3', '0.5', '−83%'],
    ],
    note: 'The pilot started with 2 leads; by month 12 the stack was part of the team’s standard workflow.',
    learn: [
      'Asking the team to use AI without concrete examples didn’t move the needle; showing how mapping architecture and flows in Relume went from 2 days to 3 hours did.',
      'We also set limits: AI-generated final UI broke the design system, so AI stayed in early architecture, content variants and synthesis. And microcopy without business context came out generic, so we added glossaries and a UX writing review.',
    ],
    methods: ['Time benchmark by stage', 'AI Labs', 'Heuristic evaluation of outputs', 'Adoption surveys'],
    stakeholders: ['Technology leaders', 'Compliance and data security', 'Product Managers'],
  },
  {
    id: '03', slug: 'design-system', illus: 'ds',
    tag: 'Design system · Coderio',
    meta: 'International software factory · 2020 – 2022',
    title: 'One design system for four squads: from 22% to 84% reuse',
    short: 'One design system for four squads',
    sub: 'Systems and engineering collaboration at an international software factory',
    value: '84%', caption: 'component reuse, up from 22%',
    spark: [22, 54, 73, 84],
    facts: [
      ['Company', 'International software factory (Coderio)'],
      ['Clients', 'SaaS, fintech and e-commerce · US and LATAM'],
      ['Period', 'Sep 2020 – Aug 2022'],
      ['Role', 'Lead UX/UI Designer'],
      ['Team', '5 designers · 30+ devs · 4 squads'],
    ],
    tiles: [
      ['Component reuse in new views', '22%', '84%', '+62 pp'],
      ['Handoff and clarifications (hours per sprint)', '14', '8', '−43%'],
      ['Tickets returned by QA for UI inconsistencies', '40%', '12%', '−28 pp'],
      ['UI bugs in production per month', '24', '5', '−79%'],
    ],
    challenge:
      'Each squad built its components from scratch, so the same element looked and behaved differently in every product. Developers lost hours interpreting specs, and visual QA returned 40% of tickets. That fragmentation also hurt end-user onboarding.',
    decisions: [
      ['Start with an audit, not a library', 'I reviewed the 4 main products and prioritized 35 core components with the 80/20 rule, instead of designing hundreds of pieces at once.'],
      ['Semantic tokens synced with code', 'Color, typography, spacing and states, ready for multi-brand theming and with WCAG 2.1 AA built into the base tokens.'],
      ['Governance shared with engineering', 'Design-dev pairing before closing each sprint, a system champion in every squad, federated contributions and 15% of sprint capacity reserved for evolving the system.'],
    ],
    illusTitle: 'The system',
    chart: { title: 'Design system coverage · %', values: [22, 54, 73, 84], labels: ['Q1 21', 'Q2 21', 'Q3 21', 'Q4 21'], fmt: ['22%', '54%', '73%', '84%'], yMax: 100 },
    side: [
      ['Front-end build time for a standard view (days)', '5', '2.8', '−44%'],
      ['Components meeting WCAG 2.1 AA', '45%', '96%', '+51 pp'],
    ],
    note: 'Milestones: audit and base tokens (Q1), core kit of 35 components (Q2), rollout to the 4 squads (Q3) and governance with WCAG 2.1 (Q4).',
    learn: [
      'Nobody read documentation kept in separate files; it worked once it lived inside the Figma components, with clear properties and do/don’t examples.',
      'Version 1 shipped without a support channel and developers kept creating local variants, until we added a dedicated channel and weekly 30-minute reviews. We also designed resilient variants from the start, because components like product cards broke with long titles or badges.',
    ],
    methods: ['UI audit', 'Component inventory', 'Atomic design', 'Tokens in Figma and Zeplin', 'Component usability tests', 'Cycle metrics in Jira'],
    stakeholders: ['VP of Engineering', 'Front-end tech leads', 'International Product Owners'],
  },
  {
    id: '04', slug: 'plataforma-aduanera', illus: 'customs',
    tag: 'Product 0 to 1 · AI',
    meta: 'Independent project · B2B SaaS · 2026',
    title: 'From 3.5 hours to 38 minutes per customs entry: an AI customs platform',
    short: 'From 3.5 hours to 38 minutes per entry',
    sub: 'A product from zero to production, with human review over the AI',
    value: '−82%', caption: 'time per customs entry',
    spark: [210, 110, 55, 38],
    facts: [
      ['Client', 'Logistics and foreign trade (independent)'],
      ['Users', '450+ companies: importers and customs brokers'],
      ['Period', '2026 · 6 months'],
      ['Role', 'Principal Product Designer & Product Architect'],
      ['Team', '1 designer · 1 PM/founder · 3 engineers'],
    ],
    tiles: [
      ['Time per customs entry (minutes)', '210', '38', '−82%'],
      ['Errors in critical data entry', '18%', '2.5%', '−15.5 pp'],
      ['Fields accepted without full manual review', '15%', '88%', '+73 pp'],
      ['Onboarding completed without support', '48%', '89%', '+41 pp'],
    ],
    challenge:
      'Operators handled customs documents, tariff classification and inventory across scattered spreadsheets and PDFs. A single customs entry could take up to 3.5 hours, with the risk of fines for data errors. On top of that, setting up an operation required 45 fields, and many users abandoned the initial setup.',
    decisions: [
      ['AI-assisted intake with human review', 'The interface highlights only low-confidence fields, with a confidence traffic light and the data source cited next to the original PDF.'],
      ['A single exception-based control panel', 'It brings inventory and tax status together, removed 6 intermediate screens and shows 3 critical indicators. Onboarding moved to progressive disclosure, with autofill from the PDF.'],
      ['Validate before writing code', 'High-fidelity prototypes with 12 real customs brokers, then funnels and heatmaps to iterate during the first weeks in production.'],
    ],
    illusTitle: 'What it looks like',
    chart: { title: 'Average time per customs entry · minutes', values: [210, 110, 55, 38], labels: ['Month 1', 'Month 3', 'Month 5', 'Month 6'], fmt: ['210', '110', '55', '38'], yMax: 240 },
    side: [
      ['First-week activation', '34%', '76%', '+42 pp'],
      ['Support tickets per week', '42', '9', '−79%'],
      ['NPS of active users', '18', '64', '+46'],
    ],
    note: 'Usability measured with SUS also went from 54 to 84 out of 100.',
    learn: [
      'The first prototype showed too much technical detail about the extraction and confused users; reducing it to a confidence traffic light sped up approvals.',
      'When the AI filled in fields without explaining where they came from, users distrusted it and checked everything anyway; citing the PDF directly removed that double review. And experts didn’t want less data, they wanted a hierarchy that quickly shows what needs their attention.',
    ],
    methods: ['Contextual inquiry', 'Service blueprint', 'Prototyping in Figma and Framer', 'Moderated usability tests', 'Hotjar and Google Analytics'],
    stakeholders: ['Founders', 'Foreign trade specialists', 'AI engineering', 'Beta users'],
  },
  {
    id: '05', slug: 'wong-ecommerce', illus: 'shop',
    tag: 'Conversion · wong.pe',
    meta: 'wong.pe · VTEX e-commerce · 2026',
    title: 'Conversion from 1.4% to 3.1%: a frictionless catalog and checkout',
    short: 'Conversion from 1.4% to 3.1%',
    sub: 'Redesigning the shopping experience of wong.pe, an e-commerce site built on VTEX',
    value: '2.2x', caption: 'visit-to-purchase conversion',
    spark: [1.4, 2.1, 2.8, 3.1],
    facts: [
      ['Client', 'wong.pe · Peru'],
      ['Platform', 'VTEX · responsive web · 18,000+ users/month'],
      ['Period', '2026 · 6 months'],
      ['Role', 'Principal Product Designer'],
      ['Team', '1 designer · 1 PM · 3 engineers'],
    ],
    tiles: [
      ['Visit-to-purchase conversion', '1.4%', '3.1%', '2.2x'],
      ['Checkout abandonment', '68%', '39%', '−29 pp'],
      ['Average order value (index, base 100)', '100', '124', '+24%'],
    ],
    challenge:
      '68% of carts were abandoned and mobile conversion was low. Navigation was confusing, search didn’t tolerate typos and checkout had 5 steps with mandatory sign-up.',
    decisions: [
      ['Find products faster', 'I rebuilt the category architecture and added predictive search and dynamic filters, designed mobile-first.'],
      ['A progressive 2-step checkout', 'With guest checkout and the shipping cost visible from the cart.'],
      ['Validate every flow with data', 'Heatmaps and recordings in Hotjar, funnels in Google Analytics and usability tests with real shoppers.'],
    ],
    chart: { title: 'Visit-to-purchase conversion · %', values: [1.4, 2.1, 2.8, 3.1], labels: ['Month 1', 'Month 3', 'Month 5', 'Month 6'], fmt: ['1.4%', '2.1%', '2.8%', '3.1%'], yMax: 3.5 },
    side: [],
    note: 'Month 3: new search and mobile product page. Month 5: 2-step checkout with guest purchase. Month 6: optimization in production.',
    learn: [
      'Too many cross-sell recommendations inside checkout distracted shoppers and raised abandonment. We moved cross-sell to the cart panel and kept checkout free of distractions; average order value grew from there too.',
    ],
    methods: ['Funnel analysis', 'Heatmaps and recordings', 'Tree testing', 'Prototyping in Figma and Framer', 'Usability tests'],
    stakeholders: ['Founders', 'Operations and logistics', 'Development', 'Shoppers'],
  },
];
