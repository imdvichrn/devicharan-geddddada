import { useState } from 'react';
import { SEOHead } from '@/components/SEOHead';
import { Link } from 'react-router-dom';
import { 
  Mail, 
  ArrowUpRight, 
  MapPin, 
  Clock 
} from 'lucide-react';
import {
  OfficialGithubIcon,
  OfficialInstagramIcon,
  OfficialLinkedinIcon,
  OfficialWhatsappIcon
} from '@/components/icons/PortfolioIcons';
import { WindowChrome } from '@/components/WindowChrome';
import { ContactForm } from '@/components/ContactForm';
import { PageShell } from '@/components/PageShell';
import { MorphIcon } from '@/components/motion/MorphIcon';

export function ContactPage() {
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);

  const handleCopy = (key: 'email' | 'phone', value: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 2200);
  };

  return (
    <PageShell maxWidth="wide">
      <SEOHead
        title="Contact & Direct Communication — Geddada Devicharan"
        description="Get in touch with Geddada Devicharan in Visakhapatnam (Vizag) / Vizianagaram or remotely worldwide for video editing, software products, or web systems."
        path="/contact"
        ogImage="https://geddadadevicharan.vercel.app/og/og-contact.png"
        breadcrumbs={[
          { name: 'Home', url: 'https://geddadadevicharan.vercel.app' },
          { name: 'Contact', url: 'https://geddadadevicharan.vercel.app/contact' }
        ]}
      />

      <main className="space-y-8 sm:space-y-10 md:space-y-12">
        
        {/* Header Window */}
        <div className="depth-widget overflow-hidden">
          <WindowChrome
            title="Communication · Direct Channels"
            rightElement={
              <span className="text-[11px] sm:text-xs font-mono text-primary uppercase tracking-wider font-medium">
                Available for New Systems
              </span>
            }
          />
          <div className="p-6 sm:p-8 md:p-10 lg:p-12 space-y-4">
          <div className="space-y-3">
            <div className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
              Communication · Direct Channels
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-normal tracking-tight text-foreground">
              Have something worth building?
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-3xl leading-relaxed">
              Whether you are looking to build a digital product, automate manual business workflows, manage web infrastructure, or commission video post-production, feel free to reach out directly.
            </p>
          </div>
          </div>
        </div>

        {/* 2-Column Grid: Direct Channels on Left, Clean Contact Form on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 xl:gap-12 items-start">
          
          {/* Left Column: Direct channels (5 cols on lg) */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-7">
            
            {/* Primary Direct Methods */}
            <div className="depth-widget p-6 sm:p-7 md:p-8 space-y-5">
              <div className="space-y-1">
                <h2 className="text-xs sm:text-sm font-mono uppercase tracking-wider text-primary font-semibold">
                  Direct Channels
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Fastest response via WhatsApp or direct email.
                </p>
              </div>

              <div className="space-y-3 sm:space-y-3.5">
                <div className="p-3.5 sm:p-4 rounded-xl depth-surface depth-interactive hover:border-primary/50 flex items-center justify-between gap-2 group transition-all">
                  <a 
                    href="https://wa.me/916303468707" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 min-w-0 flex-1"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                      <OfficialWhatsappIcon size={18} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm sm:text-base font-semibold text-foreground">WhatsApp Direct</div>
                      <div className="text-xs sm:text-sm text-muted-foreground font-mono truncate">+91 6303468707</div>
                    </div>
                  </a>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopy('phone', '+91 6303468707')}
                      aria-label={copiedKey === 'phone' ? 'Phone number copied' : 'Copy WhatsApp phone number'}
                      title={copiedKey === 'phone' ? 'Copied' : 'Copy number'}
                      className={`min-h-[40px] min-w-[40px] rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                        copiedKey === 'phone'
                          ? 'text-emerald-500 bg-emerald-500/10'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted/60'
                      }`}
                    >
                      <MorphIcon variant="copy-check" active={copiedKey === 'phone'} size={15} />
                    </button>
                    <a
                      href="https://wa.me/916303468707"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open WhatsApp chat"
                      className="min-h-[40px] min-w-[40px] rounded-lg flex items-center justify-center text-muted-foreground hover:text-emerald-500"
                    >
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>

                <div className="p-3.5 sm:p-4 rounded-xl depth-surface depth-interactive hover:border-primary/50 flex items-center justify-between gap-2 group transition-all">
                  <a 
                    href="mailto:devicharangeddada@gmail.com" 
                    className="flex items-center gap-3.5 min-w-0 flex-1"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <Mail size={18} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm sm:text-base font-semibold text-foreground">Email</div>
                      <div className="text-xs sm:text-sm text-muted-foreground font-mono truncate">devicharangeddada@gmail.com</div>
                    </div>
                  </a>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopy('email', 'devicharangeddada@gmail.com')}
                      aria-label={copiedKey === 'email' ? 'Email copied' : 'Copy email address'}
                      title={copiedKey === 'email' ? 'Copied' : 'Copy email'}
                      className={`min-h-[40px] min-w-[40px] rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                        copiedKey === 'email'
                          ? 'text-emerald-500 bg-emerald-500/10'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted/60'
                      }`}
                    >
                      <MorphIcon variant="copy-check" active={copiedKey === 'email'} size={15} />
                    </button>
                    <a
                      href="mailto:devicharangeddada@gmail.com"
                      aria-label="Send email"
                      className="min-h-[40px] min-w-[40px] rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary"
                    >
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Online Profiles & Code */}
            <div className="depth-widget p-6 sm:p-7 md:p-8 space-y-4">
              <h2 className="text-xs sm:text-sm font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                Online Profiles & Code
              </h2>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3 text-xs sm:text-sm">
                <a 
                  href="https://github.com/imdvichrn/imdvichrn" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl depth-surface depth-interactive hover:border-primary/40 flex items-center justify-between text-muted-foreground hover:text-foreground transition-colors"
                >
                  <span className="flex items-center gap-2 font-medium">
                    <OfficialGithubIcon size={15} />
                    GitHub
                  </span>
                  <ArrowUpRight size={14} />
                </a>

                <a 
                  href="https://www.linkedin.com/in/geddadadevicharan" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl depth-surface depth-interactive hover:border-primary/40 flex items-center justify-between text-muted-foreground hover:text-foreground transition-colors"
                >
                  <span className="flex items-center gap-2 font-medium">
                    <OfficialLinkedinIcon size={15} />
                    LinkedIn
                  </span>
                  <ArrowUpRight size={14} />
                </a>

                <a 
                  href="https://www.instagram.com/imdvichrn" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl depth-surface depth-interactive hover:border-primary/40 flex items-center justify-between text-muted-foreground hover:text-foreground transition-colors"
                >
                  <span className="flex items-center gap-2 font-medium">
                    <OfficialInstagramIcon size={15} />
                    Instagram
                  </span>
                  <ArrowUpRight size={14} />
                </a>

                <a 
                  href="https://www.facebook.com/imdvichrn" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl depth-surface depth-interactive hover:border-primary/40 flex items-center justify-between text-muted-foreground hover:text-foreground transition-colors"
                >
                  <span className="flex items-center gap-2 font-medium">
                    Facebook
                  </span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {/* Location & Response Time */}
            <div className="p-5 sm:p-6 rounded-2xl border border-border/50 bg-muted/30 space-y-2.5 text-xs sm:text-sm text-muted-foreground">
              <div className="flex items-center gap-2.5">
                <MapPin size={15} className="text-primary shrink-0" />
                <span>Visakhapatnam (Vizag) · Vizianagaram, AP — plus Remote Worldwide (IST / UTC+5:30)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock size={15} className="text-primary shrink-0" />
                <span>Response time: usually within 24 hours on business days</span>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form (7 cols on lg) */}
          <div className="lg:col-span-7">
            <ContactForm 
              title="Send a Direct Message" 
              subtitle="Fill out the form below for new product collaborations, video finishing, or consulting."
            />
          </div>

        </div>

        {/* Portfolio Destination Links */}
        <section className="pt-10 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-muted-foreground">
          <div className="flex items-center gap-4">
            <Link to="/works" className="hover:text-foreground">← Explore Works</Link>
            <Link to="/experiments" className="hover:text-foreground">Experiments</Link>
            <Link to="/about" className="hover:text-foreground">About Devicharan</Link>
          </div>
          <a 
            href="/Geddada_Devicharan_CV.pdf" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-primary hover:underline"
          >
            Download Curriculum Vitae (PDF) ↗
          </a>
        </section>

      </main>
    </PageShell>
  );
}
export default ContactPage;
