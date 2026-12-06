import { useState, useEffect, useRef, type MouseEvent } from 'react';
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist';
import { LayoutGroup, motion, useReducedMotion } from 'motion/react';
import {
  credentialsList,
  nptelCloudCredential,
  solarWindWorkshopCredential,
  Credential,
} from '@/data/credentialsData';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { VerifiedCheckIcon } from '@/components/icons/PortfolioIcons';
import { springPresets } from '@/lib/motion';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  FileText,
  ExternalLink,
  X,
  Award,
  CheckCircle2,
  Maximize2,
  ShieldCheck,
  Percent,
  Calendar,
  KeyRound,
  Eye,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Download,
  AlertCircle,
  Scan,
} from 'lucide-react';

type LightboxTab = 'certificate' | 'evidence' | 'pdf';

export function CredentialsSection() {
  const [selectedCredential, setSelectedCredential] = useState<Credential | null>(null);
  const [activeTab, setActiveTab] = useState<LightboxTab>('certificate');
  const [zoomScale, setZoomScale] = useState<number>(1);
  const prefersReducedMotion = useReducedMotion();

  // Lazy PDF.js state (loaded strictly when activeTab === 'pdf')
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState<number>(0);
  const [pageNumber, setPageNumber] = useState<number>(1);
  const [pdfLoading, setPdfLoading] = useState<boolean>(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [viewportWidth, setViewportWidth] = useState<number>(720);

  const pdfViewportRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const handleOpenLightbox = (
    cred: Credential,
    tab: LightboxTab,
    event?: MouseEvent<HTMLButtonElement>,
  ) => {
    if (event?.currentTarget) {
      lastTriggerRef.current = event.currentTarget;
    }
    setSelectedCredential(cred);
    setActiveTab(tab);
    setZoomScale(1);
    setPageNumber(1);
    setPdfError(null);
  };

  const handleCloseLightbox = () => {
    setSelectedCredential(null);
    setZoomScale(1);
    setPageNumber(1);
    setPdfError(null);
  };

  const handleFitToWidth = () => {
    setZoomScale(1);
    if (pdfViewportRef.current) {
      pdfViewportRef.current.scrollTo({ top: 0, left: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  // Track PDF viewport container width for deterministic Fit-to-Width scaling
  useEffect(() => {
    if (!selectedCredential || activeTab !== 'pdf') return;
    const container = pdfViewportRef.current;
    if (!container) return;

    const updateWidth = () => {
      const style = window.getComputedStyle(container);
      const padX = parseFloat(style.paddingLeft || '0') + parseFloat(style.paddingRight || '0');
      const available = Math.max(240, container.clientWidth - padX);
      setViewportWidth(available);
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(container);
    return () => observer.disconnect();
  }, [selectedCredential, activeTab]);

  // Keyboard shortcuts while Original PDF tab is active (+/= zoom in, - zoom out, 0 reset, ArrowLeft/Right pages)
  useEffect(() => {
    if (!selectedCredential || activeTab !== 'pdf') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }

      if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        setZoomScale((prev) => Math.min(2.5, Number((prev + 0.25).toFixed(2))));
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        setZoomScale((prev) => Math.max(0.75, Number((prev - 0.25).toFixed(2))));
      } else if (e.key === '0') {
        e.preventDefault();
        setZoomScale(1);
      } else if (e.key === 'ArrowLeft' && numPages > 1) {
        e.preventDefault();
        setPageNumber((p) => Math.max(1, p - 1));
      } else if (e.key === 'ArrowRight' && numPages > 1) {
        e.preventDefault();
        setPageNumber((p) => Math.min(numPages, p + 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCredential, activeTab, numPages]);

  // Lazy-load pdfjs-dist and PDF document ONLY when Original PDF tab is active
  useEffect(() => {
    if (!selectedCredential || activeTab !== 'pdf') {
      return;
    }

    let cancelled = false;
    let loadedDoc: PDFDocumentProxy | null = null;
    let loadingTask: { destroy: () => Promise<void>; promise: Promise<PDFDocumentProxy> } | null = null;

    const loadPdf = async () => {
      setPdfLoading(true);
      setPdfError(null);
      setPdfDoc(null);
      setNumPages(0);

      try {
        const pdfjs = await import('pdfjs-dist');
        pdfjs.GlobalWorkerOptions.workerSrc = new URL(
          'pdfjs-dist/build/pdf.worker.min.mjs',
          import.meta.url,
        ).toString();

        loadingTask = pdfjs.getDocument({
          url: selectedCredential.pdfUrl,
        });

        loadedDoc = await loadingTask.promise;
        if (cancelled) {
          await loadedDoc.loadingTask.destroy();
          return;
        }

        setPdfDoc(loadedDoc);
        setNumPages(loadedDoc.numPages);
        setPageNumber(1);
      } catch (err) {
        if (!cancelled) {
          console.error('Failed to load certificate PDF:', err);
          setPdfError('Unable to render the PDF preview in-browser. You can still open or download the original PDF below.');
        }
      } finally {
        if (!cancelled) {
          setPdfLoading(false);
        }
      }
    };

    loadPdf();

    return () => {
      cancelled = true;
      if (loadedDoc) {
        loadedDoc.loadingTask.destroy().catch(() => {});
      } else if (loadingTask) {
        loadingTask.destroy().catch(() => {});
      }
    };
  }, [selectedCredential, activeTab]);

  // Render active PDF page onto canvas with DPR clamped to 2 and task cancellation
  useEffect(() => {
    if (!pdfDoc || activeTab !== 'pdf') return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    let renderTask: RenderTask | null = null;

    const renderPage = async () => {
      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const maxFitWidth = Math.min(viewportWidth, 860);
        const fitScale = Math.max(0.4, maxFitWidth / baseViewport.width);
        const cssScale = fitScale * zoomScale;
        const viewport = page.getViewport({ scale: cssScale });
        const outputScale = Math.min(window.devicePixelRatio || 1, 2);

        const context = canvas.getContext('2d');
        if (!context) return;

        canvas.width = Math.floor(viewport.width * outputScale);
        canvas.height = Math.floor(viewport.height * outputScale);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        const transform =
          outputScale !== 1
            ? ([outputScale, 0, 0, outputScale, 0, 0] as [number, number, number, number, number, number])
            : undefined;

        renderTask = page.render({
          canvasContext: context,
          canvas,
          transform,
          viewport,
        });

        await renderTask.promise;
      } catch (err: unknown) {
        const name = (err as { name?: string })?.name;
        if (!cancelled && name !== 'RenderingCancelledException') {
          console.error('PDF page render error:', err);
          setPdfError('Failed to render PDF page. Please use the Open PDF or Download options.');
        }
      }
    };

    renderPage();

    return () => {
      cancelled = true;
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [pdfDoc, activeTab, pageNumber, zoomScale, viewportWidth]);

  const viewerTabs: { id: LightboxTab; label: string }[] = [
    { id: 'certificate', label: 'Signed Certificate' },
    { id: 'evidence', label: 'Assessment Score (94%)' },
    { id: 'pdf', label: 'Original PDF' },
  ];

  return (
    <section
      id="credentials"
      className="py-11 sm:py-16 md:py-22 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 max-w-[1240px] 2xl:max-w-[1380px] mx-auto border-t border-border/40"
    >
      <div className="space-y-8 sm:space-y-12">
        {/* Section Header */}
        <ScrollReveal distance={16}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 pb-5 sm:pb-6 border-b border-border/40">
            <div className="space-y-2.5 sm:space-y-3 max-w-3xl">
              <div className="text-xs font-mono uppercase tracking-widest text-primary font-medium flex items-center gap-2">
                <ShieldCheck size={14} className="text-primary" />
                <span>VERIFIED CREDENTIALS</span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-foreground">
                Credentials &amp; Certifications.
              </h2>
              <p className="text-sm sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
                Official industry certifications, technical qualifications, and verified assessment credentials.
              </p>
            </div>

            <div className="text-xs font-mono text-muted-foreground/70 hidden sm:block text-right">
              <div>Structured Credential Ledger</div>
              <div className="text-primary font-semibold">3 Verified Records</div>
            </div>
          </div>
        </ScrollReveal>

        {/* Credentials Cards Ledger */}
        <div className="grid grid-cols-1 gap-6 sm:gap-8">
          {credentialsList.map((cred, idx) => (
            <ScrollReveal key={cred.id} staggerIndex={idx} distance={18}>
              <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/40 backdrop-blur-xs p-5 sm:p-8 lg:p-10 transition-all duration-300 hover:border-primary/50 hover:shadow-[0_8px_30px_-6px_rgba(181,154,212,0.14)] group">
                {/* Subtle Glow Accent */}
                <div className="absolute top-0 right-0 -mt-12 -mr-12 w-48 h-48 bg-primary/5 rounded-full blur-3xl pointer-events-none group-hover:bg-primary/10 transition-colors" />

                <div className="flex flex-col lg:flex-row items-stretch justify-between gap-6 sm:gap-8">
                  {/* Left Column: Brand, Title, Metadata Specs & Assessment Coverage */}
                  <div className="space-y-5 sm:space-y-6 flex-1 min-w-0">
                    {/* Issuer & Status Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        {/* Official Blackmagic Design Logo */}
                        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl border border-border/60 bg-white dark:bg-zinc-900 p-1.5 flex items-center justify-center shrink-0 shadow-xs overflow-hidden">
                          <img
                            src={cred.issuerLogo}
                            alt={`${cred.issuer} official logo`}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div>
                          <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground/80 block">
                            Issuer
                          </span>
                          <span className="text-sm font-semibold text-foreground font-display tracking-tight">
                            {cred.issuer}
                          </span>
                        </div>
                      </div>

                      {/* Credential Status Badge */}
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                        <VerifiedCheckIcon className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>{cred.credentialName}</span>
                      </div>
                    </div>

                    {/* Official Certificate Title */}
                    <div className="space-y-2">
                      <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-normal text-foreground leading-snug tracking-tight">
                        {cred.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-2xl">
                        {cred.verificationNotes}
                      </p>
                    </div>

                    {/* Metadata Specs: Issue Date, Credential ID, 94% Score Detail */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-3 border-t border-border/40 text-xs font-mono">
                      <div className="space-y-1">
                        <span className="text-muted-foreground/70 flex items-center gap-1">
                          <Calendar size={12} className="text-primary" />
                          <span>Issue Date</span>
                        </span>
                        <span className="text-foreground font-medium block">{cred.issueDate}</span>
                      </div>

                      <div className="space-y-1">
                        <span className="text-muted-foreground/70 flex items-center gap-1">
                          <KeyRound size={12} className="text-primary" />
                          <span>Credential ID</span>
                        </span>
                        <span className="text-foreground font-medium selection:bg-primary/20 break-all sm:break-normal block">
                          {cred.credentialId}
                        </span>
                      </div>

                      <div className="space-y-1 col-span-2 sm:col-span-1">
                        <span className="text-muted-foreground/70 flex items-center gap-1">
                          <Percent size={12} className="text-emerald-500" />
                          <span>Assessment Score</span>
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400 text-sm">
                            <span>{cred.assessmentResult.score}</span>
                            <span className="text-[10px] text-emerald-600/80 dark:text-emerald-500/80 font-normal">
                              (Exam Pass)
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={(e) => handleOpenLightbox(cred, 'evidence', e)}
                            className="text-[11px] text-muted-foreground hover:text-primary underline font-mono inline-flex items-center gap-1 min-h-[36px] px-2 cursor-pointer"
                            title="Inspect 94% assessment score sheet"
                          >
                            <span>Evidence</span>
                            <Eye size={11} />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Assessment Coverage Section */}
                    <div className="space-y-2 pt-2 border-t border-border/30">
                      <span className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground font-semibold block">
                        Assessment Coverage
                      </span>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {cred.assessmentCoverage.map((item) => (
                          <span
                            key={item}
                            className="px-2.5 py-1 rounded-md text-xs font-mono text-muted-foreground bg-muted/30 border border-border/40 hover:border-border/80 transition-colors"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: High-Res Official Signed Certificate Preview Frame & Actions */}
                  <div className="flex flex-col gap-3 shrink-0 lg:w-80 xl:w-96 border-t lg:border-t-0 lg:border-l border-border/40 pt-5 lg:pt-0 lg:pl-8">
                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={(e) => handleOpenLightbox(cred, 'certificate', e)}
                        className="group/cert relative w-full rounded-xl border border-border/60 overflow-hidden bg-zinc-950/90 dark:bg-zinc-950 p-2 text-left hover:border-primary/60 transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary depth-interactive shadow-md cursor-pointer"
                        title="Click or tap to expand signed certificate preview"
                      >
                        <div className="relative aspect-[1.38/1] w-full rounded-lg overflow-hidden bg-white/95 dark:bg-zinc-900/90 flex items-center justify-center p-1">
                          <img
                            src={cred.certificatePreviewImage}
                            alt={`${cred.title} — Official Signed Certificate`}
                            className="w-full h-full object-contain transition-transform duration-300 group-hover/cert:scale-[1.02]"
                          />
                          {/* Visible touch cue on mobile; hover scrim on fine-pointer desktop */}
                          <div className="sm:hidden absolute bottom-2 right-2 px-2.5 py-1 rounded-md bg-zinc-950/85 border border-white/15 text-[11px] font-mono text-white flex items-center gap-1.5 shadow-sm">
                            <ZoomIn size={12} className="text-primary" />
                            <span>Tap to expand</span>
                          </div>
                          <div className="hidden sm:flex absolute inset-0 bg-zinc-950/60 backdrop-blur-[1px] opacity-0 group-hover/cert:opacity-100 transition-opacity items-center justify-center gap-2 text-xs font-mono font-medium text-white">
                            <ZoomIn size={15} className="text-primary" />
                            <span>Expand Certificate View</span>
                          </div>
                        </div>

                        <div className="pt-2 px-1 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Award size={12} className="text-primary" />
                            <span>Signed Certificate Letter</span>
                          </span>
                          <span className="text-primary group-hover/cert:underline flex items-center gap-0.5 font-medium">
                            <span>Inspect</span>
                            <Maximize2 size={10} />
                          </span>
                        </div>
                      </button>
                    </div>

                    {cred.pdfUrl && (
                      <>
                        <button
                          type="button"
                          onClick={(e) => handleOpenLightbox(cred, 'pdf', e)}
                          className="w-full min-h-[44px] py-2.5 px-4 rounded-xl text-xs font-semibold bg-foreground text-background hover:bg-foreground/90 transition-all flex items-center justify-center gap-2 shadow-xs depth-interactive cursor-pointer"
                        >
                          <FileText size={15} />
                          <span>Inspect Original PDF</span>
                        </button>

                        <a
                          href={cred.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full min-h-[44px] py-2.5 px-4 rounded-xl text-xs font-mono border border-border/70 hover:border-primary/60 text-foreground hover:text-primary transition-all flex items-center justify-center gap-2 group/btn"
                        >
                          <span>Open Raw PDF in New Tab</span>
                          <ExternalLink
                            size={13}
                            className="opacity-70 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform"
                          />
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Academic & Industrial Credentials Sub-Ledger (Privacy-First NPTEL + Workshop) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
          {/* NPTEL Cloud Computing — IDs & Score Breakdown Only (No Photo/Image or External Watch Link) */}
          <ScrollReveal staggerIndex={1} distance={16}>
            <article className="h-full rounded-2xl border border-border/70 bg-card/40 backdrop-blur-xs p-5 sm:p-7 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground/80 block">
                      Course Certification · MoE Govt. of India
                    </span>
                    <span className="text-sm font-semibold text-foreground font-display">
                      {nptelCloudCredential.issuer}
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                    <VerifiedCheckIcon className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>
                      {nptelCloudCredential.standing} · {nptelCloudCredential.consolidatedScore}
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display text-2xl sm:text-3xl font-normal text-foreground tracking-tight">
                    {nptelCloudCredential.title}
                  </h3>
                  <p className="text-xs font-mono text-primary">
                    {nptelCloudCredential.courseWindow}
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {nptelCloudCredential.notes}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-border/40 text-xs font-mono">
                  <div className="space-y-1 min-w-0">
                    <span className="text-muted-foreground/70 block">Roll Number</span>
                    <span className="text-foreground font-medium break-all block">
                      {nptelCloudCredential.rollNumber}
                    </span>
                  </div>
                  <div className="space-y-1 min-w-0">
                    <span className="text-muted-foreground/70 block">Certificate ID</span>
                    <span className="text-foreground font-medium break-all block">
                      {nptelCloudCredential.certificateId}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-border/30 text-xs font-mono">
                  <div className="p-2.5 rounded-lg bg-muted/30 border border-border/40 min-w-0">
                    <span className="text-[10px] text-muted-foreground block truncate">Consolidated</span>
                    <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                      {nptelCloudCredential.consolidatedScore} ({nptelCloudCredential.standing})
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-muted/30 border border-border/40 min-w-0">
                    <span className="text-[10px] text-muted-foreground block truncate">Online Assignments</span>
                    <span className="text-foreground font-semibold block truncate">
                      {nptelCloudCredential.scoreBreakdown.onlineAssignments}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-muted/30 border border-border/40 min-w-0">
                    <span className="text-[10px] text-muted-foreground block truncate">Proctored Exam</span>
                    <span className="text-foreground font-semibold block truncate">
                      {nptelCloudCredential.scoreBreakdown.proctoredExam}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-border/30 text-[11px] font-mono text-muted-foreground/80">
                Verified ID &amp; score ledger · No personal photo or external link published
              </div>
            </article>
          </ScrollReveal>

          {/* Workshop Certificate — Renewable Energy Solar and Wind */}
          <ScrollReveal staggerIndex={2} distance={16}>
            <article className="h-full rounded-2xl border border-border/70 bg-card/40 backdrop-blur-xs p-5 sm:p-7 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground/80 block">
                      Technical Workshop · EEE
                    </span>
                    <span className="text-sm font-semibold text-foreground font-display">
                      {solarWindWorkshopCredential.organizedBy}
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border border-border/60 bg-muted/40 text-foreground">
                    <span>PIN: {solarWindWorkshopCredential.pinNumber}</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display text-2xl sm:text-3xl font-normal text-foreground tracking-tight">
                    {solarWindWorkshopCredential.title}
                  </h3>
                  <p className="text-xs font-mono text-primary">
                    Obtained from {solarWindWorkshopCredential.obtainedFrom}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-border/40 text-xs font-mono">
                  <div className="space-y-1 min-w-0">
                    <span className="text-muted-foreground/70 block">Participant</span>
                    <span className="text-foreground font-medium block">
                      {solarWindWorkshopCredential.participantName}
                    </span>
                  </div>
                  <div className="space-y-1 min-w-0">
                    <span className="text-muted-foreground/70 block">Department</span>
                    <span className="text-foreground font-medium block">
                      {solarWindWorkshopCredential.department}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border/30">
                  {solarWindWorkshopCredential.topics.map((topic) => (
                    <span
                      key={topic}
                      className="px-2.5 py-1 rounded-md text-xs font-mono text-muted-foreground bg-muted/30 border border-border/40"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-border/30 text-[11px] font-mono text-muted-foreground/80">
                Organized by ALATHALA Industries Pvt Limited, Visakhapatnam
              </div>
            </article>
          </ScrollReveal>
        </div>
      </div>

      {/* RADIX DIALOG CERTIFICATE, SCORE & LAZY PDF.JS VIEWER */}
      <Dialog
        open={Boolean(selectedCredential)}
        onOpenChange={(open) => {
          if (!open) handleCloseLightbox();
        }}
      >
        <DialogContent
          showCloseButton={false}
          onCloseAutoFocus={(e) => {
            if (lastTriggerRef.current) {
              e.preventDefault();
              lastTriggerRef.current.focus();
            }
          }}
          className="w-screen max-w-none sm:w-[92vw] sm:max-w-5xl h-[100dvh] max-h-[100dvh] sm:h-[92dvh] sm:max-h-[92dvh] p-0 gap-0 bg-card border-0 sm:border sm:border-border/80 rounded-none sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        >
          {selectedCredential && (
            <>
              {/* Dialog Header */}
              <div className="px-3.5 py-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:p-5 border-b border-border/40 flex items-center justify-between gap-3 bg-muted/20 shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg border border-border/60 bg-white dark:bg-zinc-900 p-1 flex items-center justify-center shrink-0">
                    <img
                      src={selectedCredential.issuerLogo}
                      alt={selectedCredential.issuer}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <DialogTitle className="font-display text-base sm:text-lg font-medium text-foreground truncate">
                      {selectedCredential.title}
                    </DialogTitle>
                    <DialogDescription className="text-xs font-mono text-muted-foreground truncate">
                      {selectedCredential.issuer} · Credential ID: {selectedCredential.credentialId}
                    </DialogDescription>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCloseLightbox}
                  className="min-h-[44px] min-w-[44px] rounded-xl hover:bg-muted text-muted-foreground hover:text-foreground transition-colors flex items-center justify-center shrink-0 cursor-pointer"
                  aria-label="Close credential viewer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Tab Bar + PDF / Zoom Controls */}
              <div className="px-3.5 sm:px-6 py-2.5 border-b border-border/40 flex flex-wrap items-center justify-between gap-2.5 bg-background/60 shrink-0">
                {/* 3 Document Tabs with shared-element layoutId */}
                <LayoutGroup id="credential-viewer-tabs">
                  <div
                    role="tablist"
                    aria-label="Credential inspection views"
                    className="flex items-center gap-1.5 text-xs font-mono overflow-x-auto max-w-full pb-0.5 sm:pb-0"
                  >
                    {viewerTabs.map((tab) => {
                      const isActive = activeTab === tab.id;
                      const isEvidence = tab.id === 'evidence';
                      return (
                        <button
                          key={tab.id}
                          role="tab"
                          aria-selected={isActive}
                          type="button"
                          onClick={() => {
                            setActiveTab(tab.id);
                            setZoomScale(1);
                          }}
                          className={`relative px-3 py-2 min-h-[44px] sm:min-h-[40px] rounded-lg font-medium transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer ${
                            isActive
                              ? isEvidence
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-primary'
                              : 'text-muted-foreground hover:text-foreground hover:bg-muted/40'
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="credential-tab-pill"
                              transition={prefersReducedMotion ? { duration: 0.01 } : springPresets.snappy}
                              className={`absolute inset-0 rounded-lg border ${
                                isEvidence
                                  ? 'bg-emerald-500/10 border-emerald-500/30'
                                  : 'bg-primary/10 border-primary/30'
                              }`}
                              aria-hidden="true"
                            />
                          )}
                          <span className="relative z-10 inline-flex items-center gap-1.5">
                            {tab.id === 'certificate' && <Award size={14} />}
                            {tab.id === 'evidence' && <CheckCircle2 size={14} />}
                            {tab.id === 'pdf' && <FileText size={14} />}
                            <span>{tab.label}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </LayoutGroup>

                {/* Pagination (for PDF) + Zoom, Fit to Width & Open PDF */}
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                  {activeTab === 'pdf' && numPages > 0 && (
                    <div className="flex items-center gap-1 bg-muted/40 rounded-lg p-1 border border-border/40">
                      <button
                        type="button"
                        onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
                        disabled={pageNumber <= 1}
                        className="h-9 w-9 sm:h-7 sm:w-7 flex items-center justify-center rounded hover:bg-background disabled:opacity-40 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                        aria-label="Previous PDF page"
                        title="Previous page (Left Arrow)"
                      >
                        <ChevronLeft size={14} />
                      </button>
                      <span className="px-1.5 text-[11px] font-mono text-foreground whitespace-nowrap">
                        {pageNumber} / {numPages}
                      </span>
                      <button
                        type="button"
                        onClick={() => setPageNumber((p) => Math.min(numPages, p + 1))}
                        disabled={pageNumber >= numPages}
                        className="h-9 w-9 sm:h-7 sm:w-7 flex items-center justify-center rounded hover:bg-background disabled:opacity-40 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                        aria-label="Next PDF page"
                        title="Next page (Right Arrow)"
                      >
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  )}

                  <div className="flex items-center gap-1 bg-muted/40 rounded-lg p-1 border border-border/40">
                    <button
                      type="button"
                      onClick={() => setZoomScale((prev) => Math.max(0.75, Number((prev - 0.25).toFixed(2))))}
                      disabled={zoomScale <= 0.75}
                      className="h-9 w-9 sm:h-7 sm:w-7 flex items-center justify-center rounded hover:bg-background disabled:opacity-40 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                      title="Zoom Out (-)"
                      aria-label="Zoom out credential view"
                    >
                      <ZoomOut size={15} />
                    </button>
                    <span className="px-1.5 text-[11px] font-mono text-foreground min-w-[3rem] text-center">
                      {Math.round(zoomScale * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() => setZoomScale((prev) => Math.min(2.5, Number((prev + 0.25).toFixed(2))))}
                      disabled={zoomScale >= 2.5}
                      className="h-9 w-9 sm:h-7 sm:w-7 flex items-center justify-center rounded hover:bg-background disabled:opacity-40 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                      title="Zoom In (+)"
                      aria-label="Zoom in credential view"
                    >
                      <ZoomIn size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={handleFitToWidth}
                      className="h-9 sm:h-7 px-2 flex items-center justify-center gap-1 rounded hover:bg-background text-muted-foreground hover:text-foreground transition-colors cursor-pointer text-[11px]"
                      title="Fit to Width (0)"
                      aria-label="Fit document to width"
                    >
                      <Scan size={13} />
                      <span className="hidden sm:inline">Fit Width</span>
                    </button>
                    {zoomScale !== 1 && (
                      <button
                        type="button"
                        onClick={() => setZoomScale(1)}
                        className="h-9 w-9 sm:h-7 sm:w-7 flex items-center justify-center rounded hover:bg-background text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                        title="Reset Zoom (0)"
                        aria-label="Reset zoom to 100%"
                      >
                        <RotateCcw size={14} />
                      </button>
                    )}
                  </div>

                  <a
                    href={selectedCredential.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg border border-border/80 hover:border-primary/60 text-primary transition-colors hidden sm:inline-flex items-center gap-1"
                  >
                    <span>Open PDF</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              {/* Viewport Canvas Area */}
              <div
                ref={pdfViewportRef}
                className="p-3 sm:p-6 md:p-8 overflow-auto flex-1 flex items-start justify-center bg-zinc-950/95 relative"
              >
                {activeTab === 'pdf' ? (
                  <div className="w-full min-h-full flex flex-col items-center justify-center">
                    {pdfLoading && (
                      <div
                        role="status"
                        aria-live="polite"
                        className="w-full max-w-2xl aspect-[1/1.28] max-h-[66dvh] rounded-xl border border-border/40 bg-[#211F25] p-6 sm:p-10 flex flex-col justify-between gap-6 animate-pulse shadow-2xl"
                      >
                        <div className="flex items-center justify-between gap-4 border-b border-border/30 pb-5">
                          <div className="space-y-2.5 flex-1">
                            <div className="h-3 w-28 rounded bg-white/10" />
                            <div className="h-6 w-3/4 rounded bg-white/15" />
                          </div>
                          <div className="w-12 h-12 rounded-xl bg-white/10 shrink-0" />
                        </div>
                        <div className="space-y-3 flex-1 py-4">
                          <div className="h-3.5 w-full rounded bg-white/10" />
                          <div className="h-3.5 w-11/12 rounded bg-white/10" />
                          <div className="h-3.5 w-4/5 rounded bg-white/10" />
                          <div className="h-24 w-full rounded-lg bg-white/5 mt-6" />
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-border/30 text-[11px] font-mono text-zinc-400">
                          <span>Rendering Original Certificate PDF…</span>
                          <div className="h-3 w-20 rounded bg-white/10" />
                        </div>
                      </div>
                    )}

                    {!pdfLoading && pdfError && (
                      <div className="max-w-md w-full p-6 rounded-xl border border-zinc-800 bg-zinc-900/90 text-center space-y-4 my-8">
                        <AlertCircle size={26} className="text-amber-400 mx-auto" />
                        <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                          {pdfError}
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                          <a
                            href={selectedCredential.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2.5 min-h-[44px] rounded-xl bg-primary text-primary-foreground text-xs font-semibold inline-flex items-center gap-1.5"
                          >
                            <span>Open PDF</span>
                            <ExternalLink size={13} />
                          </a>
                          <a
                            href={selectedCredential.pdfUrl}
                            download
                            className="px-4 py-2.5 min-h-[44px] rounded-xl border border-zinc-700 text-zinc-100 text-xs font-mono inline-flex items-center gap-1.5 hover:border-zinc-500"
                          >
                            <Download size={13} />
                            <span>Download</span>
                          </a>
                        </div>
                      </div>
                    )}

                    {!pdfLoading && !pdfError && (
                      <div className="flex justify-center py-1">
                        <canvas
                          ref={canvasRef}
                          aria-label={`${selectedCredential.title} — Page ${pageNumber} of ${numPages}`}
                          className="block rounded-lg border border-border/60 shadow-2xl bg-white max-w-none"
                        />
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="min-h-full flex items-center justify-center">
                    <div
                      className="transition-transform duration-200 ease-out flex items-center justify-center origin-center"
                      style={{ transform: `scale(${zoomScale})` }}
                    >
                      {activeTab === 'certificate' ? (
                        <img
                          src={selectedCredential.certificatePreviewImage}
                          alt={`${selectedCredential.title} — Official Certificate`}
                          className="max-h-[70dvh] w-auto max-w-full object-contain rounded-lg border border-border/60 shadow-2xl bg-white"
                        />
                      ) : (
                        <img
                          src={selectedCredential.assessmentResult.evidenceImage}
                          alt="Blackmagic Design Assessment Evidence Sheet (94%)"
                          className="max-h-[70dvh] w-auto max-w-full object-contain rounded-lg border border-border/60 shadow-2xl bg-zinc-900"
                        />
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Dialog Footer with Safe-Area Padding */}
              <div className="p-3.5 sm:p-4 pb-[max(0.875rem,env(safe-area-inset-bottom))] border-t border-border/40 flex flex-wrap items-center justify-between gap-3 bg-card shrink-0 text-xs font-mono">
                <div className="flex items-center gap-2 text-muted-foreground min-w-0">
                  <Award size={14} className="text-primary shrink-0" />
                  <span className="truncate">
                    {activeTab === 'certificate'
                      ? 'Official Signed Certificate from Blackmagic Design Training'
                      : activeTab === 'evidence'
                      ? selectedCredential.assessmentResult.evidenceLabel
                      : `Original PDF Letter · Page ${pageNumber || 1} of ${numPages || 1} · Keys: +/-/0, ←/→`}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                  <a
                    href={selectedCredential.pdfUrl}
                    download
                    className="px-3.5 py-2 min-h-[44px] rounded-xl border border-border/80 hover:border-foreground text-foreground transition-colors inline-flex items-center gap-1.5"
                  >
                    <Download size={13} />
                    <span>Download</span>
                  </a>
                  <a
                    href={selectedCredential.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 min-h-[44px] rounded-xl border border-border/80 hover:border-foreground text-foreground transition-colors inline-flex items-center gap-1.5"
                  >
                    <ExternalLink size={13} />
                    <span>Open PDF</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCloseLightbox}
                    className="px-5 py-2 min-h-[44px] rounded-xl bg-foreground text-background hover:bg-foreground/90 transition-colors font-sans font-medium cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
