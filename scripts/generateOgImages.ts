import fs from 'fs';
import path from 'path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

interface OgCard {
  filename: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  tag: string;
  accent: 'aubergine' | 'lime';
}

const PALETTE = {
  bg: '#151419',
  surface: '#211F25',
  surfaceElevated: '#28252E',
  border: '#38343E',
  textPrimary: '#F4F0E8',
  textSecondary: '#B8B1BE',
  textMuted: '#8B8494',
  aubergine: '#B59AD4',
  aubergineBg: 'rgba(181, 154, 212, 0.14)',
  aubergineBorder: 'rgba(181, 154, 212, 0.36)',
  lime: '#D6F36A',
  limeBg: 'rgba(214, 243, 106, 0.12)',
  limeBorder: 'rgba(214, 243, 106, 0.35)',
};

const cards: OgCard[] = [
  {
    filename: 'og-home.png',
    eyebrow: 'GEDDADA DEVICHARAN · @IMDVICHRN',
    title: 'Freelance Video Editor, Motion Designer & Product Builder',
    subtitle: 'DaVinci Resolve Studio post-production & digital systems · Visakhapatnam (Vizag) · Visakhagram · Remote',
    tag: 'Official Portfolio',
    accent: 'aubergine',
  },
  {
    filename: 'og-works.png',
    eyebrow: 'WORKS & CASE STUDIES',
    title: 'Selected Products, Post-Production & Web Architecture',
    subtitle: 'ExamFlowOS, DaVinci Resolve workflows, managed websites & automation systems',
    tag: 'Portfolio Index',
    accent: 'aubergine',
  },
  {
    filename: 'og-software.png',
    eyebrow: 'SOFTWARE & PRODUCTS',
    title: 'ExamFlowOS & Offline-First Student Web Systems',
    subtitle: 'Free CBT exam preparation platform with user-owned Google Drive cloud backup',
    tag: 'Product Engineering',
    accent: 'lime',
  },
  {
    filename: 'og-video.png',
    eyebrow: 'VIDEO & MOTION DESIGN',
    title: 'Freelance Video Editing & Color Grading in DaVinci Resolve',
    subtitle: 'Raw footage to finished delivery · Motion graphics, Fusion VFX, color grading & Fairlight audio',
    tag: 'DaVinci Resolve Studio',
    accent: 'lime',
  },
  {
    filename: 'og-web.png',
    eyebrow: 'WEBSITES & TECHNICAL SEO',
    title: 'Fast, Accessible Web Architecture & Local SEO Systems',
    subtitle: 'Clean frontend engineering, structured metadata & search-ready digital presence',
    tag: 'Web Engineering',
    accent: 'aubergine',
  },
  {
    filename: 'og-systems.png',
    eyebrow: 'BUSINESS SYSTEMS & AUTOMATION',
    title: 'Workflow Automation & Event-Driven Webhook Pipelines',
    subtitle: 'Streamlined client intake, n8n workflows & low-overhead digital operations',
    tag: 'Digital Operations',
    accent: 'aubergine',
  },
  {
    filename: 'og-writing.png',
    eyebrow: 'WRITING & ENGINEERING NOTES',
    title: 'Build Logs, Architecture Essays & Cognitive Notes',
    subtitle: 'Zero-cost web architecture, spaced repetition systems & creative workflow notes',
    tag: 'Editorial Notes',
    accent: 'aubergine',
  },
  {
    filename: 'og-skills.png',
    eyebrow: 'CAPABILITIES & TOOLS',
    title: 'Post-Production, Motion Graphics & Software Stack',
    subtitle: 'DaVinci Resolve 20 Certified Colorist (94%) · React, TypeScript & B.Tech EEE',
    tag: 'Capabilities Map',
    accent: 'lime',
  },
  {
    filename: 'og-experiments.png',
    eyebrow: 'PRODUCT LAB & RESEARCH',
    title: 'Prototypes, CLI Automation & Cognitive Experiments',
    subtitle: 'SM-2 spaced repetition models, DaVinci Resolve scripting & focus architecture',
    tag: 'Research Lab',
    accent: 'aubergine',
  },
  {
    filename: 'og-about.png',
    eyebrow: 'ABOUT CHARAN · DEVICHARAN',
    title: 'Independent Video Editor & Digital Systems Builder',
    subtitle: 'Based in Visakhapatnam (Vizag) & Visakhagram, Andhra Pradesh · Working with clients worldwide',
    tag: 'Profile & Credentials',
    accent: 'aubergine',
  },
  {
    filename: 'og-contact.png',
    eyebrow: 'DIRECT ENQUIRY',
    title: 'Start a Video Edit, Motion Piece or Web Project',
    subtitle: 'Send raw footage or project briefs · Direct email & WhatsApp response from Visakhapatnam',
    tag: 'Freelance Enquiries',
    accent: 'lime',
  },
  {
    filename: 'og-examflowos.png',
    eyebrow: 'EXAMFLOWOS CASE STUDY',
    title: 'Free Competitive Exam Prep & CBT Simulation Platform',
    subtitle: 'Built for AP & TG entrance exams with local-first speed and Google Drive sync',
    tag: 'EdTech Product',
    accent: 'lime',
  },
  {
    filename: 'og-perfectpack.png',
    eyebrow: 'PERFECT PACK · DAVINCI RESOLVE',
    title: 'Post-Production Asset & Motion Graphics Toolkit',
    subtitle: 'Custom Fusion macros, transitions, sound design & color workflow presets',
    tag: 'Creator Toolkit',
    accent: 'aubergine',
  },
  {
    filename: 'og-annapurna.png',
    eyebrow: 'ANNAPURNA FOUNDATION',
    title: 'Non-Profit Web Platform & Media Documentation',
    subtitle: 'Accessible digital presence and visual storytelling in Andhra Pradesh',
    tag: 'Community Web',
    accent: 'aubergine',
  },
  {
    filename: 'og-video-postproduction.png',
    eyebrow: 'POST-PRODUCTION CASE STUDY',
    title: 'Raw Footage In. Finished Edit Out.',
    subtitle: 'Node-based color transforms, Fusion motion design & Fairlight -14 LUFS audio mastering',
    tag: 'Resolve 20 · 94%',
    accent: 'lime',
  },
  {
    filename: 'og-sri-lahari.png',
    eyebrow: 'SRI LAHARI STUDIOS',
    title: 'Digital Operating System & Local SEO for Photography Studio',
    subtitle: 'Mobile-first showcase, regional search visibility & streamlined client intake',
    tag: 'Studio Web OS',
    accent: 'aubergine',
  },
  {
    filename: 'og-managed-websites.png',
    eyebrow: 'MANAGED WEB ARCHITECTURE',
    title: 'Production Websites & Technical SEO Stewardship',
    subtitle: 'Clean React builds, Schema.org graphs, sitemap pipelines & reliable ongoing operations',
    tag: 'Web Engineering',
    accent: 'aubergine',
  },
  {
    filename: 'og-business-systems.png',
    eyebrow: 'AUTOMATION CASE STUDY',
    title: 'Business Systems & Webhook Intake Pipelines',
    subtitle: 'Structured n8n routing and automated delivery tracking built to remove operational drag',
    tag: 'Workflow Automation',
    accent: 'aubergine',
  },
  {
    filename: 'og-echoless.png',
    eyebrow: 'ECHOLESS ASSISTANT',
    title: 'Grounded Portfolio Intelligence & Navigation Engine',
    subtitle: 'Structured intent routing and fast local-first portfolio Q&A for @imdvichrn',
    tag: 'AI System',
    accent: 'aubergine',
  },
  {
    filename: 'og-blog-examflowos-journey.png',
    eyebrow: 'ENGINEERING JOURNAL',
    title: 'Building ExamFlowOS: PYQs & CBT Architecture',
    subtitle: 'Designing a structured archive and interactive CBT simulator for AP & Telangana entrance exams',
    tag: 'Case Note',
    accent: 'lime',
  },
  {
    filename: 'og-blog-examflowos-guide.png',
    eyebrow: 'PRODUCT DOCUMENTATION',
    title: 'ExamFlowOS Complete Guide: AP & TG Prep',
    subtitle: 'How PYQs, CBT sessions, active-recall flashcards & offline PWA mode work together',
    tag: 'Documentation',
    accent: 'lime',
  },
  {
    filename: 'og-exp-sm2-recall.png',
    eyebrow: 'LAB EXPERIMENT · 01',
    title: 'Adaptive SM-2 Spaced Repetition in CBT Prep',
    subtitle: 'Forgiving review intervals and mistake-driven active recall for competitive entrance syllabi',
    tag: 'Cognitive Recall',
    accent: 'aubergine',
  },
  {
    filename: 'og-exp-davinci-cli.png',
    eyebrow: 'LAB EXPERIMENT · 02',
    title: 'DaVinci Resolve macOS Timeline Automation',
    subtitle: 'Python and Lua terminal utilities automating folder trees, bin setup & render presets',
    tag: 'Resolve Scripting',
    accent: 'lime',
  },
  {
    filename: 'og-exp-mppt-solar.png',
    eyebrow: 'LAB EXPERIMENT · 03',
    title: 'MPPT & Photovoltaic Inverter Efficiency Study',
    subtitle: 'Electrical engineering analysis of perturb-and-observe tracking and microgrid stability',
    tag: 'B.Tech EEE Research',
    accent: 'aubergine',
  },
  {
    filename: 'og-exp-circadian.png',
    eyebrow: 'LAB EXPERIMENT · 04',
    title: 'Circadian Phase Tracking & Deep Focus Stamina',
    subtitle: 'Self-directed protocol notes on morning light timing and sustained creative work blocks',
    tag: 'Self-Directed Note',
    accent: 'aubergine',
  },
  {
    filename: 'og-exp-longevity.png',
    eyebrow: 'LAB EXPERIMENT · 05',
    title: 'Cellular Senescence & Metabolic Signaling Notes',
    subtitle: 'Structured literature synthesis on healthspan, autophagy & metabolic signaling pathways',
    tag: 'Literature Review',
    accent: 'aubergine',
  },
  {
    filename: 'og-writing-examflowos-story.png',
    eyebrow: 'PRODUCT STORY',
    title: 'The Story Behind ExamFlowOS & Long-Term Trust',
    subtitle: 'From a late-2025 notebook outline to a free, reliable CBT workspace for AP & TG students',
    tag: 'Product Essay',
    accent: 'lime',
  },
  {
    filename: 'og-writing-zero-cost.png',
    eyebrow: 'ARCHITECTURE ESSAY',
    title: 'The Architecture of Zero Cost for Public Software',
    subtitle: 'Static edge delivery, client-side indexing & user-owned Google Drive storage without backend bills',
    tag: 'Systems Essay',
    accent: 'aubergine',
  },
  {
    filename: 'og-writing-ten-year-studio.png',
    eyebrow: 'PHILOSOPHY & CRAFT',
    title: 'Sustainable Indie Software & Long-Term Thinking',
    subtitle: 'Prioritizing durability, honest licensing & low maintenance over short-term extraction',
    tag: 'Studio Essay',
    accent: 'aubergine',
  },
  {
    filename: 'og-writing-solo-growth.png',
    eyebrow: 'PRODUCT ENGINEERING',
    title: 'Reality of Solo Product Growth & Student Trust',
    subtitle: 'Why mobile network resilience, mistake logs & boring stability beat flashy features',
    tag: 'Field Notes',
    accent: 'lime',
  },
  {
    filename: 'og-writing-clean-web.png',
    eyebrow: 'WEB ENGINEERING',
    title: 'Clean Web Architecture & Low Cognitive Friction',
    subtitle: 'Semantic HTML, restrained dependencies & static prerendering for fast, maintainable sites',
    tag: 'Frontend Essay',
    accent: 'aubergine',
  },
  {
    filename: 'og-writing-cognitive-load.png',
    eyebrow: 'LEARNING DESIGN',
    title: 'Cognitive Load, Spaced Repetition & Calm UI',
    subtitle: 'Designing calm exam interfaces that protect working memory and reinforce retrieval practice',
    tag: 'Cognitive Design',
    accent: 'aubergine',
  },
];

interface SymbolPath {
  d: string;
  fill: string;
}

function loadBrandSymbolPaths(): SymbolPath[] {
  try {
    const svgPath = path.resolve(process.cwd(), 'public/favicon.svg');
    const raw = fs.readFileSync(svgPath, 'utf-8');
    const paths: SymbolPath[] = [];
    const regex = /<path[^>]*d="([^"]+)"[^>]*fill="([^"]+)"/g;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(raw)) !== null) {
      paths.push({
        d: match[1],
        fill: match[2].toUpperCase() === '#F6F4F3' ? PALETTE.textPrimary : match[2],
      });
    }
    return paths;
  } catch {
    return [];
  }
}

const fontsDir = path.resolve(process.cwd(), 'scripts/fonts');
const serifRegular = fs.readFileSync(path.join(fontsDir, 'LiberationSerif-Regular.ttf'));
const serifBold = fs.readFileSync(path.join(fontsDir, 'LiberationSerif-Bold.ttf'));
const sansRegular = fs.readFileSync(path.join(fontsDir, 'LiberationSans-Regular.ttf'));
const sansBold = fs.readFileSync(path.join(fontsDir, 'LiberationSans-Bold.ttf'));
const monoRegular = fs.readFileSync(path.join(fontsDir, 'JetBrainsMono-Regular.ttf'));
const monoSemiBold = fs.readFileSync(path.join(fontsDir, 'JetBrainsMono-SemiBold.ttf'));

const satoriFonts = [
  { name: 'EditorialSerif', data: serifRegular, weight: 400 as const, style: 'normal' as const },
  { name: 'EditorialSerif', data: serifBold, weight: 700 as const, style: 'normal' as const },
  { name: 'EditorialSans', data: sansRegular, weight: 400 as const, style: 'normal' as const },
  { name: 'EditorialSans', data: sansBold, weight: 700 as const, style: 'normal' as const },
  { name: 'EditorialMono', data: monoRegular, weight: 400 as const, style: 'normal' as const },
  { name: 'EditorialMono', data: monoSemiBold, weight: 600 as const, style: 'normal' as const },
];

function buildCardElement(card: OgCard, symbolPaths: SymbolPath[]) {
  const isLime = card.accent === 'lime';
  const accentColor = isLime ? PALETTE.lime : PALETTE.aubergine;
  const accentBg = isLime ? PALETTE.limeBg : PALETTE.aubergineBg;
  const accentBorder = isLime ? PALETTE.limeBorder : PALETTE.aubergineBorder;
  const titleFontSize = card.title.length > 54 ? 44 : card.title.length > 42 ? 48 : 52;

  return {
    type: 'div',
    props: {
      style: {
        width: '1200px',
        height: '630px',
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box',
        padding: '44px',
        backgroundColor: PALETTE.bg,
        backgroundImage: `radial-gradient(circle at 88% 12%, ${accentColor}28 0%, rgba(21,20,25,0) 56%), radial-gradient(circle at 12% 92%, rgba(181,154,212,0.16) 0%, rgba(21,20,25,0) 48%)`,
        fontFamily: 'EditorialSans',
        color: PALETTE.textPrimary,
      },
      children: [
        {
          type: 'div',
          props: {
            style: {
              position: 'relative',
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxSizing: 'border-box',
              padding: '44px 48px 36px 48px',
              borderRadius: '28px',
              backgroundColor: PALETTE.surface,
              border: `1.5px solid ${PALETTE.border}`,
              overflow: 'hidden',
            },
            children: [
              // Left vertical accent indicator
              {
                type: 'div',
                props: {
                  style: {
                    position: 'absolute',
                    left: '0px',
                    top: '64px',
                    width: '4px',
                    height: '96px',
                    borderRadius: '2px',
                    backgroundColor: accentColor,
                    display: 'flex',
                  },
                },
              },

              // Top Row: Eyebrow badge + Tag badge + Corner Brand Monogram Mark
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxSizing: 'border-box',
                    width: '100%',
                    gap: '16px',
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          flexDirection: 'row',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          boxSizing: 'border-box',
                          gap: '12px',
                        },
                        children: [
                          {
                            type: 'div',
                            props: {
                              style: {
                                display: 'flex',
                                alignItems: 'center',
                                boxSizing: 'border-box',
                                padding: '9px 18px',
                                borderRadius: '9999px',
                                backgroundColor: accentBg,
                                border: `1px solid ${accentBorder}`,
                                fontFamily: 'EditorialMono',
                                fontSize: '13px',
                                fontWeight: 600,
                                letterSpacing: '0.09em',
                                color: accentColor,
                              },
                              children: card.eyebrow,
                            },
                          },
                          {
                            type: 'div',
                            props: {
                              style: {
                                display: 'flex',
                                alignItems: 'center',
                                boxSizing: 'border-box',
                                padding: '9px 18px',
                                borderRadius: '9999px',
                                backgroundColor: PALETTE.surfaceElevated,
                                border: `1px solid ${PALETTE.border}`,
                                fontFamily: 'EditorialSans',
                                fontSize: '13px',
                                fontWeight: 400,
                                color: PALETTE.textSecondary,
                              },
                              children: card.tag,
                            },
                          },
                        ],
                      },
                    },
                    {
                      type: 'div',
                      props: {
                        style: {
                          width: '54px',
                          height: '54px',
                          borderRadius: '16px',
                          backgroundColor: PALETTE.surfaceElevated,
                          border: `1px solid ${PALETTE.border}`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        },
                        children:
                          symbolPaths.length > 0
                            ? {
                                type: 'svg',
                                props: {
                                  width: 36,
                                  height: 36,
                                  viewBox: '0 0 550 550',
                                  children: symbolPaths.map((p) => ({
                                    type: 'path',
                                    props: {
                                      d: p.d,
                                      fill: p.fill,
                                    },
                                  })),
                                },
                              }
                            : {
                                type: 'div',
                                props: {
                                  style: {
                                    fontFamily: 'EditorialSerif',
                                    fontSize: '24px',
                                    color: PALETTE.textPrimary,
                                    display: 'flex',
                                  },
                                  children: 'D',
                                },
                              },
                      },
                    },
                  ],
                },
              },

              // Middle Block: Editorial Serif Display Title + Graphite Subtitle
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    flexDirection: 'column',
                    boxSizing: 'border-box',
                    gap: '16px',
                    maxWidth: '980px',
                    paddingRight: '20px',
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          fontFamily: 'EditorialSerif',
                          fontSize: `${titleFontSize}px`,
                          fontWeight: 400,
                          lineHeight: 1.14,
                          letterSpacing: '-0.02em',
                          color: PALETTE.textPrimary,
                          display: 'flex',
                        },
                        children: card.title,
                      },
                    },
                    {
                      type: 'div',
                      props: {
                        style: {
                          fontFamily: 'EditorialSans',
                          fontSize: '22px',
                          fontWeight: 400,
                          lineHeight: 1.42,
                          color: PALETTE.textSecondary,
                          display: 'flex',
                        },
                        children: card.subtitle,
                      },
                    },
                  ],
                },
              },

              // Bottom Identity & Location Bar
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxSizing: 'border-box',
                    width: '100%',
                    paddingTop: '22px',
                    borderTop: `1px solid ${PALETTE.border}`,
                    gap: '16px',
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          flexDirection: 'row',
                          alignItems: 'center',
                          boxSizing: 'border-box',
                          gap: '10px',
                        },
                        children: [
                          {
                            type: 'div',
                            props: {
                              style: {
                                width: '10px',
                                height: '10px',
                                borderRadius: '9999px',
                                backgroundColor: PALETTE.lime,
                                display: 'flex',
                                flexShrink: 0,
                              },
                            },
                          },
                          {
                            type: 'div',
                            props: {
                              style: {
                                fontFamily: 'EditorialSans',
                                fontSize: '18px',
                                fontWeight: 700,
                                color: PALETTE.textPrimary,
                                display: 'flex',
                              },
                              children: 'Geddada Devicharan',
                            },
                          },
                          {
                            type: 'div',
                            props: {
                              style: {
                                fontFamily: 'EditorialMono',
                                fontSize: '14px',
                                fontWeight: 400,
                                color: PALETTE.aubergine,
                                display: 'flex',
                              },
                              children: '@imdvichrn',
                            },
                          },
                          {
                            type: 'div',
                            props: {
                              style: {
                                fontFamily: 'EditorialSans',
                                fontSize: '14px',
                                fontWeight: 400,
                                color: PALETTE.textSecondary,
                                display: 'flex',
                              },
                              children: '· Visakhapatnam (Vizag) · Visakhagram · Remote',
                            },
                          },
                        ],
                      },
                    },
                    {
                      type: 'div',
                      props: {
                        style: {
                          fontFamily: 'EditorialMono',
                          fontSize: '14px',
                          fontWeight: 400,
                          color: PALETTE.textMuted,
                          display: 'flex',
                          flexShrink: 0,
                        },
                        children: 'geddadadevicharan.vercel.app',
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
      ],
    },
  };
}

async function generateOgImages() {
  const ogDir = path.resolve(process.cwd(), 'public/og');
  if (!fs.existsSync(ogDir)) {
    fs.mkdirSync(ogDir, { recursive: true });
  }

  const symbolPaths = loadBrandSymbolPaths();

  for (const card of cards) {
    const svg = await satori(buildCardElement(card, symbolPaths) as any, {
      width: 1200,
      height: 630,
      fonts: satoriFonts,
    });

    const resvg = new Resvg(svg, {
      font: { loadSystemFonts: false },
      fitTo: { mode: 'width', value: 1200 },
    });

    const pngBuffer = resvg.render().asPng();
    const outputPath = path.join(ogDir, card.filename);
    fs.writeFileSync(outputPath, pngBuffer);
    console.log(`Generated OG Image: ${card.filename} (${(pngBuffer.length / 1024).toFixed(1)} KB)`);
  }
}

generateOgImages().catch((err) => {
  console.error('Error generating OG images:', err);
  process.exit(1);
});
