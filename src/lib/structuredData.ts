/**
 * Utility functions for generating JSON-LD structured data.
 * Canonical identity: Geddada Devicharan. Handle: imdvichrn.
 */

const BASE_URL = "https://geddadadevicharan.vercel.app";
const PERSON_NAME = "Geddada Devicharan";
const PERSON_ALIASES = ["imdvichrn"];

const SOCIAL_PROFILES = [
  "https://github.com/imdvichrn",
  "https://www.instagram.com/imdvichrn",
  "https://www.linkedin.com/in/geddadadevicharan",
  "https://www.facebook.com/imdvichrn",
];

export const generatePersonSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${BASE_URL}/#person`,
  "name": "Geddada Devicharan",
  "alternateName": "@imdvichrn",
  "url": `${BASE_URL}/`,
  "image": `${BASE_URL}/profile-avatar.png`,
  "jobTitle": "Digital Product Builder · Video Editor · Digital Systems",
  "description":
    "Geddada Devicharan — Independent Freelance Video Editor, Motion Designer (DaVinci Resolve 20 Certified Colorist — 94%) & Digital Product Builder based in Visakhapatnam (Vizag) and Visakhagram, AP, India, serving clients remotely worldwide.",
  "homeLocation": {
    "@type": "City",
    "name": "Visakhapatnam",
    "alternateName": "Vizag",
    "containedInPlace": {
      "@type": "State",
      "name": "Andhra Pradesh"
    }
  },
  "workLocation": [
    { "@type": "City", "name": "Visakhapatnam", "alternateName": "Vizag" },
    { "@type": "Place", "name": "Visakhagram" },
    { "@type": "Place", "name": "Remote Worldwide" }
  ],
  "alumniOf": [
    {
      "@type": "CollegeOrUniversity",
      "name": "Andhra University Affiliated Engineering College, Visakhapatnam"
    },
    {
      "@type": "EducationalOrganization",
      "name": "M.R.A.G.R. Government Polytechnic, Vizianagaram"
    }
  ],
  "sameAs": SOCIAL_PROFILES,
});

export const generateWebsiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://geddadadevicharan.vercel.app/#website",
  "name": "Geddada Devicharan",
  "alternateName": [
    "Devicharan",
    "imdvichrn"
  ],
  "url": "https://geddadadevicharan.vercel.app/",
  "publisher": {
    "@id": "https://geddadadevicharan.vercel.app/#person"
  }
});

export const generateOrganizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": PERSON_NAME,
  "url": BASE_URL,
  "logo": `${BASE_URL}/favicon_io/android-chrome-512x512.png`,
  "sameAs": [
    "https://www.linkedin.com/in/geddadadevicharan",
    "https://www.instagram.com/imdvichrn",
    "https://github.com/imdvichrn",
    "https://twitter.com/imdvichrn"
  ],
  "founder": {
    "@type": "Person",
    "name": PERSON_NAME,
    "alternateName": PERSON_ALIASES,
    "url": BASE_URL
  },
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "contactType": "technical support",
      "url": BASE_URL,
      "availableLanguage": ["English"]
    }
  ]
});

/** Echoless / Echoess brand entity */
export const generateEchoessBrandSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Brand",
  "@id": `${BASE_URL}/#echoless-brand`,
  "name": "Echoless",
  "alternateName": ["Echoess", "Echoess AI", "Echoess System", "Echoess Workflows", "Echoess OS"],
  "description":
    "Echoless (Echoess) is the personal AI assistant and workflow brand created by Geddada Devicharan (imdvichrn) — covering AI chatbots, automation systems, and creator workflows.",
  "url": BASE_URL,
  "founder": { "@id": `${BASE_URL}/#person` },
  "sameAs": SOCIAL_PROFILES,
});

/** ExamFlowOS as SoftwareApplication entity (high-impact for entity SEO) */
export const generateExamFlowOSSchema = () => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${BASE_URL}/works/examflow-os#software`,
  "name": "ExamFlowOS",
  "alternateName": [
    "ExamFlow OS",
    "ExamFlow",
    "ExamFlow System",
    "ExamFlow AI",
    "ExamFlow Method",
    "ExamFlow Protocol",
    "EFOS",
    "ExamFlowOS by imdvichrn",
    "ExamFlowOS Official",
  ],
  "applicationCategory": "ProductivityApplication",
  "applicationSubCategory": "AI Study System",
  "operatingSystem": "Web (Browser-based, runs on Windows, macOS, Linux, Android, iOS)",
  "url": "https://examflowos.in",
  "sameAs": [`${BASE_URL}/works/examflow-os`],
  "image": `${BASE_URL}/examflow-logo.jpg`,
  "description":
    "ExamFlowOS — an AI-powered productivity and study system designed by Geddada Devicharan. A browser-based StudyOS / ProductivityOS combining hierarchical syllabus tracking, SM2 spaced repetition, focus-mode ambient audio, and behavioral analytics for deep work and exam mastery.",
  "keywords":
    "examflowos, examflow system, examflow ai, examflow method, examflow protocol, examflowos by imdvichrn, studyos, productivityos, focusos, deepworkos, disciplineos, ai study system, ai productivity system, automation study workflow, ai focus system, smart study os, echoess system, echoess ai, echoess workflows, echoess os",
  "featureList": [
    "Hierarchical Subject → Unit → Topic syllabus tracker",
    "SM2 active recall engine with adaptive spaced repetition",
    "Focus mode with ambient audio and lock-in timer",
    "Behavioral analytics dashboard (streaks, accuracy, mastery)",
    "Offline-first, client-side state persistence",
    "Zero sign-up, browser-native AI study workflow",
  ],
  "creator": { "@id": `${BASE_URL}/#person` },
  "author": { "@id": `${BASE_URL}/#person` },
  "publisher": { "@id": `${BASE_URL}/#person` },
  "brand": { "@id": `${BASE_URL}/#echoless-brand` },
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
  },
});

/** Verified Service schema for Video Post-Production, Digital Products & Systems */
export const generateServiceSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${BASE_URL}/#services`,
  "name": "Video Editing, Post-Production & Digital Systems by Geddada Devicharan",
  "serviceType": [
    "Professional Video Editing",
    "Commercial & Promotional Videos",
    "Motion Graphics & Animation",
    "Cinematic Colour Grading",
    "Social Media Reels & Shorts",
    "Corporate & Educational Videos",
    "YouTube & Content Editing",
    "Web & Digital Systems Engineering"
  ],
  "provider": { "@id": `${BASE_URL}/#person` },
  "areaServed": [
    { "@type": "City", "name": "Visakhapatnam", "alternateName": "Vizag" },
    { "@type": "Place", "name": "Visakhagram" },
    { "@type": "AdministrativeArea", "name": "Vizianagaram" },
    { "@type": "State", "name": "Andhra Pradesh" },
    { "@type": "Place", "name": "Remote Worldwide" }
  ],
  "description":
    "DaVinci Resolve Studio post-production (DaVinci Resolve 20 Certified Colorist — 94% score), commercial editing, colour grading, Fusion motion graphics, Fairlight audio mastering, and clean web/automation engineering across Visakhapatnam (Vizag), Visakhagram, and remote teams worldwide."
});

export const generateSoftwareApplicationSchema = (data: {
  name: string;
  description: string;
  url?: string;
  applicationCategory: string;
  operatingSystem?: string;
  softwareVersion?: string;
  audience?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": data.name,
  "url": data.url || BASE_URL,
  "description": data.description,
  "applicationCategory": data.applicationCategory,
  "operatingSystem": data.operatingSystem || "Cross-platform",
  "softwareVersion": data.softwareVersion || "1.0",
  "author": {
    "@type": "Person",
    "name": PERSON_NAME,
    "alternateName": PERSON_ALIASES,
    "url": BASE_URL
  },
  "offers": {
    "@type": "Offer",
    "price": "0.00",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
    "url": data.url || BASE_URL
  },
  ...(data.audience ? { educationalUse: data.audience } : {}),
});

export const generateBreadcrumbSchema = (items: Array<{ name: string; url: string }>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": item.url,
  })),
});

export const generateVideoObjectSchema = (data: {
  title: string;
  description: string;
  youtubeId: string;
  uploadDate?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "name": data.title,
  "description": data.description,
  "uploadDate": data.uploadDate || new Date().toISOString().split('T')[0],
  "thumbnailUrl": `https://img.youtube.com/vi/${data.youtubeId}/maxresdefault.jpg`,
  "contentUrl": `https://www.youtube.com/watch?v=${data.youtubeId}`,
  "embedUrl": `https://www.youtube.com/embed/${data.youtubeId}`,
  "duration": "PT5M",
  "creator": { "@id": `${BASE_URL}/#person` },
});

export const generateCreativeWorkSchema = (data: {
  title: string;
  description: string;
  tools: string[];
  roles: string[];
  year?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  "name": data.title,
  "description": data.description,
  "datePublished": data.year ? `${data.year}-01-01` : new Date().toISOString().split('T')[0],
  "creator": { "@id": `${BASE_URL}/#person` },
  "keywords": [...data.tools, ...data.roles, ...PERSON_ALIASES].join(", "),
});

export const generateProjectSchema = (data: {
  id: string;
  title: string;
  description: string;
  year?: string;
  tools?: string[];
  url?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  "@id": data.url || `${BASE_URL}/works/${data.id}`,
  "name": data.title,
  "description": data.description,
  "url": data.url || `${BASE_URL}/works/${data.id}`,
  "datePublished": data.year ? `${data.year}-01-01` : undefined,
  "keywords": [
    ...(data.tools || []),
    "Geddada Devicharan",
    "imdvichrn",
    "Echoless",
  ].join(", "),
  "author": { "@id": `${BASE_URL}/#person` },
  "creator": { "@id": `${BASE_URL}/#person` },
  "publisher": { "@id": `${BASE_URL}/#person` },
});

export const generateProductSchema = (data: {
  name: string;
  description: string;
  price: string;
  currency?: string;
  url?: string;
  image?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  "name": data.name,
  "description": data.description,
  "image": data.image || `${BASE_URL}/profile-avatar.png`,
  "brand": { "@type": "Brand", "name": "imdvichrn" },
  "offers": {
    "@type": "Offer",
    "price": data.price,
    "priceCurrency": data.currency || "USD",
    "availability": "https://schema.org/InStock",
    "url": data.url || `${BASE_URL}/works/perfect-pack`,
    "seller": { "@id": `${BASE_URL}/#person` },
  },
});

export const generatePluginSchema = () => ({
  "@context": "https://schema.org/",
  "@type": "SoftwareApplication",
  "name": "Pro-Stream DaVinci Resolve Plugin",
  "operatingSystem": "Windows, macOS",
  "applicationCategory": "MultimediaApplication",
  "offers": {
    "@type": "Offer",
    "price": "10.00",
    "priceCurrency": "USD",
  },
  "author": { "@id": `${BASE_URL}/#person` },
});

/** Echoless as a SoftwareApplication (multi-model AI workflow system) */
export const generateEchoessAppSchema = () => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${BASE_URL}/#echoless-app`,
  "name": "Echoless",
  "alternateName": ["Echoess", "Echoess AI", "Echoless AI"],
  "applicationCategory": "BusinessApplication",
  "applicationSubCategory": "AI Workflow System",
  "operatingSystem": "Web",
  "url": BASE_URL,
  "description":
    "Echoless — a multi-model AI workflow system designed for intelligent automation, reasoning enhancement, and adaptive workflow execution.",
  "keywords":
    "echoless, multi-model ai, ai workflow system, ai orchestration, automation systems, workflow intelligence, adaptive workflow",
  "creator": { "@id": `${BASE_URL}/#person` },
  "author": { "@id": `${BASE_URL}/#person` },
  "publisher": { "@id": `${BASE_URL}/#person` },
  "brand": { "@id": `${BASE_URL}/#echoless-brand` },
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
  },
});

/** Perfect Pack — Product schema for the DaVinci Resolve toolkit */
export const generatePerfectPackProductSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Product",
  "@id": `${BASE_URL}/works/perfect-pack#product`,
  "name": "Perfect Pack — Cinematic Editing Toolkit for DaVinci Resolve",
  "description":
    "Professional DaVinci Resolve toolkit featuring cinematic presets, transitions, sound effects, editing assets, and workflow tools by Geddada Devicharan.",
  "image": `${BASE_URL}/og/og-perfectpack.png?v=3`,
  "url": `${BASE_URL}/works/perfect-pack`,
  "category": "Video Editing Toolkit",
  "brand": { "@type": "Brand", "name": "Geddada Devicharan" },
  "manufacturer": { "@id": `${BASE_URL}/#person` },
  "offers": {
    "@type": "Offer",
    "price": "10",
    "priceCurrency": "USD",
    "availability": "https://schema.org/PreOrder",
    "url": `${BASE_URL}/works/perfect-pack`,
    "seller": { "@id": `${BASE_URL}/#person` },
  },
});
