/**
 * Echoless English Sentence Composer
 * 
 * Deterministically constructs conversational, natural sentences strictly from verified facts.
 * Generates 2-4 natural, conversational sentences without fluff or repetitive essays.
 * NEVER embeds raw URLs into sentences.
 */

export const ENGLISH_COMPOSER = {
  greetings: [
    "Hey. I'm Echoless, here to help you navigate Devicharan's work. What would you like to explore across his software products, DaVinci Resolve post-production, or digital systems?",
    "Hello. I can walk you through Devicharan's software builds, video post-production in DaVinci Resolve Studio, or web architectures. What would you like to look at first?",
    "Hey there. Feel free to ask me about ExamFlowOS, his DaVinci Resolve 20 video post-production, or how he structures digital business systems."
  ],

  clarifications: [
    "What part of Devicharan's work would you like to explore? Ask me about software, video post-production, or business systems.",
    "Which project or area would you like to know more about? I can cover ExamFlowOS, DaVinci Resolve editing, or his background.",
    "Could you clarify which area you're looking for? I can walk you through his software products, video editing, or web ecosystems."
  ],

  languageAck: "Sure, let's continue in English. What would you like to explore across Devicharan's work?",

  socials: {
    list: "Here are Devicharan's verified social and code channels. You can explore his code on GitHub, connect on LinkedIn, or see his visual work on Instagram.",
    instagram: "Yeah — his Instagram is where he shares the visual and color grading side of his work (@imdvichrn), including project stills and timeline highlights.",
    github: "His GitHub (github.com/imdvichrn) is where his open-source code repositories, TypeScript projects, and software architectures live.",
    linkedin: "His LinkedIn profile documents his technical engineering background, B.Tech credentials, and professional updates.",
    facebook: "Here is his official Facebook profile (@imdvichrn).",
    twitter: "Here is his X (Twitter) profile (@imdvichrn) for brief technical thoughts and project updates.",
  },

  contact: "You can reach Devicharan directly on WhatsApp at +91 6303468707 or via email at devicharangeddada@gmail.com. He typically responds within 24 hours on business days.",

  buildsSummary: [
    "Devicharan operates across three core disciplines: software products, video post-production, and digital systems. His main builds include ExamFlowOS (a free CBT platform for AP/TG entrance exams), Perfect Pack for DaVinci Resolve, and web architectures for organizations like Annapurna Foundation and Sri Lahari Studios.",
    "He builds practical digital products and systems: ExamFlowOS for state computer-based entrance tests, automated workflow pipelines with n8n, live client websites like Sri Lahari Studios and Annapurna Foundation, and finished video editing and color grading in DaVinci Resolve Studio."
  ],

  examflowos: {
    explain: [
      "ExamFlowOS is the computer-based test (CBT) preparation platform Devicharan engineered for students across Andhra Pradesh and Telangana. It is 100% free with zero paywalls for entrance exams like ECET, POLYCET, and ICET. The platform runs client-side in IndexedDB with Google Drive cloud sync so students retain complete control over their test data.",
      "ExamFlowOS is Devicharan's flagship software product—a free CBT testing operating system built with TypeScript and React. It provides realistic entrance exam simulations, active recall question engines, and granular mistake review dashboards for state exams without subscription fees or locked mock tests."
    ],
    expand: [
      "Beyond the test engine itself, ExamFlowOS includes active recall question banks, subject-wise analytics, time-per-question metrics, and Google Drive cloud backup. It is engineered with a local-first architecture to ensure instant test rendering and privacy without storing student data on third-party servers.",
      "It focuses heavily on test analytics and active recall, giving students time-per-question metrics and score breakdowns without storing private data on third-party servers."
    ],
    why: "He built ExamFlowOS because existing entrance exam tools were either locked behind high paywalls or poorly designed. He wanted students preparing for state exams like ECET and POLYCET to have a fast, realistic CBT tool completely free."
  },

  video: {
    explain: [
      "In video post-production, Devicharan is an independent freelance video editor, motion designer, and Blackmagic Design Certified Colorist in DaVinci Resolve 20 (94% score) working primarily on macOS. His pipeline covers raw footage in to finished edit out, precision pacing, node-based color grading, and audio mastering in Fairlight.",
      "Devicharan specializes in node-based color grading and video editing in DaVinci Resolve Studio on macOS across commercial ads, reels, YouTube channels, and corporate videos. His workflows emphasize color consistency, audio normalization in Fairlight, and motion titles in Fusion."
    ],
    editing: [
      "For video editing and timeline finishing, Devicharan works end-to-end in DaVinci Resolve Studio on macOS. He handles pacing, audio cleanup in Fairlight, and motion graphics in Fusion from raw footage in to finished edit out. Everything is cut with meticulous attention to rhythm, clarity, and client retention.",
      "His video editing workflow covers complete post-production in DaVinci Resolve Studio: multi-track timeline construction, audio normalization in Fairlight, and motion titles in Fusion."
    ],
    colorGrading: [
      "In color grading, Devicharan builds node-based color pipelines in DaVinci Resolve Studio on macOS. He focuses on disciplined node trees, accurate skin tone reproduction, color contrast curves, and consistent shot-to-shot matching across camera formats.",
      "His color grading work centers on DaVinci Resolve Studio on macOS, utilizing node-based color grading and color space transforms. He emphasizes shot-to-shot matching, natural highlight rolloff, and clean skin tone qualification for commercial and promotional projects."
    ],
    expand: [
      "His pipeline spans node-based color grading, motion graphics in Fusion, and audio sweetening in Fairlight. He handles the post stack from color transforms to audio loudness compliance.",
      "He handles post-production in DaVinci Resolve Studio—from color grading and color space transforms to audio loudness normalization in Fairlight and kinetic typography in Fusion."
    ],
    why: "He focuses on DaVinci Resolve Studio on macOS because of its unified color science and audio engines, ensuring reliable visual polish across commercial and creative deliveries."
  },

  software: {
    explain: [
      "In software engineering, Devicharan builds performant digital products with TypeScript, React, Next.js, and Node.js. His flagship software is ExamFlowOS, a free CBT testing operating system with client-side IndexedDB storage and Google Drive sync. He focuses on sub-second load times, local-first data privacy, and clean system architecture.",
      "Devicharan builds practical digital tools and products—focusing on sub-second frontend performance, local-first data privacy, and clean system architecture. Beyond ExamFlowOS, he engineers custom automation scripts, internal dashboards, and managed web platforms."
    ],
    expand: [
      "His software work spans ExamFlowOS (CBT test engine with Google Drive cloud backup), custom automation tools in TypeScript, and robust web applications with editorial design discipline.",
      "He prioritizes minimal client footprints, clean TypeScript patterns, and robust state management without framework overhead."
    ],
    why: "He engineers software to solve real friction without bloat, prioritizing fast performance, privacy, and zero paywalls for educational tools."
  },

  perfect_pack: {
    explain: [
      "Perfect Pack is a curated asset, power grade, and transition toolkit he crafted specifically for DaVinci Resolve Studio creators.",
      "It is a specialized DaVinci Resolve power grade and transition toolkit built for editors looking for clean cinematic workflows without software bloat."
    ],
    expand: [
      "It includes reusable node structures, color contrast curves, and seamless transitions tailored for fast studio turnarounds."
    ],
    why: "He created Perfect Pack to eliminate repetitive grading setups and give creators instant access to tested production grades."
  },

  annapurna: {
    explain: [
      "Annapurna Foundation is a non-governmental organization (NGO) in Andhra Pradesh doing community work across food seva, cattle care (GoSeva), rural school sanitation (Project Saraswati Devi), and street dog welfare. Devicharan architected and maintains their complete web ecosystem, donation workflows, and video documentation pro bono.",
      "It's a grassroots NGO in AP. Devicharan developed and maintains their complete web portal and video documentation pro bono to support their food, cattle, and rural school welfare initiatives."
    ],
    expand: [
      "His ongoing contribution includes developing and maintaining their public donor portal, structuring transparent initiative pages, and producing documentary video content. The four main initiatives are Project Annapurna, Project GoSeva, Project Saraswati Devi, and Project Street Dogs."
    ],
    why: "He partnered with Annapurna Foundation pro bono because he believes in using digital craft and reliable web infrastructure to amplify real, human community welfare."
  },

  web: {
    explain: [
      "In web ecosystems, Devicharan builds and maintains business websites with TypeScript, React, Next.js, and Tailwind CSS. He develops full-stack web platforms with a focus on editorial typography, sub-second load times, and structured SEO architectures.",
      "He develops and manages full-stack web platforms with a focus on editorial typography, sub-second load times, and structured SEO architectures, including live client ecosystems such as Sri Lahari Studios and Annapurna Foundation."
    ],
    expand: [
      "His web stack emphasizes clean typography, zero-pill UI discipline, mobile responsiveness, and high-performance frontend architectures."
    ],
    why: "He builds websites as long-term digital infrastructure rather than throwaway templates, ensuring performance and SEO reliability."
  },

  systems: {
    explain: [
      "In business systems, Devicharan designs automated workflows using n8n, webhooks, REST APIs, and CRM integrations to eliminate manual operational friction. He creates event-driven automation pipelines that connect customer inquiries, data routing, and operational dashboards.",
      "He creates event-driven business automation pipelines that connect customer inquiries, data routing, and operational dashboards using n8n and TypeScript."
    ],
    expand: [
      "His setups typically involve n8n self-hosted workflows, webhook event handlers, automated email routing, and structured database syncs."
    ],
    why: "He focuses on systems to automate repetitive operational tasks so organizations can scale without overhead."
  },

  cv: {
    explain: "Devicharan's verified Curriculum Vitae is available as a direct PDF download (~3.52 MB). It outlines his engineering qualifications, training at BHEL Visakhapatnam, and full technical background across software and post-production.",
    expand: "The CV details his final-year B.Tech in Electrical and Electronics Engineering, his diploma from MRAGR Govt Polytechnic, industrial training at BHEL Visakhapatnam, and technical project milestones."
  },

  devicharan: {
    explain: [
      "Geddada Devicharan is an independent freelance video editor, motion designer, DaVinci Resolve 20 Certified Colorist (94%), and digital product builder based in Visakhapatnam (Vizag) · Visakhagram, serving clients remotely worldwide. He operates across video post-production in DaVinci Resolve Studio, software development (ExamFlowOS), and business systems automation, while completing his final year of B.Tech in Electrical & Electronics Engineering.",
      "Devicharan is an engineer and digital creator from Visakhapatnam (Vizag), Andhra Pradesh. He edits commercial video in DaVinci Resolve Studio, builds software products like ExamFlowOS, and manages web infrastructure for regional organizations like Sri Lahari Studios and Annapurna Foundation."
    ],
    expand: [
      "He is in his final year of B.Tech Electrical and Electronics Engineering at an Andhra University affiliated engineering college in Visakhapatnam (Vizag), holds a state diploma in EEE from M.R.A.G.R. Government Polytechnic in Vizianagaram (PIN: 2103800057) following 10th (PDL), and earned an Elite 77% certification in NPTEL Cloud Computing (IIT Kharagpur, Jul–Oct 2026). His technical background also includes industrial training at BHEL Visakhapatnam, a Renewable Energy Solar and Wind workshop organized by ALATHALA Industries Pvt Limited, MATLAB modeling via HMIES / APSCHE, and DaVinci Resolve 20 Colorist certification (94%)."
    ],
    why: "He operates across DaVinci Resolve post-production, software development, and workflow automation to deliver end-to-end digital and visual craft."
  }
};
