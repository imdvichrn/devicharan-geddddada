import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { HelmetProvider, Helmet } from "react-helmet-async";
import { AnimatePresence } from "motion/react";
import { ThemeProvider } from "@/hooks/useTheme";
import { PageTransition } from "@/components/PageTransition";
import { Navigation } from "@/components/Navigation";
import { BackgroundLoop } from "@/components/BackgroundLoop";
import { Chatbot } from "@/components/Chatbot";
import { ScrollToTop } from "@/components/ScrollToTop";
import { PageContainer } from "@/components/PageContainer";
import { Analytics } from '@vercel/analytics/react';
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Portfolio } from "./pages/Portfolio";
import NotFound from "./pages/NotFound";

const VideoEditingPostProduction = lazy(() => import("./pages/projects/VideoEditingPostProduction"));
const AnnapurnaFoundationPage = lazy(() => import("./pages/projects/AnnapurnaFoundationPage"));
const ExamFlowOSPage = lazy(() => import("./pages/projects/ExamFlowOSPage"));
const ProjectPage = lazy(() => import("./pages/ProjectPage"));
const PerfectPackPage = lazy(() => import("./pages/PerfectPackPage"));
const WorkPage = lazy(() => import("./pages/WorkPage"));
const SoftwarePage = lazy(() => import("./pages/SoftwarePage"));
const VideoPage = lazy(() => import("./pages/VideoPage"));
const WebPage = lazy(() => import("./pages/WebPage"));
const SystemsPage = lazy(() => import("./pages/SystemsPage"));
const WritingPage = lazy(() => import("./pages/WritingPage"));
const ExperimentsPage = lazy(() => import("./pages/ExperimentsPage"));
const ExperimentDetailPage = lazy(() => import("./pages/ExperimentDetailPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const SkillsPage = lazy(() => import("./pages/SkillsPage"));
const ExamFlowOSJourney = lazy(() => import("./pages/blog/ExamFlowOSJourney"));
const ExamFlowOSGuide = lazy(() => import("./pages/blog/ExamFlowOSGuide"));
const ExamFlowOSRegistrations = lazy(() => import("./pages/blog/ExamFlowOSRegistrations"));
const ZeroCostArchitecture = lazy(() => import("./pages/blog/ZeroCostArchitecture"));
const TenYearStudioMonetization = lazy(() => import("./pages/blog/TenYearStudioMonetization"));
const LessonsFrom700Users = lazy(() => import("./pages/blog/LessonsFrom700Users"));
const CleanWebArchitecture = lazy(() => import("./pages/blog/CleanWebArchitecture"));
const CognitiveLoadAndLearning = lazy(() => import("./pages/blog/CognitiveLoadAndLearning"));

const queryClient = new QueryClient();

function RouteFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center text-xs font-mono text-muted-foreground">
      Loading view…
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
          {/* Canonical Homepage */}
          <Route path="/" element={<PageTransition><PageContainer maxWidth="wide"><Portfolio /></PageContainer></PageTransition>} />
          
          {/* Canonical Works Hub */}
          <Route path="/works" element={<PageTransition><PageContainer maxWidth="wide"><WorkPage /></PageContainer></PageTransition>} />
          <Route path="/work" element={<Navigate to="/works" replace />} />
          <Route path="/projects" element={<Navigate to="/works" replace />} />
          
          {/* 4 Dedicated Work Disciplines */}
          <Route path="/software" element={<PageTransition><PageContainer maxWidth="wide"><SoftwarePage /></PageContainer></PageTransition>} />
          <Route path="/works/software" element={<Navigate to="/software" replace />} />
          <Route path="/work/software" element={<Navigate to="/software" replace />} />
          <Route path="/products" element={<Navigate to="/software" replace />} />
          <Route path="/work/products" element={<Navigate to="/software" replace />} />

          <Route path="/video" element={<PageTransition><PageContainer maxWidth="wide"><VideoPage /></PageContainer></PageTransition>} />
          <Route path="/works/video" element={<Navigate to="/video" replace />} />
          <Route path="/work/video" element={<Navigate to="/video" replace />} />
          <Route path="/video-editing" element={<Navigate to="/video" replace />} />
          
          <Route path="/web" element={<PageTransition><PageContainer maxWidth="wide"><WebPage /></PageContainer></PageTransition>} />
          <Route path="/works/web" element={<Navigate to="/web" replace />} />
          <Route path="/work/web" element={<Navigate to="/web" replace />} />
          <Route path="/websites" element={<Navigate to="/web" replace />} />
          <Route path="/work/websites" element={<Navigate to="/web" replace />} />

          <Route path="/systems" element={<PageTransition><PageContainer maxWidth="wide"><SystemsPage /></PageContainer></PageTransition>} />
          <Route path="/works/systems" element={<Navigate to="/systems" replace />} />
          <Route path="/work/systems" element={<Navigate to="/systems" replace />} />
          
          {/* Canonical Experiments & Individual Experiment Detail Pages */}
          <Route path="/experiments" element={<PageTransition><PageContainer maxWidth="default"><ExperimentsPage /></PageContainer></PageTransition>} />
          <Route path="/experiments/:experimentId" element={<PageTransition><PageContainer maxWidth="default"><ExperimentDetailPage /></PageContainer></PageTransition>} />

          {/* Canonical About & Contact Pages */}
          <Route path="/about" element={<PageTransition><PageContainer maxWidth="default"><AboutPage /></PageContainer></PageTransition>} />
          <Route path="/contact" element={<PageTransition><PageContainer maxWidth="default"><ContactPage /></PageContainer></PageTransition>} />

          {/* Skills & Writing */}
          <Route path="/skills" element={<PageTransition><PageContainer maxWidth="wide"><SkillsPage /></PageContainer></PageTransition>} />
          <Route path="/writing" element={<PageTransition><PageContainer maxWidth="default"><WritingPage /></PageContainer></PageTransition>} />
          <Route path="/writing/examflowos-10000-registrations" element={<PageTransition><PageContainer maxWidth="default"><ExamFlowOSRegistrations /></PageContainer></PageTransition>} />
          <Route path="/writing/architecture-of-zero-cost" element={<PageTransition><PageContainer maxWidth="default"><ZeroCostArchitecture /></PageContainer></PageTransition>} />
          <Route path="/writing/monetization-of-10-year-studio" element={<PageTransition><PageContainer maxWidth="default"><TenYearStudioMonetization /></PageContainer></PageTransition>} />
          <Route path="/writing/lessons-from-700-active-users" element={<PageTransition><PageContainer maxWidth="default"><LessonsFrom700Users /></PageContainer></PageTransition>} />
          <Route path="/writing/the-clean-web-architecture" element={<PageTransition><PageContainer maxWidth="default"><CleanWebArchitecture /></PageContainer></PageTransition>} />
          <Route path="/writing/cognitive-load-spaced-repetition-learning" element={<PageTransition><PageContainer maxWidth="default"><CognitiveLoadAndLearning /></PageContainer></PageTransition>} />
          
          {/* Canonical Individual Work / Project Pages */}
          <Route path="/works/examflow-os" element={<PageTransition><PageContainer maxWidth="wide"><ExamFlowOSPage /></PageContainer></PageTransition>} />
          <Route path="/project/examflow-os" element={<Navigate to="/works/examflow-os" replace />} />
          <Route path="/projects/examflow-os" element={<Navigate to="/works/examflow-os" replace />} />
          <Route path="/work/examflow-os" element={<Navigate to="/works/examflow-os" replace />} />
          <Route path="/examflow-os" element={<Navigate to="/works/examflow-os" replace />} />

          <Route path="/works/perfect-pack" element={<PageTransition><PageContainer maxWidth="default"><PerfectPackPage /></PageContainer></PageTransition>} />
          <Route path="/perfect-pack" element={<Navigate to="/works/perfect-pack" replace />} />
          <Route path="/project/perfect-pack" element={<Navigate to="/works/perfect-pack" replace />} />
          <Route path="/projects/perfect-pack" element={<Navigate to="/works/perfect-pack" replace />} />
          <Route path="/work/perfect-pack" element={<Navigate to="/works/perfect-pack" replace />} />

          <Route path="/works/annapurna-foundation" element={<PageTransition><PageContainer maxWidth="wide"><AnnapurnaFoundationPage /></PageContainer></PageTransition>} />
          <Route path="/project/annapurna-foundation" element={<Navigate to="/works/annapurna-foundation" replace />} />
          <Route path="/projects/annapurna-foundation" element={<Navigate to="/works/annapurna-foundation" replace />} />
          <Route path="/work/annapurna-foundation" element={<Navigate to="/works/annapurna-foundation" replace />} />

          <Route path="/works/video-editing-post-production" element={<PageTransition><PageContainer maxWidth="wide"><VideoEditingPostProduction /></PageContainer></PageTransition>} />
          <Route path="/projects/video-editing-post-production" element={<Navigate to="/works/video-editing-post-production" replace />} />
          <Route path="/project/video-editing-post-production" element={<Navigate to="/works/video-editing-post-production" replace />} />
          <Route path="/work/video-editing-post-production" element={<Navigate to="/works/video-editing-post-production" replace />} />

          {/* Dynamic Works Catch-all Case Studies */}
          <Route path="/works/:projectId" element={<PageTransition><PageContainer maxWidth="wide"><ProjectPage /></PageContainer></PageTransition>} />
          <Route path="/project/:projectId" element={<Navigate to="/works/:projectId" replace />} />
          <Route path="/projects/:projectId" element={<Navigate to="/works/:projectId" replace />} />

          {/* ExamFlowOS Blog Case Studies */}
          <Route path="/works/examflow-os/blog/examflowos-journey" element={<PageTransition><PageContainer maxWidth="default"><ExamFlowOSJourney /></PageContainer></PageTransition>} />
          <Route path="/project/examflow-os/blog/examflowos-journey" element={<Navigate to="/works/examflow-os/blog/examflowos-journey" replace />} />
          
          <Route path="/works/examflow-os/blog/examflowos-all-in-one-exam-prep-app-ap-tg-ecet-icet-polycet" element={<PageTransition><PageContainer maxWidth="default"><ExamFlowOSGuide /></PageContainer></PageTransition>} />
          <Route path="/project/examflow-os/blog/examflowos-all-in-one-exam-prep-app-ap-tg-ecet-icet-polycet" element={<Navigate to="/works/examflow-os/blog/examflowos-all-in-one-exam-prep-app-ap-tg-ecet-icet-polycet" replace />} />
          
          {/* Legacy redirects */}
          <Route path="/admin" element={<Navigate to="/" replace />} />
          <Route path="/projects/web-portfolio" element={<Navigate to="/web" replace />} />
          <Route path="/projects/scenesync-edits" element={<Navigate to="/video" replace />} />
          <Route path="/projects/visual-design" element={<Navigate to="/works/perfect-pack" replace />} />
          <Route path="/projects/growth-strategy" element={<Navigate to="/works/business-systems-automation" replace />} />
          <Route path="*" element={<PageTransition><PageContainer maxWidth="narrow"><NotFound /></PageContainer></PageTransition>} />
        </Routes>
      </AnimatePresence>
      </Suspense>
    </>
  );
}

const App = () => (
  <HelmetProvider>
    <Helmet defaultTitle="Geddada Devicharan — Digital Product Builder, Video Editor & Creator" />
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <BackgroundLoop />
            <Navigation />
            <main className="relative z-10">
              <ErrorBoundary>
                <AnimatedRoutes />
              </ErrorBoundary>
            </main>
            <Chatbot />
          </BrowserRouter>
          <Analytics />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
