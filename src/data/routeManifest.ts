export interface RouteDefinition {
  path: string;
  canonicalUrl: string;
  title: string;
  description: string;
  ogImage: string;
  keywords: string[];
  schemaType: 'WebSite' | 'CollectionPage' | 'SoftwareApplication' | 'Product' | 'CreativeWork' | 'VideoObject' | 'TechArticle' | 'BlogPosting' | 'AboutPage' | 'ContactPage';
  isCanonical: boolean;
  redirectTo?: string;
  lastModified?: string;
}

export const DOMAIN = 'https://geddadadevicharan.vercel.app';

export const routeManifest: RouteDefinition[] = [
  // 1. Homepage
  {
    path: '/',
    canonicalUrl: `${DOMAIN}/`,
    title: 'Geddada Devicharan — Digital Product Builder, Video Editor & Creator',
    description: 'Independent freelance video editor, motion designer (DaVinci Resolve 20 Certified Colorist — 94%), and digital product builder serving Visakhapatnam (Vizag), Visakhagram & remote clients worldwide.',
    ogImage: `${DOMAIN}/og/og-home.png`,
    keywords: ['Geddada Devicharan', 'imdvichrn', 'video editor Vizag', 'DaVinci Resolve Studio', 'Visakhapatnam', 'Vizag', 'Visakhagram', 'digital systems', 'ExamFlowOS', 'Perfect Pack'],
    schemaType: 'WebSite',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // 2. Works Hub
  {
    path: '/works',
    canonicalUrl: `${DOMAIN}/works`,
    title: 'Works & Case Studies — Geddada Devicharan',
    description: 'Documented case studies and digital product architecture across ExamFlowOS, DaVinci Resolve post-production, managed client websites, and business systems.',
    ogImage: `${DOMAIN}/og/og-works.png`,
    keywords: ['Geddada Devicharan works', 'ExamFlowOS case study', 'video post-production', 'managed websites', 'business systems'],
    schemaType: 'CollectionPage',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // 3. Disciplines: Software
  {
    path: '/software',
    canonicalUrl: `${DOMAIN}/software`,
    title: 'Software & Digital Products — Geddada Devicharan',
    description: 'Free student CBT platform (ExamFlowOS for AP & TG entrance exams) and native DaVinci Resolve creative toolkits built by Geddada Devicharan.',
    ogImage: `${DOMAIN}/og/og-software.png`,
    keywords: ['ExamFlowOS', 'CBT testing engine', 'software products', 'Google Drive cloud backup', 'Geddada Devicharan software'],
    schemaType: 'CollectionPage',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // 4. Disciplines: Video
  {
    path: '/video',
    canonicalUrl: `${DOMAIN}/video`,
    title: 'Video Editing & Post-Production — Geddada Devicharan',
    description: 'Commercial post-production operating in DaVinci Resolve Studio on macOS (DaVinci Resolve 20 Certified Colorist — 94% score): raw footage in to finished edit out.',
    ogImage: `${DOMAIN}/og/og-video.png`,
    keywords: ['video editing', 'color grading', 'DaVinci Resolve Studio', 'Fairlight audio', 'video editor Vizag', 'Geddada Devicharan video'],
    schemaType: 'CollectionPage',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // 5. Disciplines: Web
  {
    path: '/web',
    canonicalUrl: `${DOMAIN}/web`,
    title: 'Websites & Digital Presence — Geddada Devicharan',
    description: 'Full-stack web architecture, technical SEO, and ongoing operational stewardship for Sri Lahari Studios, Annapurna Foundation, and commercial clients.',
    ogImage: `${DOMAIN}/og/og-web.png`,
    keywords: ['managed websites', 'technical SEO', 'web development', 'Sri Lahari Studios', 'Annapurna Foundation'],
    schemaType: 'CollectionPage',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // 6. Disciplines: Systems
  {
    path: '/systems',
    canonicalUrl: `${DOMAIN}/systems`,
    title: 'Business Systems & Automation — Geddada Devicharan',
    description: 'Practical digital operations, event-driven webhooks, n8n automations, and inquiry routing pipelines for businesses.',
    ogImage: `${DOMAIN}/og/og-systems.png`,
    keywords: ['business systems', 'n8n automation', 'event-driven webhooks', 'inquiry routing', 'digital operations'],
    schemaType: 'CollectionPage',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // 7. Writing & Build Logs
  {
    path: '/writing',
    canonicalUrl: `${DOMAIN}/writing`,
    title: 'Writing & Build Logs — Geddada Devicharan',
    description: 'Engineering notes, software architecture case studies, spaced repetition research, and post-production essays by Geddada Devicharan.',
    ogImage: `${DOMAIN}/og/og-writing.png`,
    keywords: ['software architecture notes', 'build in public', 'technical SEO case study', 'spaced repetition essay'],
    schemaType: 'CollectionPage',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // 8. Capabilities / Skills Index
  {
    path: '/skills',
    canonicalUrl: `${DOMAIN}/skills`,
    title: 'Technical Capabilities & Disciplines — Geddada Devicharan',
    description: 'Concrete inventory of capabilities across Software Engineering, Video Post-Production, Technical SEO, and Electrical Engineering.',
    ogImage: `${DOMAIN}/og/og-skills.png`,
    keywords: ['Geddada Devicharan skills', 'software development', 'video post-production', 'B.Tech EEE'],
    schemaType: 'CollectionPage',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // 9. Experiments Hub
  {
    path: '/experiments',
    canonicalUrl: `${DOMAIN}/experiments`,
    title: 'Product Lab & Research Experiments — Geddada Devicharan',
    description: 'Cognitive psychology models, CLI automation, clean energy studies, and disciplined personal research experiments.',
    ogImage: `${DOMAIN}/og/og-experiments.png`,
    keywords: ['SM-2 spaced repetition', 'DaVinci CLI automation', 'circadian focus', 'product lab'],
    schemaType: 'CollectionPage',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // 10. About
  {
    path: '/about',
    canonicalUrl: `${DOMAIN}/about`,
    title: 'About Geddada Devicharan — Digital Product Builder · Video Editor · Digital Systems',
    description: 'Background, B.Tech EEE education, DaVinci Resolve 20 certification (94%), systems philosophy, and work history of Geddada Devicharan (@imdvichrn).',
    ogImage: `${DOMAIN}/og/og-about.png`,
    keywords: ['About Geddada Devicharan', 'imdvichrn biography', 'B.Tech EEE', 'digital systems engineer'],
    schemaType: 'AboutPage',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // 11. Contact
  {
    path: '/contact',
    canonicalUrl: `${DOMAIN}/contact`,
    title: 'Contact & Direct Communication — Geddada Devicharan',
    description: 'Get in touch with Geddada Devicharan in Visakhapatnam (Vizag) / Visakhagram or remotely worldwide for video editing, software products, or web systems.',
    ogImage: `${DOMAIN}/og/og-contact.png`,
    keywords: ['Contact Geddada Devicharan', 'hire video editor', 'software development consulting'],
    schemaType: 'ContactPage',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // 12. Case Study: ExamFlowOS
  {
    path: '/works/examflow-os',
    canonicalUrl: `${DOMAIN}/works/examflow-os`,
    title: 'ExamFlowOS Case Study — Free CBT Exam Platform | Geddada Devicharan',
    description: 'Full case study on ExamFlowOS: free competitive exam CBT platform for AP & TG entrance exam students with client-owned Google Drive cloud backup architecture.',
    ogImage: `${DOMAIN}/og/og-examflowos.png`,
    keywords: ['ExamFlowOS', 'AP ECET prep', 'TG ECET prep', 'ICET exam prep', 'CBT test simulator'],
    schemaType: 'SoftwareApplication',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // 13. Case Study: Perfect Pack
  {
    path: '/works/perfect-pack',
    canonicalUrl: `${DOMAIN}/works/perfect-pack`,
    title: 'Perfect Pack for DaVinci Resolve — Post-Production Toolkit | Geddada Devicharan',
    description: 'DaVinci Resolve Studio asset toolkit featuring cinematic presets, sound design, motion titles, and DRFX macros crafted from commercial post-production workflows.',
    ogImage: `${DOMAIN}/og/og-perfectpack.png`,
    keywords: ['Perfect Pack', 'DaVinci Resolve presets', 'DRFX macros', 'editing toolkit', 'video presets'],
    schemaType: 'Product',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // 14. Case Study: Annapurna Foundation
  {
    path: '/works/annapurna-foundation',
    canonicalUrl: `${DOMAIN}/works/annapurna-foundation`,
    title: 'Annapurna Foundation — NGO Web & Media Operating System | Geddada Devicharan',
    description: 'Building and managing the digital presence, video media, and web platform for Annapurna Foundation non-profit.',
    ogImage: `${DOMAIN}/og/og-annapurna.png`,
    keywords: ['Annapurna Foundation', 'NGO website', 'food seva digital presence', 'Geddada Devicharan NGO work'],
    schemaType: 'CreativeWork',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // 15. Case Study: Video Editing Post-Production
  {
    path: '/works/video-editing-post-production',
    canonicalUrl: `${DOMAIN}/works/video-editing-post-production`,
    title: 'Video Post-Production Pipeline — DaVinci Resolve Studio | Geddada Devicharan',
    description: 'Commercial video editing, node-based color grading, and Fairlight audio mastering in DaVinci Resolve Studio on macOS (Certified Resolve 20 User · 94%).',
    ogImage: `${DOMAIN}/og/og-video-postproduction.png`,
    keywords: ['DaVinci Resolve color grading', 'Fairlight audio mastering', 'video editor Vizag', 'raw footage to final edit'],
    schemaType: 'VideoObject',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // 16. Case Study: Sri Lahari Studios
  {
    path: '/works/sri-lahari-studios',
    canonicalUrl: `${DOMAIN}/works/sri-lahari-studios`,
    title: 'Sri Lahari Studios — Digital Business OS | Geddada Devicharan',
    description: 'Digital operating system, web platform, branding, local SEO, and inquiry automation for Sri Lahari Studios.',
    ogImage: `${DOMAIN}/og/og-sri-lahari.png`,
    keywords: ['Sri Lahari Studios', 'photography studio OS', 'local SEO Vizag', 'inquiry automation'],
    schemaType: 'CreativeWork',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // 17. Case Study: Managed Client Websites
  {
    path: '/works/managed-websites',
    canonicalUrl: `${DOMAIN}/works/managed-websites`,
    title: 'Managed Client Websites & Stewardship | Geddada Devicharan',
    description: 'Full-stack web engineering, technical SEO, reliable uptime maintenance, and sitemap infrastructure for active commercial and community websites.',
    ogImage: `${DOMAIN}/og/og-managed-websites.png`,
    keywords: ['managed websites', 'client website engineering', 'technical SEO maintenance'],
    schemaType: 'CreativeWork',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // 18. Case Study: Business Systems Automation
  {
    path: '/works/business-systems-automation',
    canonicalUrl: `${DOMAIN}/works/business-systems-automation`,
    title: 'Business Systems & Workflow Automation | Geddada Devicharan',
    description: 'Event-driven webhooks, n8n automations, and lead triage pipelines eliminating operational drag.',
    ogImage: `${DOMAIN}/og/og-business-systems.png`,
    keywords: ['n8n automation', 'webhook pipelines', 'lead triage automation', 'business systems'],
    schemaType: 'CreativeWork',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // 19. Blog Article: ExamFlowOS Journey
  {
    path: '/works/examflow-os/blog/examflowos-journey',
    canonicalUrl: `${DOMAIN}/works/examflow-os/blog/examflowos-journey`,
    title: 'Building ExamFlowOS: PYQs & CBT Engine | Geddada Devicharan',
    description: 'How Geddada Devicharan (@imdvichrn) built ExamFlowOS — a structured CBT platform for AP & TG entrance exams.',
    ogImage: `${DOMAIN}/og/og-blog-examflowos-journey.png`,
    keywords: ['Building ExamFlowOS', 'previous year question papers', 'AP entrance exams', 'CBT practice'],
    schemaType: 'BlogPosting',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // 20. Blog Article: ExamFlowOS Guide
  {
    path: '/works/examflow-os/blog/examflowos-all-in-one-exam-prep-app-ap-tg-ecet-icet-polycet',
    canonicalUrl: `${DOMAIN}/works/examflow-os/blog/examflowos-all-in-one-exam-prep-app-ap-tg-ecet-icet-polycet`,
    title: 'ExamFlowOS: All-in-One AP/TG Exam Prep App | Geddada Devicharan',
    description: 'ExamFlowOS combines PYQs, CBT practice, flashcards, and spaced repetition into one app for AP/TG ECET, ICET & POLYCET prep.',
    ogImage: `${DOMAIN}/og/og-blog-examflowos-guide.png`,
    keywords: ['ExamFlowOS guide', 'AP ECET study app', 'TG ECET CBT test', 'spaced repetition flashcards'],
    schemaType: 'BlogPosting',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // 21. Experiment Detail: SM-2 Recall
  {
    path: '/experiments/sm2-cbt-recall',
    canonicalUrl: `${DOMAIN}/experiments/sm2-cbt-recall`,
    title: 'Adaptive Spaced Repetition (SM-2 Variant) for Competitive CBT Recall | Experiments | Geddada Devicharan',
    description: 'Empirical modeling of memory retention intervals for Andhra Pradesh and Telangana entrance exam prep—tuning SM-2 ease factors to reduce student burnout.',
    ogImage: `${DOMAIN}/og/og-exp-sm2-recall.png`,
    keywords: ['SM-2 algorithm experiment', 'spaced repetition CBT', 'cognitive recall research'],
    schemaType: 'TechArticle',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // 22. Experiment Detail: DaVinci CLI
  {
    path: '/experiments/local-cli-davinci-automation',
    canonicalUrl: `${DOMAIN}/experiments/local-cli-davinci-automation`,
    title: 'Local CLI & Automated Timeline Scaffolding for DaVinci Resolve | Experiments | Geddada Devicharan',
    description: 'Designing local shell tools and Python/Lua scripting utilities for DaVinci Resolve Studio on macOS to automate project bin structuring and color node templates.',
    ogImage: `${DOMAIN}/og/og-exp-davinci-cli.png`,
    keywords: ['DaVinci Resolve scripting', 'macOS editing CLI', 'Python timeline automation'],
    schemaType: 'TechArticle',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // 23. Experiment Detail: MPPT Solar Microgrid
  {
    path: '/experiments/mppt-solar-microgrid',
    canonicalUrl: `${DOMAIN}/experiments/mppt-solar-microgrid`,
    title: 'MPPT Optimization & Clean Energy Microgrid Efficiency Notes | Experiments | Geddada Devicharan',
    description: 'Electrical engineering inquiry into Maximum Power Point Tracking (MPPT) algorithms, inverter harmonic distortion, and decentralized photovoltaic solar conversion.',
    ogImage: `${DOMAIN}/og/og-exp-mppt-solar.png`,
    keywords: ['MPPT solar microgrid', 'photovoltaic inverter', 'EEE power systems'],
    schemaType: 'TechArticle',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // 24. Experiment Detail: Circadian Focus Stamina
  {
    path: '/experiments/circadian-focus-stamina',
    canonicalUrl: `${DOMAIN}/experiments/circadian-focus-stamina`,
    title: 'Circadian Phase Timing & Deep Focus Stamina Protocols | Experiments | Geddada Devicharan',
    description: 'Self-directed personal inquiry observing how morning solar light timing, sleep regularity, and deliberate focus blocks impact long-session engineering and editing stamina.',
    ogImage: `${DOMAIN}/og/og-exp-circadian.png`,
    keywords: ['circadian protocol', 'focus block architecture', 'deep work stamina'],
    schemaType: 'TechArticle',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // 25. Experiment Detail: Cellular Longevity
  {
    path: '/experiments/cellular-longevity-senescence',
    canonicalUrl: `${DOMAIN}/experiments/cellular-longevity-senescence`,
    title: 'Cellular Senescence & Metabolic Signaling Pathways (Personal Reading) | Experiments | Geddada Devicharan',
    description: 'Personal exploratory literature synthesis studying biological energy allocation, cellular autophagy, and metabolic resilience research.',
    ogImage: `${DOMAIN}/og/og-exp-longevity.png`,
    keywords: ['cellular senescence', 'autophagy literature review', 'longevity science notes'],
    schemaType: 'TechArticle',
    isCanonical: true,
    lastModified: '2026-10-22',
  },

  // Legacy Aliases (mapped to canonical targets)
  {
    path: '/work',
    canonicalUrl: `${DOMAIN}/works`,
    title: 'Works & Case Studies — Geddada Devicharan',
    description: 'Documented case studies and digital product architecture across ExamFlowOS, DaVinci Resolve post-production, managed client websites, and business systems.',
    ogImage: `${DOMAIN}/og/og-works.png`,
    keywords: ['Geddada Devicharan works'],
    schemaType: 'CollectionPage',
    isCanonical: false,
    redirectTo: '/works',
  },
  {
    path: '/projects',
    canonicalUrl: `${DOMAIN}/works`,
    title: 'Works & Case Studies — Geddada Devicharan',
    description: 'Documented case studies and digital product architecture.',
    ogImage: `${DOMAIN}/og/og-works.png`,
    keywords: ['Geddada Devicharan works'],
    schemaType: 'CollectionPage',
    isCanonical: false,
    redirectTo: '/works',
  },
  {
    path: '/project/examflow-os',
    canonicalUrl: `${DOMAIN}/works/examflow-os`,
    title: 'ExamFlowOS Case Study — Free CBT Exam Platform | Geddada Devicharan',
    description: 'Full case study on ExamFlowOS: free competitive exam CBT platform.',
    ogImage: `${DOMAIN}/og/og-examflowos.png`,
    keywords: ['ExamFlowOS'],
    schemaType: 'SoftwareApplication',
    isCanonical: false,
    redirectTo: '/works/examflow-os',
  },
  {
    path: '/projects/examflow-os',
    canonicalUrl: `${DOMAIN}/works/examflow-os`,
    title: 'ExamFlowOS Case Study — Free CBT Exam Platform | Geddada Devicharan',
    description: 'Full case study on ExamFlowOS: free competitive exam CBT platform.',
    ogImage: `${DOMAIN}/og/og-examflowos.png`,
    keywords: ['ExamFlowOS'],
    schemaType: 'SoftwareApplication',
    isCanonical: false,
    redirectTo: '/works/examflow-os',
  },
  {
    path: '/perfect-pack',
    canonicalUrl: `${DOMAIN}/works/perfect-pack`,
    title: 'Perfect Pack for DaVinci Resolve — Post-Production Toolkit | Geddada Devicharan',
    description: 'DaVinci Resolve Studio asset toolkit featuring cinematic presets.',
    ogImage: `${DOMAIN}/og/og-perfectpack.png`,
    keywords: ['Perfect Pack'],
    schemaType: 'Product',
    isCanonical: false,
    redirectTo: '/works/perfect-pack',
  },
  {
    path: '/project/perfect-pack',
    canonicalUrl: `${DOMAIN}/works/perfect-pack`,
    title: 'Perfect Pack for DaVinci Resolve — Post-Production Toolkit | Geddada Devicharan',
    description: 'DaVinci Resolve Studio asset toolkit featuring cinematic presets.',
    ogImage: `${DOMAIN}/og/og-perfectpack.png`,
    keywords: ['Perfect Pack'],
    schemaType: 'Product',
    isCanonical: false,
    redirectTo: '/works/perfect-pack',
  },
  {
    path: '/projects/perfect-pack',
    canonicalUrl: `${DOMAIN}/works/perfect-pack`,
    title: 'Perfect Pack for DaVinci Resolve — Post-Production Toolkit | Geddada Devicharan',
    description: 'DaVinci Resolve Studio asset toolkit featuring cinematic presets.',
    ogImage: `${DOMAIN}/og/og-perfectpack.png`,
    keywords: ['Perfect Pack'],
    schemaType: 'Product',
    isCanonical: false,
    redirectTo: '/works/perfect-pack',
  },
  {
    path: '/project/annapurna-foundation',
    canonicalUrl: `${DOMAIN}/works/annapurna-foundation`,
    title: 'Annapurna Foundation — NGO Web & Media Operating System | Geddada Devicharan',
    description: 'Building and managing the digital presence for Annapurna Foundation non-profit.',
    ogImage: `${DOMAIN}/og/og-annapurna.png`,
    keywords: ['Annapurna Foundation'],
    schemaType: 'CreativeWork',
    isCanonical: false,
    redirectTo: '/works/annapurna-foundation',
  },
  {
    path: '/projects/annapurna-foundation',
    canonicalUrl: `${DOMAIN}/works/annapurna-foundation`,
    title: 'Annapurna Foundation — NGO Web & Media Operating System | Geddada Devicharan',
    description: 'Building and managing the digital presence for Annapurna Foundation non-profit.',
    ogImage: `${DOMAIN}/og/og-annapurna.png`,
    keywords: ['Annapurna Foundation'],
    schemaType: 'CreativeWork',
    isCanonical: false,
    redirectTo: '/works/annapurna-foundation',
  },
  {
    path: '/project/video-editing-post-production',
    canonicalUrl: `${DOMAIN}/works/video-editing-post-production`,
    title: 'Video Post-Production Pipeline — DaVinci Resolve Studio | Geddada Devicharan',
    description: 'Commercial video editing in DaVinci Resolve Studio.',
    ogImage: `${DOMAIN}/og/og-video-postproduction.png`,
    keywords: ['video editing'],
    schemaType: 'VideoObject',
    isCanonical: false,
    redirectTo: '/works/video-editing-post-production',
  },
  {
    path: '/projects/video-editing-post-production',
    canonicalUrl: `${DOMAIN}/works/video-editing-post-production`,
    title: 'Video Post-Production Pipeline — DaVinci Resolve Studio | Geddada Devicharan',
    description: 'Commercial video editing in DaVinci Resolve Studio.',
    ogImage: `${DOMAIN}/og/og-video-postproduction.png`,
    keywords: ['video editing'],
    schemaType: 'VideoObject',
    isCanonical: false,
    redirectTo: '/works/video-editing-post-production',
  },
  {
    path: '/project/examflow-os/blog/examflowos-journey',
    canonicalUrl: `${DOMAIN}/works/examflow-os/blog/examflowos-journey`,
    title: 'Building ExamFlowOS: PYQs & CBT Engine | Geddada Devicharan',
    description: 'How Geddada Devicharan (@imdvichrn) built ExamFlowOS.',
    ogImage: `${DOMAIN}/og/og-blog-examflowos-journey.png`,
    keywords: ['Building ExamFlowOS'],
    schemaType: 'BlogPosting',
    isCanonical: false,
    redirectTo: '/works/examflow-os/blog/examflowos-journey',
  },
  {
    path: '/project/examflow-os/blog/examflowos-all-in-one-exam-prep-app-ap-tg-ecet-icet-polycet',
    canonicalUrl: `${DOMAIN}/works/examflow-os/blog/examflowos-all-in-one-exam-prep-app-ap-tg-ecet-icet-polycet`,
    title: 'ExamFlowOS: All-in-One AP/TG Exam Prep App | Geddada Devicharan',
    description: 'Comprehensive guide to ExamFlowOS.',
    ogImage: `${DOMAIN}/og/og-blog-examflowos-guide.png`,
    keywords: ['ExamFlowOS guide'],
    schemaType: 'BlogPosting',
    isCanonical: false,
    redirectTo: '/works/examflow-os/blog/examflowos-all-in-one-exam-prep-app-ap-tg-ecet-icet-polycet',
  },
  {
    path: '/writing/examflowos-10000-registrations',
    canonicalUrl: `${DOMAIN}/writing/examflowos-10000-registrations`,
    title: 'The Story Behind ExamFlowOS & Long-Term Trust | Devicharan Geddada',
    description: 'From an outline in late 2025 to a free, browser-first CBT platform with client-owned Google Drive sync and a clear long-term promise to students.',
    ogImage: `${DOMAIN}/og/og-writing-examflowos-story.png`,
    keywords: ['ExamFlowOS story', 'ExamFlowOS build log', 'Devicharan Geddada writing', 'imdvichrn', 'student CBT'],
    schemaType: 'BlogPosting',
    isCanonical: true,
    lastModified: '2026-10-22',
  },
  {
    path: '/writing/architecture-of-zero-cost',
    canonicalUrl: `${DOMAIN}/writing/architecture-of-zero-cost`,
    title: 'The Architecture of Zero Cost: Scaling Software with Zero Infrastructure Bills | Devicharan Geddada',
    description: 'How to design, build, and maintain public-good software without accumulating recurring database and server bills. Insights from building ExamFlowOS.',
    ogImage: `${DOMAIN}/og/og-writing-zero-cost.png`,
    keywords: ['zero-cost architecture', 'ExamFlowOS', 'static web delivery', 'user-owned storage', 'Google Drive sync'],
    schemaType: 'BlogPosting',
    isCanonical: true,
    lastModified: '2026-10-22',
  },
  {
    path: '/writing/monetization-of-10-year-studio',
    canonicalUrl: `${DOMAIN}/writing/monetization-of-10-year-studio`,
    title: 'Sustainable Indie Software: Chasing Longevity Over Short-Term Gains | Devicharan Geddada',
    description: 'A thoughtful reflection on sustainable solo software development, avoiding intrusive advertising, and building durable tools that stay useful for years.',
    ogImage: `${DOMAIN}/og/og-writing-ten-year-studio.png`,
    keywords: ['indie studio business model', 'sustainable monetization', 'Perfect Pack', 'independent developer strategy'],
    schemaType: 'BlogPosting',
    isCanonical: true,
    lastModified: '2026-10-22',
  },
  {
    path: '/writing/lessons-from-700-active-users',
    canonicalUrl: `${DOMAIN}/writing/lessons-from-700-active-users`,
    title: 'Reality of Solo Product Growth: Lessons from Student Usage | Devicharan Geddada',
    description: 'A practical case study on what real-world students reveal that local testing cannot—low-bandwidth reliability, mistake logs, and prioritizing stability for ExamFlowOS.',
    ogImage: `${DOMAIN}/og/og-writing-solo-growth.png`,
    keywords: ['indie product lessons', 'student learning platforms', 'ExamFlowOS case study', 'solo developer reliability'],
    schemaType: 'BlogPosting',
    isCanonical: true,
    lastModified: '2026-10-22',
  },
  {
    path: '/writing/the-clean-web-architecture',
    canonicalUrl: `${DOMAIN}/writing/the-clean-web-architecture`,
    title: 'The Clean Web Architecture: Reducing Future Cognitive Friction | Devicharan Geddada',
    description: 'A practical discussion on separation of concerns, component structure, environment configuration, and minimizing external packages to maintain high performance and readability.',
    ogImage: `${DOMAIN}/og/og-writing-clean-web.png`,
    keywords: ['clean web architecture', 'Vite React SPA best practices', 'minimizing npm dependencies', 'accessible design semantic HTML', 'maintainable web engineering'],
    schemaType: 'BlogPosting',
    isCanonical: true,
    lastModified: '2026-10-22',
  },
  {
    path: '/writing/cognitive-load-spaced-repetition-learning',
    canonicalUrl: `${DOMAIN}/writing/cognitive-load-spaced-repetition-learning`,
    title: 'Cognitive Load, Spaced Repetition, and Learning | Devicharan Geddada',
    description: 'A thoughtful essay connecting software interface design with how students learn, exploring working memory limits, active recall, and ExamFlowOS’s design loop.',
    ogImage: `${DOMAIN}/og/og-writing-cognitive-load.png`,
    keywords: ['cognitive load theory', 'spaced repetition SM-2', 'active recall retrieval practice', 'ExamFlowOS learning loop', 'educational software UX design'],
    schemaType: 'BlogPosting',
    isCanonical: true,
    lastModified: '2026-10-22',
  },
];
