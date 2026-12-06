import { SEOHead } from '@/components/SEOHead';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Volume2, 
  ChevronRight,
  Monitor
} from 'lucide-react';
import { 
  ColorScienceIcon 
} from '@/components/icons/PortfolioIcons';
import { VideoEmbed } from '@/components/VideoEmbed';
import { WindowChrome } from '@/components/WindowChrome';
import { PageShell } from '@/components/PageShell';

export function VideoPage() {
  const primaryVideoId = "cmk8S96EDQ0";

  return (
    <PageShell>
      <SEOHead
        title="Video Editing & Post-Production — Geddada Devicharan"
        description="Commercial post-production operating in DaVinci Resolve Studio on macOS (DaVinci Resolve 20 Certified Colorist — 94% score): raw footage in to finished edit out."
        path="/video"
        ogImage="https://geddadadevicharan.vercel.app/og/og-video.png"
        breadcrumbs={[
          { name: 'Home', url: 'https://geddadadevicharan.vercel.app' },
          { name: 'Works', url: 'https://geddadadevicharan.vercel.app/works' },
          { name: 'Video & Post-Production', url: 'https://geddadadevicharan.vercel.app/video' }
        ]}
      />

      <main className="space-y-16">
        
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-muted-foreground pt-2">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <ChevronRight size={12} />
          <Link to="/works" className="hover:text-foreground transition-colors">Works</Link>
          <ChevronRight size={12} />
          <span className="text-foreground font-medium">Video & Post-Production</span>
        </nav>

        {/* =========================================================================
            1. INTRO
            ========================================================================= */}
        <header className="space-y-4 max-w-3xl">
          <div className="text-xs font-mono uppercase tracking-widest text-primary font-medium">
            DISCIPLINE 02 · VIDEO &amp; CREATIVE PRODUCTION · RESOLVE 20 CERTIFIED (94%)
          </div>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-foreground leading-[1.05]">
            Raw Footage In, Finished Edit Out
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Independent freelance post-production and motion design operating in <strong className="text-foreground font-medium">DaVinci Resolve Studio</strong> on macOS. Taking raw client footage from Visakhapatnam (Vizag), Vizianagaram, and remote teams worldwide through story assembly, node-based color transforms, motion graphics, and Fairlight broadcast audio mastering.
          </p>
        </header>

        {/* =========================================================================
            2. FEATURED REEL / MEDIA
            ========================================================================= */}
        <section className="space-y-6">
          <div className="depth-widget overflow-hidden">
            <WindowChrome 
              title="DaVinci Resolve Studio — Post-Production Reel"
              rightElement={
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-xs font-mono text-primary font-medium">macOS Pipeline</span>
                </div>
              }
            />

            {/* Cinematic Video Embed */}
            <div className="p-4 sm:p-8 bg-black/40">
              <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-border/40">
                <VideoEmbed 
                  youtubeId={primaryVideoId}
                  title="Geddada Devicharan — Video Editing & Post-Production Reel"
                  className="aspect-video w-full"
                />
              </div>
            </div>

            <div className="p-6 sm:p-8 border-t border-border/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-semibold text-foreground text-base">
                  Commercial & Short-Form Post-Production Showcase
                </h3>
                <p className="text-xs text-muted-foreground">
                  Highlighting pacing, dynamic sound layering, and color grading across selected deliverables.
                </p>
              </div>
              <Link
                to="/writing"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-xl depth-surface depth-interactive hover:border-foreground/40 text-foreground transition-colors shrink-0"
              >
                <span>Read Post-Mortem Log</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </section>

        {/* =========================================================================
            3. SELECTED WORK
            ========================================================================= */}
        <section className="space-y-8 pt-8 border-t border-border/50">
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              Production Scope
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-foreground">
              Selected Work Across Formats
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl depth-widget depth-interactive space-y-2 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="font-semibold text-foreground text-sm">Short-Form & Social Reels</div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Fast-paced, hook-driven edits optimized for Instagram Reels, YouTube Shorts, and high audience retention.
                </p>
              </div>
              <div className="text-[11px] font-mono text-primary pt-3 border-t border-border/40 font-medium">
                9:16 Vertical &amp; Retention Cuts
              </div>
            </div>

            <div className="p-6 rounded-2xl depth-widget depth-interactive space-y-2 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="font-semibold text-foreground text-sm">Commercial & Brand Promos</div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Polished corporate deliverables, studio showcases, and product launch videos with crisp typography and audio.
                </p>
              </div>
              <div className="text-[11px] font-mono text-primary pt-3 border-t border-border/40 font-medium">
                Ad Spots &amp; Product Launches
              </div>
            </div>

            <div className="p-6 rounded-2xl depth-widget depth-interactive space-y-2 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="font-semibold text-foreground text-sm">Song Shoots & Music Videos</div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Rhythmic cutting, mood-driven color palettes, speed ramping, and narrative storytelling for musical productions.
                </p>
              </div>
              <div className="text-[11px] font-mono text-primary pt-3 border-t border-border/40 font-medium">
                Beat-Synced Narrative Grading
              </div>
            </div>

            <div className="p-6 rounded-2xl depth-widget depth-interactive space-y-2 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="font-semibold text-foreground text-sm">Event & Studio Documentaries</div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Multi-camera synchronization, chronological pacing, and emotional story arcs for wedding and large studio events.
                </p>
              </div>
              <div className="text-[11px] font-mono text-primary pt-3 border-t border-border/40 font-medium">
                Multi-Cam &amp; Clean Dialogue
              </div>
            </div>
          </div>

          {/* Dedicated 7-Service Deliverables Matrix */}
          <div className="p-6 sm:p-8 rounded-2xl border border-border/50 bg-card/30 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/40 pb-4">
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  Commissionable Post-Production Services
                </h3>
                <p className="text-xs text-muted-foreground">
                  Dedicated editing disciplines for Visakhapatnam (Vizag), Vizianagaram &amp; remote creator teams worldwide.
                </p>
              </div>
              <Link
                to="/works/video-editing-post-production"
                className="text-xs font-mono text-primary hover:underline inline-flex items-center gap-1 shrink-0"
              >
                <span>Open Full Case Study</span>
                <ArrowRight size={12} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {[
                { title: 'Professional Video Editing', spec: 'Assembly, L-cuts/J-cuts, narrative pacing' },
                { title: 'Commercial & Promotional Videos', spec: 'Brand spots, product launches, ad variations' },
                { title: 'Motion Graphics & Animation', spec: 'Fusion callouts, titles, lower-thirds' },
                { title: 'Cinematic Colour Grading', spec: 'Log CST matching, skin tones, film emulation' },
                { title: 'Social Media Reels & Shorts', spec: '9:16 retention edits, kinetic captions' },
                { title: 'Corporate & Educational Videos', spec: 'Training modules, clean voice isolation' },
                { title: 'YouTube & Content Editing', spec: 'Long-form story arcs, B-roll, -14 LUFS audio' },
              ].map((service) => (
                <div key={service.title} className="p-3.5 rounded-xl bg-background/50 border border-border/40 space-y-1">
                  <div className="font-medium text-foreground">{service.title}</div>
                  <div className="text-[11px] font-mono text-muted-foreground">{service.spec}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================================
            4. COLOR / GRADING
            ========================================================================= */}
        <section className="space-y-6 pt-8 border-t border-border/50">
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-primary font-medium">
              Colorist Discipline
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-foreground">
              Node-Based Color Grading & Color Science
            </h2>
          </div>

          <div className="p-8 rounded-2xl depth-widget space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                <ColorScienceIcon size={20} strokeWidth={1.6} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Node-Based Color Grading & Color Space Transforms</h3>
                <div className="text-xs text-muted-foreground font-mono">Precision Color Correction & Creative Look Design</div>
              </div>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl">
              Operating within DaVinci Resolve Studio’s node tree pipeline. Handling color space transformations (CST) across mixed camera profiles (Sony S-Log3, Canon Log, Apple ProRes), precise skin-tone vector isolation, highlight roll-off protection, and print film emulation curves.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-border/40 font-mono text-xs text-foreground/80">
              <div>• Color Space Transforms</div>
              <div>• Skin tone qualification</div>
              <div>• Multi-cam match</div>
              <div>• Film grain / Halation</div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            5. POST-PRODUCTION & AUDIO
            ========================================================================= */}
        <section className="space-y-6 pt-8 border-t border-border/50">
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-emerald-500 font-medium">
              Acoustic Precision
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-foreground">
              Fairlight Audio Mastering & Sound Design
            </h2>
          </div>

          <div className="p-8 rounded-2xl depth-widget space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
                <Volume2 size={20} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Broadcast Audio Standards & Foley Layering</h3>
                <div className="text-xs text-muted-foreground font-mono">ITU-R BS.1770 Loudness Compliance</div>
              </div>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-3xl">
              Clean dialogue isolation, spectral de-noising, parametric equalization, and sidechain ducking. Mastered to strict target loudness (-14 LUFS integrated for digital social platforms with -1.0 dB True Peak ceiling) so soundscapes never distort or get compressed by platform normalization algorithms.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-border/40 font-mono text-xs text-foreground/80">
              <div>• -14 LUFS integrated</div>
              <div>• Dialogue de-noising</div>
              <div>• Multitrack Foley</div>
              <div>• Dynamics EQ & Limiter</div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            6. MOTION & PERFECT PACK
            ========================================================================= */}
        <section className="space-y-6 pt-8 border-t border-border/50">
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-primary font-medium">
              Motion Graphics
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-foreground">
              Fusion VFX & Kinetic Typography
            </h2>
          </div>

          <div className="p-8 sm:p-10 rounded-2xl depth-widget flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-mono text-primary font-medium">
                <span>$10 USD</span>
                <span aria-hidden="true">·</span>
                <span>In Timeline Development</span>
                <span aria-hidden="true">·</span>
                <span>DRFX Package</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-normal text-foreground">
                Perfect Pack for DaVinci Resolve Studio
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Crafted directly from active Resolve post-production workflows: a drag-and-drop toolkit containing custom motion graphics, kinetic text treatments, film textures, and sound design elements.
              </p>
            </div>

            <Link 
              to="/works/perfect-pack"
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-xl text-xs font-medium bg-primary text-primary-foreground hover:bg-primary/95 depth-interactive shrink-0 shadow-sm"
            >
              <span>Explore Perfect Pack ($10)</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </section>

        {/* =========================================================================
            7. PROCESS (CONCISE & SCANNABLE)
            ========================================================================= */}
        <section className="space-y-8 pt-8 border-t border-border/50">
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-primary font-medium">
              Pipeline Execution
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-foreground">
              Post-Production Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            
            <div className="p-5 rounded-2xl depth-widget depth-interactive space-y-2">
              <div className="text-xs font-mono text-primary font-semibold">01 — EDIT</div>
              <div className="font-semibold text-foreground text-sm">Story & Pacing</div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Story, pacing, narrative rhythm, and timeline assembly structure.
              </p>
            </div>

            <div className="p-5 rounded-2xl depth-widget depth-interactive space-y-2">
              <div className="text-xs font-mono text-primary font-semibold">02 — COLOR</div>
              <div className="font-semibold text-foreground text-sm">Grading & Look</div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Color correction and grading in DaVinci Resolve Studio.
              </p>
            </div>

            <div className="p-5 rounded-2xl depth-widget depth-interactive space-y-2">
              <div className="text-xs font-mono text-primary font-semibold">03 — MOTION</div>
              <div className="font-semibold text-foreground text-sm">Titles & VFX</div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Titles, kinetic graphics, lower-thirds, and Fusion compositing.
              </p>
            </div>

            <div className="p-5 rounded-2xl depth-widget depth-interactive space-y-2">
              <div className="text-xs font-mono text-primary font-semibold">04 — SOUND</div>
              <div className="font-semibold text-foreground text-sm">Fairlight Mix</div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Sound design, Foley synchronization, and broadcast loudness compliance.
              </p>
            </div>

            <div className="p-5 rounded-2xl depth-widget depth-interactive space-y-2">
              <div className="text-xs font-mono text-primary font-semibold">05 — DELIVERY</div>
              <div className="font-semibold text-foreground text-sm">Final Finishing</div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Platform-specific master exports, bitrate optimization, and finishing.
              </p>
            </div>

          </div>
        </section>

        {/* =========================================================================
            8. TOOLS & ENVIRONMENT
            ========================================================================= */}
        <section className="space-y-6 pt-8 border-t border-border/50">
          <div className="space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              Hardware & Environment
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-normal text-foreground">
              Primary Studio Software & Tools
            </h2>
          </div>

          <div className="p-6 rounded-2xl depth-widget flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-foreground font-semibold text-base">
                <Monitor size={18} className="text-primary" />
                <span>DaVinci Resolve Studio on macOS Workstation</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Official Studio License with hardware-accelerated ProRes processing, Fusion node engine, and Fairlight sound deck.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="px-3 py-1.5 rounded-xl depth-surface font-mono text-xs text-foreground">
                macOS
              </span>
              <span className="px-3 py-1.5 rounded-xl depth-surface font-mono text-xs text-primary font-medium">
                DaVinci Resolve Studio
              </span>
            </div>
          </div>
        </section>

        {/* Navigation Footer */}
        <section className="pt-12 border-t border-border/40 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="text-base font-semibold text-foreground">
              Explore More Spaces
            </h3>
            <p className="text-xs text-muted-foreground">
              Continue to software products or managed web ecosystems.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link 
              to="/software" 
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium rounded-xl depth-surface depth-interactive text-foreground transition-colors"
            >
              <span>Software & Products</span>
              <ArrowRight size={13} />
            </Link>
            <Link 
              to="/web" 
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium rounded-xl bg-primary text-primary-foreground hover:bg-primary/95 depth-interactive transition-colors shadow-sm"
            >
              <span>Websites & Digital Presence</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </section>

      </main>
    </PageShell>
  );
}

export default VideoPage;
