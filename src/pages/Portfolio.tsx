import { useState, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SEOHead } from '@/components/SEOHead';
import { ContactForm } from '@/components/ContactForm';
import { CredentialsSection } from '@/components/CredentialsSection';
import { HiddenIdentityBlock, FooterMicroBio } from '@/components/SEOContent';
import {
  generatePersonSchema,
  generateServiceSchema,
} from '@/lib/structuredData';
import { WindowChrome } from '@/components/WindowChrome';
import { HeroField } from '@/components/HeroField';
import { usePointerDepth } from '@/hooks/usePointerDepth';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { DownloadCVButton } from '@/components/motion/MicroFeedback';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { SvgStrokeReveal } from '@/components/motion/SvgStrokeReveal';
import { TextReveal } from '@/components/motion/TextReveal';
import { HeadingReveal } from '@/components/motion/HeadingReveal';
import { MorphIcon } from '@/components/motion/MorphIcon';
import { transitionPresets } from '@/lib/motion';
import {
  SoftwareProductIcon,
  VideoStudioIcon,
  WebEcosystemIcon,
  BusinessSystemsIcon,
  OfficialGithubIcon,
  OfficialInstagramIcon,
  OfficialLinkedinIcon,
  OfficialWhatsappIcon,
  VerifiedCheckIcon,
} from '@/components/icons/PortfolioIcons';
import { useTheme } from '@/hooks/useTheme';
import { Link } from 'react-router-dom';
import {
  Mail,
  MapPin,
  ExternalLink,
  GraduationCap,
  X,
  ArrowRight,
  BookOpen,
  ArrowUpRight,
  Film,
  Globe,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import profileImage from '@/assets/profile-avatar.png';

// 4 Primary Pathways — Map of Devicharan's Work
const primaryPathways = [
  {
    id: 'software',
    title: 'Software & Products',
    path: '/software',
    kicker: 'Digital Products',
    summary:
      'Architecting lightweight web apps, CBT simulation platforms, and user-owned Google Drive cloud backup systems.',
    evidence: 'ExamFlowOS · Free AP/TG CBT + Drive Sync',
    icon: SoftwareProductIcon,
  },
  {
    id: 'video',
    title: 'Video & Post-Production',
    path: '/video',
    kicker: 'Creative Studio',
    summary:
      'Commercial video editing, motion graphics, node-based color grading, and Fairlight audio mastering in DaVinci Resolve Studio on macOS.',
    evidence: 'DaVinci Resolve 20 Certified Colorist (94%)',
    icon: VideoStudioIcon,
  },
  {
    id: 'web',
    title: 'Websites & Digital',
    path: '/web',
    kicker: 'Managed Web',
    summary:
      'Design, technical SEO infrastructure, and continuous operational stewardship across live business web ecosystems.',
    evidence: 'Sri Lahari Studios · Annapurna Foundation',
    icon: WebEcosystemIcon,
  },
  {
    id: 'systems',
    title: 'Business Systems',
    path: '/systems',
    kicker: 'Operations Autopilot',
    summary:
      'Event-driven n8n automations, client intake routing, and business digital OS workflows that eliminate manual friction.',
    evidence: 'Studio Digital OS · Webhook Pipelines',
    icon: BusinessSystemsIcon,
  },
];

// Core Post-Production Services Matrix
const videoServices = [
  {
    name: 'Professional Video Editing',
    detail: 'Story-first assembly, pacing, and clean multi-cam timelines.',
  },
  {
    name: 'Commercial & Promotional Videos',
    detail: 'Brand films, studio launches, and conversion-focused promos.',
  },
  {
    name: 'Motion Graphics & Animation',
    detail: 'Custom Fusion kinetic typography, lower thirds, and callouts.',
  },
  {
    name: 'Cinematic Colour Grading',
    detail: 'Node-based colour management, Log-to-Rec.709, and skin balance.',
  },
  {
    name: 'Social Media Reels & Shorts',
    detail: 'Hook-driven vertical cuts tuned for Instagram & YouTube Shorts.',
  },
  {
    name: 'Corporate & Educational Videos',
    detail: 'Clear instructional framing, clean speech, and structured visuals.',
  },
  {
    name: 'YouTube & Content Editing',
    detail: 'Retention pacing, B-roll storytelling, and -14 LUFS audio polish.',
  },
];

// Technical Articles & Build Logs
const articles = [
  {
    id: 'examflowos-architecture',
    title: 'ExamFlowOS Architecture: Designing a Google Drive Cloud Backup System',
    category: 'Product Architecture',
    readTime: '6 min read',
    intro:
      'How I designed a Google Drive-based backup approach as part of ExamFlowOS’s zero-cost infrastructure strategy for state entrance students.',
    content: {
      whatIBuilt:
        'ExamFlowOS is a free, lightweight exam preparation and Computer-Based Testing (CBT) platform tailored for competitive entrance tests in Andhra Pradesh and Telangana (ECET, POLYCET, ICET).',
      howIBuiltIt:
        'Built using React, TypeScript, and Vite. The critical innovation is client-side data serialization that authenticates directly with the student’s personal Google Drive via Google Drive API, saving bookmarks, custom notes, and exam history directly into their personal cloud storage.',
      whyIBuiltIt:
        'Traditional cloud databases (Firebase, Supabase, Postgres) charge per read/write or compute hours. For a free student CBT platform running 150-question mock exams, recurring server costs would have forced paywalls onto students.',
      whatWentWrong:
        'OAuth token expiration and refresh handling inside iframes caused intermittent sync errors during multi-hour mock exams in early prototypes.',
      whatWorked:
        'Implementing local IndexedDB caching with deferred background synchronization to Google Drive completely solved the token interruption issue.',
      whatILearned:
        'Low-cost architecture requires rethinking data ownership. By letting users own their storage, you eliminate both backend liabilities and user subscription costs.',
    },
  },
  {
    id: 'video-editing-scale',
    title: 'Video Post-Production Systems: DaVinci Resolve Studio Workflows & Mastering',
    category: 'Post-Production',
    readTime: '7 min read',
    intro:
      'Key workflows, node structures, and Fairlight audio mastering pipelines refined across commercial and creator edits.',
    content: {
      whatIBuilt:
        'A standardized post-production operating system on macOS using DaVinci Resolve Studio for commercial promotions, events, and dynamic short-form storytelling.',
      howIBuiltIt:
        'Standardized timeline templates, fixed node-tree color grading structures, custom Fusion kinetic text macros, and Fairlight multi-bus audio mastering.',
      whyIBuiltIt:
        'Delivering consistent commercial and creator projects on schedule requires eliminating decision fatigue on repetitive technical steps like color management and loudness calibration.',
      whatWentWrong:
        'Early projects suffered from inconsistent audio across different mobile loudspeakers and headphone monitors due to relying on consumer headphone mixing.',
      whatWorked:
        'Enforcing strict ITU-R BS.1770 broadcast loudness standards (-14 LUFS integrated for digital platforms, -1.0 dB True Peak ceiling) in Fairlight eliminated all cross-device volume issues.',
      whatILearned:
        'Speed in creative work does not come from rushing; it comes from having an airtight, non-destructive pipeline where technical foundations are automated.',
    },
  },
  {
    id: 'sri-lahari-studios-os',
    title: 'Sri Lahari Studios: Building a Digital OS for a 10-Year Photography Business',
    category: 'Business Systems',
    readTime: '5 min read',
    intro:
      'Transforming a decade-old studio’s operations with a unified web platform, regional SEO, and n8n inquiry automations.',
    content: {
      whatIBuilt:
        'A unified digital presence and client intake operating system for Sri Lahari Studios, a 10-year operating studio with branches in Kothavalasa and Visakhapatnam.',
      howIBuiltIt:
        'Designed and coded a fast, mobile-first showcase web platform, structured regional Google Business profiles, and integrated automated webhook triggers into n8n.',
      whyIBuiltIt:
        'During peak wedding seasons, incoming inquiries were lost in unorganized chats and phone calls, leading to response lag and lost bookings.',
      whatWentWrong:
        'Initial form designs were too exhaustive, causing prospective clients on mobile connections to abandon quote requests halfway through.',
      whatWorked:
        'Reduced the booking intake to three essential questions with an instant direct routing fallback, increasing qualified inquiry submissions by over 60%.',
      whatILearned:
        'Local business technology succeeds when it eliminates friction for the customer while reducing mental overhead for the business owner.',
    },
  },
];

const workflowFaqItems = [
  {
    id: 'footage-handoff',
    question: 'How does raw footage handoff & delivery work?',
    answer:
      'Send camera originals or audio tracks via Google Drive, Frame.io, or local drive handoff in Vizag. You receive a time-coded review cut first, followed by graded 4K / 1080p masters in 16:9, 9:16, or 4:5.',
  },
  {
    id: 'grading-audio',
    question: 'What standards are used for colour & audio finishing?',
    answer:
      'Every project is finished inside DaVinci Resolve Studio on macOS using node-based Log-to-Rec.709 colour management and Fairlight ITU-R BS.1770 loudness calibration (-14 LUFS, -1.0 dB True Peak).',
  },
  {
    id: 'booking-scope',
    question: 'Do you take both local Vizag projects and remote clients?',
    answer:
      'Yes. In-person shoots, studio collaborations, and business web setups run across Visakhapatnam (Vizag), Visakhagram, and Kothavalasa, while remote post-production and software builds operate worldwide.',
  },
];

export function Portfolio() {
  const { theme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [selectedArticle, setSelectedArticle] = useState<(typeof articles)[0] | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>('footage-handoff');

  const {
    depth: heroPointerDepth,
    depthRef: heroPointerDepthRef,
    portraitRef: heroPortraitRef,
    containerRef: heroContainerRef,
    handlePointerMove: handleHeroPointerMove,
    handlePointerLeave: handleHeroPointerLeave,
  } = usePointerDepth(6, 0.08);

  useEffect(() => {
    if (!selectedArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedArticle(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedArticle]);

  return (
    <div className="relative min-h-screen text-foreground selection:bg-primary/20 selection:text-primary">
      <SEOHead
        title="Geddada Devicharan — Digital Product Builder, Video Editor & Creator"
        description="Digital Product Builder, Certified DaVinci Resolve 20 Video Editor & Post-Production Specialist serving Visakhapatnam (Vizag), Visakhagram & remote clients worldwide."
        path="/"
        breadcrumbs={[
          { name: 'Home', url: 'https://geddadadevicharan.vercel.app/' },
          { name: 'Works', url: 'https://geddadadevicharan.vercel.app/works' },
          { name: 'Software', url: 'https://geddadadevicharan.vercel.app/software' },
          { name: 'Video Studio', url: 'https://geddadadevicharan.vercel.app/video' },
          { name: 'Web & Systems', url: 'https://geddadadevicharan.vercel.app/web' },
          { name: 'Writing & Build Logs', url: 'https://geddadadevicharan.vercel.app/writing' },
          { name: 'Skills & Capabilities', url: 'https://geddadadevicharan.vercel.app/skills' },
          { name: 'Experiments & Lab', url: 'https://geddadadevicharan.vercel.app/experiments' },
          { name: 'Contact', url: 'https://geddadadevicharan.vercel.app/contact' },
        ]}
        structuredData={[generatePersonSchema(), generateServiceSchema()]}
      />

      <HiddenIdentityBlock />

      {/* =========================================================================
          1–3. HERO: INTRO & IDENTITY -> VALUE + CTAs -> SUPPORTING VISUAL
          ========================================================================= */}
      <section
        id="hero"
        ref={(node) => {
          heroContainerRef.current = node;
        }}
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className="relative pb-10 sm:pb-16 md:pb-22 w-full min-h-[54vh] sm:min-h-[60vh] flex flex-col justify-center items-start md:items-center text-left md:text-center overflow-x-clip page-shell-gutter"
      >
        <HeroField pointerDepthRef={heroPointerDepthRef} pointerDepth={heroPointerDepth} />

        <div className="relative z-10 w-full max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto flex flex-col items-start md:items-center">
          {/* 1. Intro & Identity */}
          <div className="hero-step-4 flex items-center gap-1.5 text-xs sm:text-sm font-mono text-foreground/85 font-medium tracking-wide justify-start md:justify-center">
            <span className="text-primary font-semibold">@imdvichrn</span>
            <VerifiedCheckIcon size={13} className="text-primary inline-block" />
            <span className="text-border" aria-hidden="true">·</span>
            <span className="text-muted-foreground text-[11px] sm:text-xs">Visakhapatnam · Remote</span>
          </div>

          <HeadingReveal
            text="Geddada Devicharan"
            className="hero-step-2 mt-2.5 sm:mt-3 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight text-foreground leading-[1.06] text-left md:text-center w-full"
          />

          <div className="hero-step-3 mt-2 sm:mt-3 text-xs sm:text-base md:text-lg text-foreground/90 font-normal tracking-normal max-w-2xl mx-0 md:mx-auto leading-snug px-0 md:px-2 text-left md:text-center">
            <TextReveal
              text="Digital Product Builder · Video Editor · Post-Production Specialist · Creator"
              delay={0.2}
            />
          </div>

          {/* 2. Short Value Statement + Primary & Secondary CTAs */}
          <p className="hero-step-5 mt-3 sm:mt-4 text-xs sm:text-sm md:text-base text-muted-foreground max-w-xl md:max-w-2xl mx-0 md:mx-auto leading-relaxed font-normal px-0 md:px-2 text-left md:text-center">
            Independent freelance video editor &amp; motion designer (DaVinci Resolve 20 Certified — 94%), builder of ExamFlowOS, and web systems developer — based in Visakhapatnam (Vizag) · Visakhagram, serving remote clients worldwide.
          </p>

          <div className="hero-step-6 mt-6 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-start md:justify-center gap-3 w-full sm:w-auto max-w-md md:max-w-none mx-0 md:mx-auto">
            <a
              href="#work-map"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('work-map');
                if (el) {
                  const y = el.getBoundingClientRect().top + window.scrollY - 64;
                  window.scrollTo({
                    top: y,
                    behavior: prefersReducedMotion ? 'auto' : 'smooth',
                  });
                }
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 h-11 sm:h-12 rounded-xl text-xs sm:text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/95 depth-interactive shadow-[0_2px_12px_hsl(var(--primary)/0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0 transition-all duration-200"
            >
              <span>Explore my work</span>
              <ArrowRight size={14} strokeWidth={2} />
            </a>

            <DownloadCVButton />

            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center px-5 h-11 sm:h-12 rounded-xl text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/40 depth-interactive transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
            >
              <span>Get in touch</span>
            </Link>
          </div>

          {/* 3. Supporting Visual: Portrait Anchor + Verified Snapshot */}
          <div className="hero-step-1 mt-8 sm:mt-10 w-full max-w-xl mx-0 md:mx-auto">
            <div className="depth-widget rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5 text-left">
              <div
                ref={heroPortraitRef}
                className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border border-border/80 bg-card shadow-md shrink-0 ring-1 ring-border/40 will-change-transform"
                style={{ transform: 'translate3d(0px, 0px, 0px)' }}
              >
                <img
                  src={profileImage}
                  alt="Geddada Devicharan editorial portrait"
                  width={96}
                  height={96}
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>

              <div className="flex-1 min-w-0 w-full space-y-2.5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-mono text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5 text-foreground font-medium">
                    <MapPin size={12} className="text-primary shrink-0" />
                    <span>Visakhapatnam (Vizag) · Visakhagram</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Remote Worldwide</span>
                </div>

                <div className="grid grid-cols-3 gap-2.5 sm:gap-4 pt-2 border-t border-border/40 text-xs font-mono">
                  <div className="min-w-0">
                    <span className="text-primary font-semibold block truncate">94%</span>
                    <span className="text-[11px] text-muted-foreground block truncate">Resolve 20</span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-foreground font-semibold block truncate">Free CBT</span>
                    <span className="text-[11px] text-muted-foreground block truncate">ExamFlowOS</span>
                  </div>
                  <div className="min-w-0">
                    <span className="text-foreground font-semibold block truncate">Raw → Out</span>
                    <span className="text-[11px] text-muted-foreground block truncate">4K Studio</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Official Channels */}
          <div className="hero-step-7 mt-4 sm:mt-5 flex flex-wrap items-center justify-start md:justify-center gap-x-3 sm:gap-x-4 gap-y-1 text-xs font-mono text-muted-foreground">
            <a
              href="mailto:devicharangeddada@gmail.com"
              className="hover:text-foreground transition-colors inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 px-1 sm:px-0 py-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded"
              aria-label="Send email to Devicharan"
            >
              <Mail size={12} className="text-primary shrink-0" strokeWidth={1.75} />
              <span>Email</span>
            </a>
            <span className="text-border" aria-hidden="true">·</span>
            <a
              href="https://github.com/imdvichrn/imdvichrn"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 px-1 sm:px-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded"
              aria-label="View GitHub Profile"
            >
              <OfficialGithubIcon size={13} className="shrink-0" />
              <span>GitHub</span>
            </a>
            <span className="text-border" aria-hidden="true">·</span>
            <a
              href="https://www.linkedin.com/in/geddadadevicharan"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 px-1 sm:px-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded"
              aria-label="View LinkedIn Profile"
            >
              <OfficialLinkedinIcon size={13} className="shrink-0" />
              <span>LinkedIn</span>
            </a>
            <span className="text-border" aria-hidden="true">·</span>
            <a
              href="https://instagram.com/imdvichrn"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 px-1 sm:px-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded"
              aria-label="View Instagram Profile"
            >
              <OfficialInstagramIcon size={13} className="shrink-0" />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. WORK CATEGORIES & SERVICES MATRIX
          ========================================================================= */}
      <section
        id="work-map"
        className="py-10 sm:py-16 md:py-22 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 max-w-[1240px] 2xl:max-w-[1380px] mx-auto border-t border-border/40"
      >
        <div className="space-y-8 sm:space-y-12">
          <ScrollReveal distance={16}>
            <div className="space-y-2.5 sm:space-y-3 max-w-3xl">
              <div className="text-xs font-mono uppercase tracking-widest text-primary font-medium">
                DISCIPLINES &amp; SERVICES
              </div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-foreground">
                What I build &amp; create.
              </h2>
              <p className="text-sm sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
                Four dedicated spaces covering software products, high-velocity post-production, managed web ecosystems, and automated business systems.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-7 xl:gap-8">
            {primaryPathways.map((pathway, idx) => {
              const Icon = pathway.icon;
              const gridSpan =
                idx === 0
                  ? 'md:col-span-12 lg:col-span-7'
                  : idx === 1
                  ? 'md:col-span-12 lg:col-span-5'
                  : 'md:col-span-6 lg:col-span-6';
              return (
                <ScrollReveal key={pathway.id} staggerIndex={idx} distance={18} className={gridSpan}>
                  <SpotlightCard className="h-full">
                    <Link
                      to={pathway.path}
                      className="p-6 sm:p-8 lg:p-9 xl:p-10 transition-all duration-200 flex flex-col justify-between space-y-6 group h-full select-none"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-muted/60 border border-border/80 flex items-center justify-center text-foreground group-hover:text-primary transition-colors">
                            <SvgStrokeReveal>
                              <Icon size={22} strokeWidth={1.6} />
                            </SvgStrokeReveal>
                          </div>
                          <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1 group-hover:text-foreground">
                            <span>Enter space</span>
                            <ArrowUpRight
                              size={14}
                              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                            />
                          </span>
                        </div>

                        <div className="space-y-1.5">
                          <div className="text-xs font-mono text-primary font-medium flex items-center gap-2">
                            <span>{pathway.kicker}</span>
                            {idx === 0 && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-highlight/20 text-foreground border border-highlight/40 font-semibold">
                                <span className="w-1 h-1 rounded-full bg-highlight" />
                                <span>Featured</span>
                              </span>
                            )}
                          </div>
                          <h3 className="font-display text-2xl sm:text-3xl font-normal text-foreground group-hover:text-primary transition-colors">
                            {pathway.title}
                          </h3>
                        </div>

                        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                          {pathway.summary}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-border/50 text-xs font-mono text-foreground/85 font-medium flex items-center justify-between">
                        <span className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-highlight shadow-[0_0_5px_hsl(var(--highlight))]" />
                          <span>{pathway.evidence}</span>
                        </span>
                        <span className="text-muted-foreground group-hover:text-primary transition-transform group-hover:translate-x-1 duration-150">
                          →
                        </span>
                      </div>
                    </Link>
                  </SpotlightCard>
                </ScrollReveal>
              );
            })}
          </div>

          {/* 7 Video Editing Services + Raw Footage In -> Finished Edit Out Workflow */}
          <ScrollReveal distance={16}>
            <div className="depth-widget rounded-2xl overflow-hidden">
              <WindowChrome
                title="Video Editing Services & Delivery Handshake"
                rightElement={
                  <span className="text-[11px] font-mono text-primary font-medium">
                    Raw footage in → Finished edit out
                  </span>
                }
              />
              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-border/40 pb-5">
                  <div className="space-y-1.5 max-w-2xl">
                    <div className="text-xs font-mono uppercase tracking-wider text-primary font-semibold flex items-center gap-1.5">
                      <Film size={14} />
                      <span>Post-Production Capabilities</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-normal text-foreground">
                      Raw footage in. Finished edit out.
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      Send camera originals or cloud folders; receive graded, loudness-calibrated masters ready for publish across every aspect ratio.
                    </p>
                  </div>
                  <Link
                    to="/video"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-primary hover:underline font-medium shrink-0"
                  >
                    <span>Explore Video Studio Specs</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>

                {/* 3-Step Transfer-to-Master Pipeline */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono">
                  <div className="p-4 rounded-xl bg-background/50 border border-border/40 space-y-1">
                    <span className="text-primary font-semibold block">01 · Raw Footage In</span>
                    <span className="text-muted-foreground leading-relaxed block">
                      Upload camera log files, voice tracks, or Google Drive / Frame.io folders with brief notes.
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-background/50 border border-border/40 space-y-1">
                    <span className="text-foreground font-semibold block">02 · Resolve Studio Finish</span>
                    <span className="text-muted-foreground leading-relaxed block">
                      Story cut, Fusion graphics, node-based colour grading, and -14 LUFS Fairlight audio mix.
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-background/50 border border-border/40 space-y-1">
                    <span className="text-primary font-semibold block">03 · Finished Edit Out</span>
                    <span className="text-muted-foreground leading-relaxed block">
                      Approved 4K / 1080p deliverables in 16:9, 9:16, or 4:5 returned cleanly on schedule.
                    </span>
                  </div>
                </div>

                {/* All 7 Video Services */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {videoServices.map((svc) => (
                    <div
                      key={svc.name}
                      className="p-3.5 rounded-xl border border-border/40 bg-card/40 space-y-1"
                    >
                      <div className="text-xs font-semibold text-foreground">{svc.name}</div>
                      <p className="text-[11px] text-muted-foreground leading-relaxed">{svc.detail}</p>
                    </div>
                  ))}
                  <Link
                    to="/contact"
                    className="p-3.5 rounded-xl border border-primary/30 bg-primary/5 hover:bg-primary/10 transition-colors flex flex-col justify-between group"
                  >
                    <div className="text-xs font-semibold text-primary">Commission an Edit</div>
                    <div className="text-[11px] font-mono text-foreground flex items-center gap-1 pt-2">
                      <span>Book Slot</span>
                      <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =========================================================================
          5. SELECTED WORK & HONEST CURATING STATE
          ========================================================================= */}
      <section
        id="work"
        className="py-10 sm:py-16 md:py-22 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 max-w-[1240px] 2xl:max-w-[1380px] mx-auto border-t border-border/40"
      >
        <div className="space-y-8 sm:space-y-12">
          <ScrollReveal distance={16}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-5 sm:pb-6 border-b border-border/40">
              <div className="space-y-2.5 sm:space-y-3 max-w-3xl">
                <div className="text-xs font-mono uppercase tracking-widest text-primary font-medium">
                  HIGHLIGHTS
                </div>
                <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-foreground">
                  Selected work in depth.
                </h2>
                <p className="text-sm sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
                  Shipped software platforms, managed local web systems, and commercial post-production workflows — clearly separated from upcoming releases.
                </p>
              </div>

              <Link
                to="/works"
                className="text-xs sm:text-sm font-medium text-foreground hover:text-primary transition-colors inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 shrink-0"
              >
                <span>Explore All Works</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </ScrollReveal>

          {/* ExamFlowOS Authentic Window */}
          <ScrollReveal distance={20} staggerIndex={1}>
            <article className="rounded-2xl depth-widget overflow-hidden">
              <WindowChrome
                title="ExamFlowOS — Computer-Based Testing & Preparation Platform"
                rightElement={
                  <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-highlight/15 border border-highlight/40">
                    <span className="w-1.5 h-1.5 rounded-full bg-highlight shadow-[0_0_6px_hsl(var(--highlight))]" />
                    <span className="text-[11px] font-mono text-foreground font-semibold">Live</span>
                  </div>
                }
              />

              <div className="p-6 sm:p-8 md:p-10 lg:p-12 space-y-8">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-border/40">
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-2xl overflow-hidden border border-border bg-card/80 shrink-0 shadow-sm mt-0.5">
                      <img
                        src="/examflow-logo.jpg"
                        alt="ExamFlowOS official app logo"
                        width={64}
                        height={64}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="space-y-2 max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted-foreground">
                        <span className="text-primary font-semibold uppercase tracking-wider">
                          Flagship Software
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-foreground font-semibold">
                          AP &amp; TG Entrance CBT
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-foreground/90 font-medium">
                          IndexedDB + Drive Sync
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-muted-foreground">100% Free for Students</span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-4xl lg:text-5xl font-normal text-foreground">
                        ExamFlowOS
                      </h3>
                      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed pt-1">
                        A free, lightweight exam preparation and Computer-Based Testing (CBT) platform built for competitive entrance exams in Andhra Pradesh and Telangana (ECET, POLYCET, ICET). Designed with personal Google Drive sync so student history persists without recurring server costs.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0 pt-2 lg:pt-0">
                    <a
                      href="https://examflowos.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/95 depth-interactive shadow-sm"
                    >
                      <span>Visit ExamFlowOS</span>
                      <ExternalLink size={13} />
                    </a>
                    <Link
                      to="/works/examflow-os"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-medium depth-surface depth-interactive hover:border-foreground/40 text-foreground transition-colors"
                    >
                      <span>Case Study</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 lg:gap-5 text-xs font-mono text-muted-foreground">
                  <div className="p-4 sm:p-5 rounded-xl bg-background/50 border border-highlight/40 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-8 h-8 bg-highlight/10 rounded-bl-full pointer-events-none" />
                    <span className="text-foreground font-bold text-sm sm:text-base block flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-highlight shadow-[0_0_5px_hsl(var(--highlight))]" />
                      <span>AP &amp; TG</span>
                    </span>
                    <span className="text-[11px] sm:text-xs">ECET · ICET · POLYCET</span>
                  </div>
                  <div className="p-4 sm:p-5 rounded-xl bg-background/50 border border-border/50">
                    <span className="text-foreground font-bold text-sm sm:text-base block">Offline-First</span>
                    <span className="text-[11px] sm:text-xs">IndexedDB local engine</span>
                  </div>
                  <div className="p-4 sm:p-5 rounded-xl bg-background/50 border border-border/50">
                    <span className="text-foreground font-bold text-sm sm:text-base block">100% Free</span>
                    <span className="text-[11px] sm:text-xs">Zero student paywalls</span>
                  </div>
                  <div className="p-4 sm:p-5 rounded-xl bg-background/50 border border-border/50">
                    <span className="text-primary font-bold text-sm sm:text-base block">Google Drive</span>
                    <span className="text-[11px] sm:text-xs">Client-side cloud sync</span>
                  </div>
                </div>
              </div>
            </article>
          </ScrollReveal>

          {/* Sri Lahari Studios & Video Deliverables */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <ScrollReveal distance={18} staggerIndex={0}>
              <article className="p-6 sm:p-8 lg:p-9 rounded-2xl depth-widget depth-interactive hover:border-foreground/30 space-y-6 flex flex-col justify-between h-full">
                <div className="space-y-4">
                  <div className="text-xs font-mono text-primary font-semibold uppercase">
                    Business Digital Ecosystem · Live
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-normal text-foreground">
                    Sri Lahari Studios OS
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    Modernized the digital presence and client intake of a 10-year operating photography studio in Kothavalasa and Vizag with responsive web architecture, regional SEO, and automated inquiry routing.
                  </p>
                  <div className="text-xs font-mono text-muted-foreground space-y-1.5 pt-1">
                    <div>• Responsive studio showcase web platform</div>
                    <div>• Regional search optimization across Kothavalasa &amp; Visakhapatnam (Vizag)</div>
                    <div>• Direct WhatsApp client intake &amp; triage</div>
                  </div>
                </div>

                <div className="pt-5 border-t border-border/50">
                  <Link
                    to="/works/sri-lahari-studios"
                    className="text-xs sm:text-sm font-medium text-foreground hover:text-primary transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Read Studio Case Study</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </article>
            </ScrollReveal>

            <ScrollReveal distance={18} staggerIndex={1}>
              <article className="p-6 sm:p-8 lg:p-9 rounded-2xl depth-widget depth-interactive hover:border-foreground/30 space-y-6 flex flex-col justify-between h-full">
                <div className="space-y-4">
                  <div className="text-xs font-mono text-primary font-semibold uppercase flex items-center gap-1.5">
                    <span>DaVinci Resolve 20 · Certified (94%)</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-normal text-foreground">
                    Video Post-Production &amp; Color
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    End-to-end creative post-production in DaVinci Resolve Studio on macOS across commercial promotions, music events, and social campaigns.
                  </p>
                  <div className="text-xs font-mono text-muted-foreground space-y-1.5 pt-1">
                    <div>• Node-based color grading &amp; color space transforms</div>
                    <div>• Fairlight ITU-R BS.1770 broadcast audio mastering</div>
                    <div>• Perfect Pack ($10 USD Resolve toolkit · In Development · Concept)</div>
                  </div>
                </div>

                <div className="pt-5 border-t border-border/40 flex items-center justify-between gap-2">
                  <Link
                    to="/works/video-editing-post-production"
                    className="text-xs sm:text-sm font-medium text-foreground hover:text-primary transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Explore Post-Production</span>
                    <ArrowRight size={13} />
                  </Link>
                  <Link
                    to="/works/perfect-pack"
                    className="text-xs font-mono text-primary hover:underline"
                  >
                    Perfect Pack ↗
                  </Link>
                </div>
              </article>
            </ScrollReveal>
          </div>

          {/* Honest Curating State Banner */}
          <ScrollReveal distance={14}>
            <div className="p-5 sm:p-6 rounded-2xl border border-border/60 bg-muted/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-mono text-primary font-semibold uppercase tracking-wider">
                  Honest Curating Status
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl">
                  Select commercial edits remain under client NDA while the public 2026 showreel cuts are actively curated. In-development products like <strong className="text-foreground font-medium">Perfect Pack</strong> are clearly labelled separate from live deployments.
                </p>
              </div>
              <Link
                to="/works/annapurna-foundation"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-foreground hover:text-primary transition-colors shrink-0"
              >
                <span>See Annapurna Foundation Case Study</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* =========================================================================
          6. KEY CREDENTIALS (DAVINCI RESOLVE 20 & ACADEMIC RIGOR)
          ========================================================================= */}
      <CredentialsSection />

      {/* =========================================================================
          TECHNICAL BUILD LOGS (CONCISE SHELF)
          ========================================================================= */}
      <section
        id="writing"
        className="py-10 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 max-w-[1240px] 2xl:max-w-[1380px] mx-auto border-t border-border/40"
      >
        <div className="space-y-7 sm:space-y-10">
          <ScrollReveal distance={16}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-4 sm:pb-5 border-b border-border/40">
              <div className="space-y-2 max-w-3xl">
                <div className="text-xs font-mono uppercase tracking-widest text-primary font-medium">
                  WRITING
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-normal tracking-tight text-foreground">
                  Technical build logs.
                </h2>
              </div>

              <Link
                to="/writing"
                className="text-xs sm:text-sm font-medium text-foreground hover:text-primary transition-colors inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 shrink-0"
              >
                <span>View All Logs</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((art, idx) => (
              <ScrollReveal key={art.id} staggerIndex={idx} distance={18}>
                <article className="p-6 sm:p-7 rounded-2xl border border-border/60 bg-card/40 backdrop-blur-xs flex flex-col justify-between space-y-5 hover:border-foreground/40 transition-all duration-200 h-full">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
                      <span className="text-primary font-semibold">{art.category}</span>
                      <span>{art.readTime}</span>
                    </div>

                    <h3 className="font-display text-2xl font-normal text-foreground leading-snug">
                      {art.title}
                    </h3>

                    <p className="text-sm text-muted-foreground leading-relaxed">{art.intro}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedArticle(art)}
                    className="w-full py-2.5 px-4 rounded-xl text-xs font-medium border border-border/80 hover:border-foreground/50 bg-background/60 text-foreground transition-colors flex items-center justify-center gap-2 depth-interactive min-h-[44px]"
                  >
                    <BookOpen size={13} />
                    <span>Read Reflection</span>
                  </button>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ARTICLE READER MODAL */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-[60] bg-background/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedArticle(null);
          }}
        >
          <div className="relative w-full max-w-[760px] bg-card border border-border/60 rounded-2xl shadow-2xl p-6 sm:p-10 md:p-12 my-8 animate-in fade-in-0 zoom-in-95 duration-200">
            <button
              type="button"
              onClick={() => setSelectedArticle(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors flex items-center justify-center"
              aria-label="Close article"
            >
              <X size={18} />
            </button>

            <div className="space-y-8">
              <div className="space-y-2 border-b border-border/40 pb-6 pr-10">
                <div className="text-xs font-mono text-primary font-medium">
                  {selectedArticle.category} · {selectedArticle.readTime}
                </div>
                <h1
                  id="article-modal-title"
                  className="font-display text-2xl sm:text-4xl lg:text-5xl font-normal text-foreground"
                >
                  {selectedArticle.title}
                </h1>
                <p className="text-xs text-muted-foreground">
                  By Geddada Devicharan (@imdvichrn) · Visakhapatnam (Vizag) · Visakhagram
                </p>
              </div>

              <div className="font-sans text-[15.5px] sm:text-[17px] leading-[1.75] text-foreground/90 space-y-6 max-w-[680px]">
                <div>
                  <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground mb-1">
                    1. What I Built
                  </h2>
                  <p>{selectedArticle.content.whatIBuilt}</p>
                </div>

                <div>
                  <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground mb-1">
                    2. How I Built It
                  </h2>
                  <p>{selectedArticle.content.howIBuiltIt}</p>
                </div>

                <div>
                  <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-foreground mb-1">
                    3. Why I Built It
                  </h2>
                  <p>{selectedArticle.content.whyIBuiltIt}</p>
                </div>

                <div>
                  <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-500 mb-1">
                    4. What Went Wrong
                  </h2>
                  <p>{selectedArticle.content.whatWentWrong}</p>
                </div>

                <div>
                  <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-500 mb-1">
                    5. What Worked
                  </h2>
                  <p>{selectedArticle.content.whatWorked}</p>
                </div>

                <div>
                  <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-primary mb-1">
                    6. What I Learned
                  </h2>
                  <p>{selectedArticle.content.whatILearned}</p>
                </div>
              </div>

              <div className="pt-6 border-t border-border/40 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="px-6 py-2.5 min-h-[44px] rounded-xl text-xs font-medium bg-foreground text-background hover:bg-foreground/90 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          7. CONCISE ABOUT & ACADEMIC RIGOR
          ========================================================================= */}
      <section
        id="about"
        className="py-10 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 max-w-[1240px] 2xl:max-w-[1380px] mx-auto border-t border-border/40"
      >
        <div className="space-y-7 sm:space-y-10">
          <ScrollReveal distance={16}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-4 sm:pb-5 border-b border-border/40">
              <div className="space-y-2 max-w-3xl">
                <div className="text-xs font-mono uppercase tracking-widest text-primary font-medium">
                  BACKGROUND
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-normal tracking-tight text-foreground">
                  About Geddada Devicharan.
                </h2>
              </div>

              <Link
                to="/about"
                className="text-xs sm:text-sm font-medium text-foreground hover:text-primary transition-colors inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 shrink-0"
              >
                <span>Full Biography</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <ScrollReveal
              className="lg:col-span-7 space-y-5 text-sm sm:text-base text-muted-foreground leading-relaxed"
              distance={16}
              staggerIndex={0}
            >
              <p>
                Operating across video post-production in DaVinci Resolve Studio (Certified Colorist — 94%), software engineering (ExamFlowOS), managed web ecosystems like Sri Lahari Studios and Annapurna Foundation, and practical workflow automation from Andhra Pradesh, India.
              </p>
              <p>
                My approach pairs electrical engineering precision with calm, minimal design: remove unnecessary complexity, keep operating costs lean, and build tools people can rely on every day.
              </p>

              <div className="pt-4 border-t border-border/40 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-mono text-muted-foreground">
                <div>
                  <span className="text-foreground block font-semibold">Name</span>
                  Geddada Devicharan
                </div>
                <div>
                  <span className="text-foreground block font-semibold">Identity</span>
                  @imdvichrn
                </div>
                <div>
                  <span className="text-foreground block font-semibold">Base</span>
                  Visakhapatnam (Vizag) · Visakhagram, AP
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal className="lg:col-span-5 space-y-6" distance={16} staggerIndex={1}>
              <div className="p-5 sm:p-7 rounded-2xl border border-border/60 bg-card/40 backdrop-blur-xs space-y-4">
                <div className="flex items-center gap-2 font-semibold text-foreground text-sm sm:text-base">
                  <GraduationCap size={18} className="text-primary" />
                  <span>Academic &amp; Industrial Rigor</span>
                </div>
                <div className="space-y-3 text-xs sm:text-sm text-muted-foreground">
                  <div className="border-l-2 border-primary/50 pl-3 space-y-0.5">
                    <div className="font-semibold text-foreground">
                      B.Tech Electrical &amp; Electronics Engineering
                    </div>
                    <div>Final Year · Andhra University affiliated college, Visakhapatnam (Vizag)</div>
                  </div>
                  <div className="border-l-2 border-border pl-3 space-y-0.5">
                    <div className="font-semibold text-foreground">Diploma in EEE &amp; 10th (PDL)</div>
                    <div>M.R.A.G.R. Govt Polytechnic, Vizianagaram · Foundational 10th (PDL)</div>
                  </div>
                  <div className="border-l-2 border-border pl-3 space-y-0.5">
                    <div className="font-semibold text-foreground">
                      NPTEL Cloud Computing · Elite (77%)
                    </div>
                    <div>IIT Kharagpur / SWAYAM · 12-week course (Jul–Oct 2026)</div>
                  </div>
                  <div className="border-l-2 border-border pl-3 space-y-0.5">
                    <div className="font-semibold text-foreground">
                      BHEL Visakhapatnam &amp; ALATHALA Solar/Wind Workshop
                    </div>
                    <div>BHEL HPVP industrial training &amp; ALATHALA Industries Pvt Ltd workshop (M.R.A.G.R. Polytechnic)</div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* =========================================================================
          8. LOCAL PRESENCE (VISAKHAGRAM, VIZAG, VISAKHAPATNAM) & REMOTE WORKFLOW
          ========================================================================= */}
      <section
        id="local-workflow"
        className="py-10 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 max-w-[1240px] 2xl:max-w-[1380px] mx-auto border-t border-border/40"
      >
        <ScrollReveal distance={16}>
          <div className="depth-widget rounded-2xl overflow-hidden">
            <WindowChrome
              title="Local Collaboration & Remote Post-Production"
              rightElement={
                <span className="text-[11px] font-mono text-muted-foreground">
                  IST (UTC+5:30)
                </span>
              }
            />
            <div className="p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
              <div className="lg:col-span-6 space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-primary font-semibold flex items-center gap-1.5">
                  <MapPin size={14} />
                  <span>Regional &amp; Remote Coverage</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-normal text-foreground">
                  Visakhapatnam (Vizag) &amp; Visakhagram — plus remote worldwide.
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Available for on-location studio collaborations and local business digital systems across <strong className="text-foreground font-medium">Visakhapatnam (Vizag)</strong>, <strong className="text-foreground font-medium">Visakhagram</strong>, <strong className="text-foreground font-medium">Vizianagaram</strong>, and Kothavalasa, while running structured remote post-production for creators and agencies worldwide.
                </p>

                {/* Compact Expandable Workflow Scope Accordion with MorphIcon plus-minus */}
                <div className="pt-2 divide-y divide-border/40 border-t border-border/40">
                  {workflowFaqItems.map((item) => {
                    const isOpen = openFaqId === item.id;
                    return (
                      <div key={item.id} className="py-1">
                        <button
                          type="button"
                          onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                          aria-expanded={isOpen}
                          aria-controls={`faq-panel-${item.id}`}
                          className="w-full min-h-[44px] py-2 flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-medium text-foreground hover:text-primary transition-colors cursor-pointer"
                        >
                          <span>{item.question}</span>
                          <MorphIcon variant="plus-minus" active={isOpen} size={15} className="text-primary" />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              id={`faq-panel-${item.id}`}
                              initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                              transition={prefersReducedMotion ? { duration: 0.01 } : transitionPresets.standard}
                              className="overflow-hidden"
                            >
                              <p className="pb-3 pr-4 text-xs text-muted-foreground leading-relaxed">
                                {item.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 text-xs sm:text-sm">
                <div className="p-4 rounded-xl bg-background/50 border border-border/50 space-y-2">
                  <div className="flex items-center gap-2 font-semibold text-foreground">
                    <CheckCircle2 size={15} className="text-primary shrink-0" />
                    <span>Local In-Person &amp; Coastal AP</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Direct hard-drive footage handoff, local brand film edits, regional SEO, and business system deployment across Visakhapatnam (Vizag), Visakhagram, and coastal Andhra Pradesh.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-background/50 border border-border/50 space-y-2">
                  <div className="flex items-center gap-2 font-semibold text-foreground">
                    <Globe size={15} className="text-primary shrink-0" />
                    <span>Remote Cloud Pipeline</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Structured folder intake via Google Drive or Frame.io, time-coded review cuts, and broadcast-compliant master exports without time-zone friction.
                  </p>
                </div>

                <div className="sm:col-span-2 p-4 rounded-xl bg-muted/30 border border-border/40 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5 text-foreground">
                    <Clock size={13} className="text-primary" />
                    <span>Turnaround scoped clearly before edit start</span>
                  </span>
                  <Link to="/contact" className="text-primary hover:underline min-h-[40px] inline-flex items-center">
                    Start a remote or local brief →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* =========================================================================
          9. CONTACT / WHATSAPP & COMPACT FOOTER
          ========================================================================= */}
      <section
        id="contact"
        className="py-10 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 max-w-[1240px] 2xl:max-w-[1380px] mx-auto border-t border-border/40"
      >
        <ScrollReveal distance={18}>
          <div className="max-w-3xl lg:max-w-4xl mx-auto space-y-8 sm:space-y-10 text-center">
            <div className="space-y-3">
              <div className="text-xs font-mono uppercase tracking-widest text-primary font-medium">
                DIRECT CHANNELS
              </div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-foreground">
                Direct communication.
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
                Reach out directly on WhatsApp or email for software products, video post-production, website management, and business automations.
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="https://wa.me/916303468707"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 h-11 rounded-xl text-xs sm:text-sm font-medium bg-emerald-600 text-white hover:bg-emerald-700 depth-interactive shadow-sm transition-colors"
                >
                  <OfficialWhatsappIcon size={16} />
                  <span>WhatsApp (+91 6303468707)</span>
                </a>
                <a
                  href="mailto:devicharangeddada@gmail.com"
                  className="inline-flex items-center gap-2 px-5 h-11 rounded-xl text-xs sm:text-sm font-medium depth-surface depth-interactive text-foreground hover:border-foreground/40 transition-colors"
                >
                  <Mail size={15} className="text-primary" />
                  <span>devicharangeddada@gmail.com</span>
                </a>
              </div>
            </div>

            <div className="w-full text-left">
              <ContactForm
                title="Send a Direct Message"
                subtitle="Leave a note below with your project context or inquiry."
              />
            </div>
          </div>
        </ScrollReveal>
      </section>

      <footer className="py-12 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 max-w-[1240px] 2xl:max-w-[1380px] mx-auto border-t border-border/40">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1">
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <div className="relative w-5 h-5 shrink-0">
                <img
                  src="/masters/logo-dark-mode.png"
                  alt="Geddada Devicharan logo mark"
                  width="20"
                  height="20"
                  className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-150 ${
                    theme === 'dark' ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                />
                <img
                  src="/masters/logo-light-mode.png"
                  alt="Geddada Devicharan logo mark"
                  width="20"
                  height="20"
                  className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-150 ${
                    theme === 'light' ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                />
              </div>
              <p className="text-base font-semibold text-foreground">Geddada Devicharan</p>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Digital Product Builder · Video Editor · Digital Systems
            </p>
            <p className="text-[11px] sm:text-xs font-mono text-muted-foreground/60 pt-0.5">
              Visakhapatnam (Vizag) · Visakhagram · Remote Worldwide · © {new Date().getFullYear()}
            </p>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-muted-foreground">
            <Link to="/works" className="hover:text-foreground transition-colors">
              Works
            </Link>
            <Link to="/software" className="hover:text-foreground transition-colors">
              Software
            </Link>
            <Link to="/video" className="hover:text-foreground transition-colors">
              Video
            </Link>
            <Link to="/web" className="hover:text-foreground transition-colors">
              Web
            </Link>
            <Link to="/systems" className="hover:text-foreground transition-colors">
              Systems
            </Link>
            <Link to="/writing" className="hover:text-foreground transition-colors">
              Writing
            </Link>
            <Link to="/about" className="hover:text-foreground transition-colors">
              About
            </Link>
            <Link to="/contact" className="hover:text-foreground transition-colors">
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com/imdvichrn/imdvichrn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 text-muted-foreground hover:text-foreground depth-interactive transition-colors rounded-lg"
            >
              <OfficialGithubIcon size={17} />
            </a>
            <a
              href="https://www.linkedin.com/in/geddadadevicharan"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 text-muted-foreground hover:text-foreground depth-interactive transition-colors rounded-lg"
            >
              <OfficialLinkedinIcon size={17} />
            </a>
            <a
              href="https://www.instagram.com/imdvichrn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="p-2.5 text-muted-foreground hover:text-foreground depth-interactive transition-colors rounded-lg"
            >
              <OfficialInstagramIcon size={17} />
            </a>
          </div>
        </div>

        <FooterMicroBio />
      </footer>
    </div>
  );
}

export default Portfolio;
