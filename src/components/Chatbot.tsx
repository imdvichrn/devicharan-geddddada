import { useState, useRef, useEffect, forwardRef, useImperativeHandle } from 'react';
import { Send, Loader2, Linkedin, Instagram, Facebook, Sparkles, Film, Zap, Download, PlayCircle, Phone, Github, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { WindowChrome } from './WindowChrome';
import { SiriOrb } from './SiriOrb';
import { useNavigate, useLocation } from 'react-router-dom';
import { ActionButtons } from './ActionButtons';
import { useToast } from '@/hooks/use-toast';
import { streamChatMessage, sendChatMessage, getUserNameFromStorage, saveUserNameToStorage, parseUserNameFromMessage } from '@/services/chatService';
import { defaultEngine } from '@/echoless/engine';
import { runNaturalnessPipeline } from '@/echoless/naturalness';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

interface ActionButton {
  label: string;
  icon: 'mail' | 'link' | 'heart' | 'download' | 'play' | 'phone';
  action: string;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  sources?: string[];
  projectLink?: string;
  timestamp?: Date;
  buttons?: ActionButton[];
}

interface QuickAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  description: string;
  action: () => void;
}

export const Chatbot = forwardRef<{ toggleChat: () => void }, {}>((props, ref) => {
  const location = useLocation();
  
  // Scroll to section helper
  const scrollToSection = (sectionId: string) => {
    setIsOpen(false);
    const isHomePage = location.pathname === '/';
    if (isHomePage) {
      const element = document.getElementById(sectionId);
      if (element) {
        const navHeight = 64;
        const y = element.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
      return;
    }

    if (sectionId === 'home') {
      window.location.href = '/';
    } else {
      window.location.href = '/#' + sectionId;
    }
  };

  const initialMessages: Message[] = [
    {
      role: 'assistant',
      content: `Hey there. I'm Echoless — Devicharan's digital companion and creative co-pilot. I know his work, his design thinking, and his craft inside out (and I'm rather proud of it). What brings you by today?`,
      timestamp: new Date(),
    }
  ];

  const [isOpen, setIsOpen] = useState(false);
  const [userName, setUserName] = useState<string | null>(() => getUserNameFromStorage());
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [showQuickActions, setShowQuickActions] = useState(messages.length === 1);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [modelMode, setModelMode] = useState<'general' | 'fast' | 'complex'>('general');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const textBufferRef = useRef<string>("");
  const streamActiveRef = useRef<boolean>(false);
  const currentResponseTextRef = useRef<string>("");
  const streamIntervalRef = useRef<any>(null);
  const { toast } = useToast();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  // Quick Actions Configuration
  const quickActions: QuickAction[] = [
    {
      id: 'examflow-os',
      label: 'ExamFlowOS',
      icon: <img src="/examflow-logo.jpg" alt="ExamFlowOS logo" className="w-4 h-4 rounded-xs object-cover" loading="lazy" decoding="async" />,
      description: 'Free AP & TG CBT platform with Google Drive Sync',
      action: () => {
        window.open('https://examflowos.in', '_blank', 'noopener,noreferrer');
      }
    },
    {
      id: 'explore-work',
      label: 'Explore Work',
      icon: <Film size={16} className="text-primary" />,
      description: 'Software, DaVinci Resolve video work & web systems',
      action: () => {
        navigate('/works');
        setIsOpen(false);
      }
    },
    {
      id: 'download-cv',
      label: 'Download CV',
      icon: <Download size={16} className="text-blue-400" />,
      description: 'Get verified resume & qualifications',
      action: () => {
        window.open('/Geddada_Devicharan_CV.pdf', '_blank', 'noopener,noreferrer');
        toast({
          title: "CV Opened",
          description: "Geddada Devicharan's CV has been opened in a new tab.",
        });
      }
    },
    {
      id: 'book-call',
      label: 'Direct Contact',
      icon: <Phone size={16} className="text-emerald-400" />,
      description: 'Connect directly on WhatsApp or email',
      action: () => {
        window.open('https://wa.me/916303468707', '_blank');
      }
    }
  ];

  useImperativeHandle(ref, () => ({
    toggleChat: () => setIsOpen(!isOpen)
  }));

  const scrollToBottom = (behavior: ScrollBehavior = 'smooth') => {
    messagesEndRef.current?.scrollIntoView({ behavior });
  };

  const smartScrollToBottom = (force = false) => {
    const container = messagesContainerRef.current;
    if (!container) return;
    
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isAtBottom = container.scrollHeight - container.scrollTop - container.clientHeight < 100;
    
    if (force || isAtBottom) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    }
  };

  // Scroll on user messages or initial load
  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (messages.length === 1 || lastMessage?.role === 'user') {
      scrollToBottom();
    }
  }, [messages.length]);

  // Scroll to bottom when chatbot is opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => scrollToBottom('auto'), 80);
    }
  }, [isOpen]);

  // Cleanup stream interval on unmount
  useEffect(() => {
    return () => {
      if (streamIntervalRef.current) {
        clearInterval(streamIntervalRef.current);
      }
    };
  }, []);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const userMessage = input.trim();
    if (!userMessage) return;

    // If an animation is already in progress, interrupt and finalize previous message immediately
    if (streamIntervalRef.current) {
      clearInterval(streamIntervalRef.current);
      streamIntervalRef.current = null;
      if (textBufferRef.current) {
        currentResponseTextRef.current += textBufferRef.current;
        textBufferRef.current = "";
      }
      if (currentResponseTextRef.current) {
        const { refinedText, actions } = runNaturalnessPipeline(currentResponseTextRef.current, {
          recentHistory: messages,
        });
        const actionButtons: ActionButton[] | undefined =
          actions.length > 0
            ? actions.map(a => ({
                label: a.label,
                action: a.id,
                icon: 'link' as const,
              }))
            : undefined;

        setMessages(prev =>
          prev.map((m, i) =>
            i === prev.length - 1 && m.role === 'assistant'
              ? { ...m, content: refinedText, buttons: actionButtons }
              : m
          )
        );
      }
    }

    // try to play message-sent audio, fallback to WebAudio beep if blocked/missing
    const playFallbackBeep = () => {
      try {
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine';
        o.frequency.value = 880;
        g.gain.value = 0.02;
        o.connect(g);
        g.connect(ctx.destination);
        o.start();
        setTimeout(() => { o.stop(); ctx.close(); }, 300);
      } catch (err) {
        // no-op
      }
    };

    try {
      playFallbackBeep();
    } catch (err) {
      // no-op
    }

    setInput('');
    setShowQuickActions(false);
    
    // Check for user name in message
    const extractedName = parseUserNameFromMessage(userMessage);
    if (extractedName && !userName) {
      setUserName(extractedName);
      saveUserNameToStorage(extractedName);
    }
    
    // Add user message with timestamp
    const newUserMessage: Message = { 
      role: 'user', 
      content: userMessage, 
      timestamp: new Date() 
    };
    setMessages(prev => [...prev, newUserMessage]);
    setIsLoading(true);

    try {
      // Build API messages from conversation history
      const apiMessages = [...messages, newUserMessage].map(m => ({
        role: m.role,
        content: m.content,
      }));

      // Initialize streaming states
      textBufferRef.current = "";
      streamActiveRef.current = true;
      currentResponseTextRef.current = "";

      const finalizeAssistantMessage = (rawText: string) => {
        const { refinedText, actions } = runNaturalnessPipeline(rawText, {
          userPrompt: userMessage,
          recentHistory: messages,
        });

        setMessages(prev => {
          const last = prev[prev.length - 1];
          const actionButtons: ActionButton[] | undefined =
            actions.length > 0
              ? actions.map(a => ({
                  label: a.label,
                  action: a.id,
                  icon: 'link' as const,
                }))
              : undefined;

          if (last?.role === "assistant") {
            return prev.map((m, i) =>
              i === prev.length - 1
                ? {
                    ...m,
                    content: refinedText,
                    buttons: actionButtons,
                  }
                : m
            );
          }
          return [
            ...prev,
            {
              role: "assistant" as const,
              content: refinedText,
              buttons: actionButtons,
              timestamp: new Date(),
            },
          ];
        });
      };

      const startStreamConsumption = () => {
        if (streamIntervalRef.current) {
          clearInterval(streamIntervalRef.current);
        }

        streamIntervalRef.current = setInterval(() => {
          if (textBufferRef.current.length === 0) {
            if (!streamActiveRef.current) {
              finalizeAssistantMessage(currentResponseTextRef.current);
              smartScrollToBottom(true);
              clearInterval(streamIntervalRef.current!);
              streamIntervalRef.current = null;
            }
            return;
          }

          // Progressive typewriter pace: reveal 2-4 characters per tick smoothly
          const bufferLength = textBufferRef.current.length;
          let takeLength = 3;
          
          if (bufferLength > 200) {
            takeLength = 10;
          } else if (bufferLength > 100) {
            takeLength = 6;
          } else if (bufferLength > 40) {
            takeLength = 4;
          } else if (bufferLength > 10) {
            takeLength = 3;
          } else {
            takeLength = 2;
          }
          
          const chunkToAppend = textBufferRef.current.slice(0, takeLength);
          textBufferRef.current = textBufferRef.current.slice(takeLength);
          currentResponseTextRef.current += chunkToAppend;

          // Transition smoothly from thinking indicator to rendered bubble on first chunk
          setIsLoading(false);

          setMessages(prev => {
            const last = prev[prev.length - 1];
            if (last?.role === "assistant" && !last.buttons) {
              return prev.map((m, i) =>
                i === prev.length - 1
                  ? { ...m, content: currentResponseTextRef.current }
                  : m
              );
            }
            return [
              ...prev,
              { role: "assistant" as const, content: currentResponseTextRef.current, timestamp: new Date() },
            ];
          });

          smartScrollToBottom(false);
        }, 18);
      };

      const upsertAssistantChunk = (nextChunk: string) => {
        textBufferRef.current += nextChunk;
        if (!streamIntervalRef.current) {
          startStreamConsumption();
        }
      };

      await streamChatMessage({
        messages: apiMessages,
        taskType: modelMode,
        modelPreference: modelMode,
        onDelta: (chunk) => {
          upsertAssistantChunk(chunk);
        },
        onDone: () => {
          streamActiveRef.current = false;
        },
        onError: (error) => {
          console.warn("Chat notice:", error);
          setIsLoading(false);
          streamActiveRef.current = false;
          upsertAssistantChunk(defaultEngine.getHonestUnavailableResponse());
        },
      });
    } catch (error) {
      console.warn('Chat notice caught:', error);
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant' as const,
          content: defaultEngine.getHonestUnavailableResponse(),
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleButtonAction = (action: string) => {
    switch (action) {
      case 'examflowos':
        window.open('https://examflowos.in', '_blank', 'noopener,noreferrer');
        break;
      case 'software':
        navigate('/software');
        setIsOpen(false);
        break;
      case 'video':
        navigate('/video');
        setIsOpen(false);
        break;
      case 'web':
        navigate('/web');
        setIsOpen(false);
        break;
      case 'systems':
        navigate('/systems');
        setIsOpen(false);
        break;
      case 'writing':
        navigate('/writing');
        setIsOpen(false);
        break;
      case 'view-showreel':
        navigate('/video');
        setIsOpen(false);
        break;
      case 'scroll-projects':
      case 'view-portfolio':
      case 'projects':
        navigate('/works');
        setIsOpen(false);
        break;
      case 'cv':
      case 'download-cv':
        window.open('/Geddada_Devicharan_CV.pdf', '_blank', 'noopener,noreferrer');
        break;
      case 'book-call':
        window.open('https://wa.me/916303468707', '_blank');
        break;
      case 'email':
        window.location.href = 'mailto:devicharangeddada@gmail.com';
        break;
      case 'linkedin':
        window.open('https://www.linkedin.com/in/geddadadevicharan', '_blank');
        break;
      case 'instagram':
        window.open('https://www.instagram.com/imdvichrn', '_blank');
        break;
      case 'facebook':
        window.open('https://www.facebook.com/imdvichrn', '_blank');
        break;
      case 'twitter':
        window.open('https://x.com/devi_charan_2004', '_blank');
        break;
      case 'github':
        window.open('https://github.com/imdvichrn/imdvichrn', '_blank');
        break;
      case 'whatsapp':
        window.open('https://wa.me/916303468707', '_blank');
        break;
      case 'contact-page':
        navigate('/contact');
        setIsOpen(false);
        break;
      case 'share':
        if (navigator.share) {
          navigator.share({
            title: 'Geddada Devicharan Portfolio',
            text: 'Explore Devicharan\'s software, systems, and post-production portfolio.',
            url: window.location.href
          }).catch(console.error);
        } else {
          navigator.clipboard.writeText(window.location.href);
          toast({
            title: "Link Copied!",
            description: "Portfolio link copied to clipboard",
          });
        }
        break;
      default:
        if (action.startsWith('project-')) {
          const projectLink = action.replace('project-', '');
          if (projectLink.includes('video')) {
            navigate('/video');
          } else if (projectLink.includes('examflow')) {
            navigate('/software');
          } else if (projectLink.includes('perfect-pack')) {
            navigate('/works/perfect-pack');
          } else {
            navigate('/works');
          }
          setIsOpen(false);
        }
    }
  };

  // --- Link extraction & rendering helpers ---
  const URL_FRIENDLY_NAMES: Record<string, string> = {
    'linkedin.com': 'LinkedIn',
    'instagram.com': 'Instagram',
    'facebook.com': 'Facebook',
    'twitter.com': 'X (Twitter)',
    'x.com': 'X (Twitter)',
    'github.com': 'GitHub',
    'wa.me': 'WhatsApp',
    'examflowos.in': 'ExamFlowOS — Live Demo',
    'examflowos.vercel.app': 'ExamFlowOS — Live Demo',
    'youtube.com': 'YouTube',
    'youtu.be': 'YouTube',
  };

  const getFriendlyLinkName = (url: string): string => {
    for (const [domain, name] of Object.entries(URL_FRIENDLY_NAMES)) {
      if (url.includes(domain)) return name;
    }
    // For internal paths, format nicely
    if (url.startsWith('/')) {
      const parts = url.split('/').filter(Boolean);
      const last = parts[parts.length - 1]?.replace(/-/g, ' ') || 'View Page';
      return last.charAt(0).toUpperCase() + last.slice(1);
    }
    // Fallback: clean domain
    try {
      const hostname = new URL(url).hostname.replace('www.', '');
      return hostname;
    } catch {
      return 'Open Link';
    }
  };

  const extractLinks = (text: string): { url: string; label: string; isInternal: boolean }[] => {
    const links: { url: string; label: string; isInternal: boolean }[] = [];
    const seen = new Set<string>();

    // Match markdown links [label](url)
    const mdRegex = /\[([^\]]+)\]\(((?:https?:\/\/[^\s)]+|\/[^\s)]+))\)/g;
    let match;
    while ((match = mdRegex.exec(text)) !== null) {
      if (!seen.has(match[2])) {
        seen.add(match[2]);
        links.push({ url: match[2], label: getFriendlyLinkName(match[2]), isInternal: match[2].startsWith('/') });
      }
    }

    // Match bare URLs not already captured
    const urlRegex = /(?<!\]\()https?:\/\/[^\s)<>]+/g;
    while ((match = urlRegex.exec(text)) !== null) {
      const url = match[0].replace(/[.,;:!?)]+$/, '');
      if (!seen.has(url)) {
        seen.add(url);
        links.push({ url, label: getFriendlyLinkName(url), isInternal: false });
      }
    }

    // Match internal paths like /projects/something
    const pathRegex = /(?:^|\s)(\/[a-zA-Z0-9_/-]+)/gm;
    while ((match = pathRegex.exec(text)) !== null) {
      const path = match[1];
      if (!seen.has(path) && path.length > 1) {
        seen.add(path);
        links.push({ url: path, label: getFriendlyLinkName(path), isInternal: true });
      }
    }

    return links.slice(0, 2);
  };

  const renderContentWithLinks = (content: string): string => {
    // Strip markdown link syntax from display text [label](url) -> label
    let cleaned = content.replace(/\[([^\]]+)\]\((?:https?:\/\/[^\s)]+|\/[^\s)]+)\)/g, '$1');
    // Strip bare URLs from display text since action buttons handle them
    cleaned = cleaned.replace(/https?:\/\/[^\s)<>]+/g, '');
    // Clean residual double-asterisk bold markers and single-asterisk italic markers
    cleaned = cleaned.replace(/\*\*([^*]+)\*\*/g, '$1');
    cleaned = cleaned.replace(/\*([^*]+)\*/g, '$1');
    // Clean excessive spaces and multiple blank lines
    cleaned = cleaned.replace(/[ \t]{2,}/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
    return cleaned;
  };

  const getActionStyle = (actionOrUrl: string) => {
    const a = actionOrUrl.toLowerCase();
    if (a.includes('instagram')) {
      return 'bg-rose-500/10 dark:bg-rose-500/15 hover:bg-rose-500/20 text-rose-900 dark:text-rose-100 border border-rose-500/30 dark:border-rose-400/40 shadow-xs';
    }
    if (a.includes('github')) {
      return 'bg-slate-200/80 dark:bg-zinc-800/70 hover:bg-slate-300/80 dark:hover:bg-zinc-700/80 text-slate-900 dark:text-zinc-100 border border-slate-300 dark:border-zinc-700/70 shadow-xs';
    }
    if (a.includes('linkedin') || a.includes('facebook') || a.includes('twitter') || a.includes('x.com')) {
      return 'bg-sky-500/10 dark:bg-sky-500/15 hover:bg-sky-500/20 text-sky-900 dark:text-sky-100 border border-sky-500/30 dark:border-sky-400/40 shadow-xs';
    }
    if (a.includes('whatsapp') || a.includes('wa.me')) {
      return 'bg-emerald-500/10 dark:bg-emerald-500/15 hover:bg-emerald-500/20 text-emerald-900 dark:text-emerald-100 border border-emerald-500/30 dark:border-emerald-400/40 shadow-xs';
    }
    if (a.includes('video') || a.includes('showreel')) {
      return 'bg-violet-500/10 dark:bg-violet-500/15 hover:bg-violet-500/20 text-violet-900 dark:text-violet-100 border border-violet-500/30 dark:border-violet-400/40 shadow-xs';
    }
    if (a.includes('software') || a.includes('examflow') || a.includes('web')) {
      return 'bg-blue-500/10 dark:bg-blue-500/15 hover:bg-blue-500/20 text-blue-900 dark:text-blue-100 border border-blue-500/30 dark:border-blue-400/40 shadow-xs';
    }
    if (a.includes('cv') || a.includes('resume') || a.includes('.pdf')) {
      return 'bg-amber-500/10 dark:bg-amber-500/15 hover:bg-amber-500/20 text-amber-900 dark:text-amber-100 border border-amber-500/30 dark:border-amber-400/40 shadow-xs';
    }
    return 'bg-muted/60 hover:bg-muted/90 text-chat-text border border-chat-border/60 hover:border-primary/40 shadow-xs';
  };

  return (
    <>
      {/* Echo Less Toggle Button - Always-floating Siri Orb */}
      <motion.div
        className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 md:bottom-8 md:right-8 z-[35] pointer-events-auto"
        style={{
          bottom: 'max(1.25rem, env(safe-area-inset-bottom) + 0.5rem)',
          right: 'max(1.25rem, env(safe-area-inset-right) + 0.5rem)',
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
      >
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-transparent hover:bg-transparent active:bg-transparent border-0 outline-none p-0 flex items-center justify-center cursor-pointer select-none transition-transform duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          style={{
            border: 'none',
            outline: 'none',
            background: 'transparent',
            boxShadow: 'none',
          }}
          aria-label="Chat Support - Click to talk with Echoless"
        >
          {/* Siri Orb Trigger - fills 92–95% of the circular button area */}
          <div className="w-[93%] h-[93%] sm:w-[94%] sm:h-[94%] md:w-[95%] md:h-[95%] rounded-full flex items-center justify-center overflow-hidden bg-transparent">
            <SiriOrb className="w-full h-full" isOpen={isOpen} />
          </div>
        </button>
      </motion.div>

      {/* Echo Less Floating Panel - Semi-transparent with glassmorphism */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="fixed left-3 right-3 sm:left-auto sm:right-6 sm:w-96 max-w-[calc(100vw-1.5rem)] h-[min(520px,calc(100dvh-5.5rem))] z-[45] flex flex-col"
            style={{
              bottom: 'max(4.5rem, calc(env(safe-area-inset-bottom) + 4.25rem))',
            }}
          >
            {/* Glass Panel Container */}
            <div className="relative h-full rounded-2xl overflow-hidden shadow-2xl border border-chat-border bg-chat-bg/95 backdrop-blur-xl flex flex-col transition-colors duration-150">
              {/* Animated background gradient */}
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/15 to-transparent" />
              </div>

              {/* Header */}
              <div className="relative z-10 px-4 py-3 border-b border-chat-border/50 flex-shrink-0 bg-background/40 backdrop-blur-md transition-colors duration-150">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5 flex-1">
                    <div className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_8px_hsl(var(--primary))]" />
                    <div>
                      <h3 className="font-semibold text-xs tracking-wide uppercase text-chat-text">Echoless</h3>
                      <p className="text-[11px] text-chat-text-muted flex items-center gap-1.5 font-mono">
                        <span className="w-1.5 h-1.5 bg-highlight shadow-[0_0_6px_hsl(var(--highlight))] rounded-full"></span>
                        Online
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-chat-text-muted hover:text-chat-text transition-colors p-1.5 rounded-md hover:bg-muted/40 cursor-pointer"
                    aria-label="Close chat"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Messages Container - Scrollable */}
              <div 
                ref={messagesContainerRef}
                className="relative z-10 flex-1 min-h-0 overflow-y-auto p-4 space-y-3"
              >
                {/* Quick Actions Display */}
                {showQuickActions && messages.length === 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-2 mb-4"
                  >
                    <p className="text-xs font-medium text-chat-text-muted px-2">Quick Actions:</p>
                    {quickActions.map((action, idx) => (
                      <motion.button
                        key={action.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        onClick={() => {
                          action.action();
                          setShowQuickActions(false);
                        }}
                        className="w-full text-left p-3 rounded-xl border border-chat-border/60 hover:border-primary/50 bg-card/60 dark:bg-primary/5 hover:bg-primary/10 transition-all duration-200 group flex items-center justify-between cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                            {action.icon}
                          </div>
                          <div>
                            <span className="text-sm font-medium text-chat-text group-hover:text-primary transition-colors block">{action.label}</span>
                            <p className="text-xs text-chat-text-muted">{action.description}</p>
                          </div>
                        </div>
                      </motion.button>
                    ))}
                  </motion.div>
                )}

                {/* Messages */}
                {messages.map((message, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.98, y: 4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <motion.div
                      layout
                      className={`max-w-[85%] p-3.5 rounded-2xl text-sm transition-all duration-150 ${
                        message.role === 'user'
                          ? 'bg-primary text-primary-foreground rounded-br-none shadow-xs font-medium'
                          : 'bg-chat-bubble-bot border border-chat-border/60 text-chat-text rounded-bl-none backdrop-blur-sm shadow-xs'
                      }`}
                    >
                      <div className="whitespace-pre-wrap leading-relaxed text-sm">
                        {message.role === 'assistant' ? renderContentWithLinks(message.content) : message.content}
                      </div>

                      {/* Action Buttons (Unified Apple/macOS Design System) */}
                      {(() => {
                        const displayButtons = message.buttons && message.buttons.length > 0 ? message.buttons : [];

                        if (!displayButtons || displayButtons.length === 0) return null;

                        return (
                          <motion.div
                            initial={{ opacity: 0, y: 3 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.15 }}
                            className="mt-3 flex flex-col gap-1.5"
                          >
                            {displayButtons.map((btn, idx) => (
                              <motion.button
                                key={idx}
                                whileHover={{ scale: 1.015, y: -1 }}
                                whileTap={{ scale: 0.985 }}
                                onClick={() => {
                                  if (btn.action.startsWith('http') || btn.action.startsWith('/')) {
                                    if (btn.action.startsWith('/')) {
                                      navigate(btn.action);
                                      setIsOpen(false);
                                    } else {
                                      window.open(btn.action, '_blank', 'noopener,noreferrer');
                                    }
                                  } else {
                                    handleButtonAction(btn.action);
                                  }
                                }}
                                className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-between gap-2 transition-all duration-200 backdrop-blur-md cursor-pointer ${getActionStyle(btn.action)}`}
                              >
                                <span className="flex items-center gap-2 truncate">
                                  <span className="truncate">{btn.label}</span>
                                </span>
                                <svg className="w-3.5 h-3.5 opacity-65 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                </svg>
                              </motion.button>
                            ))}
                          </motion.div>
                        );
                      })()}

                      {/* Timestamp */}
                      {message.timestamp && (
                        <div className="text-[11px] opacity-60 mt-1.5 font-mono">
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      )}
                    </motion.div>
                  </motion.div>
                ))}

                {/* Thinking Animation using Siri visual language */}
                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98, y: 4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="flex justify-start"
                  >
                    <div className="bg-chat-bubble-bot border border-chat-border/60 text-chat-text px-3.5 py-2.5 rounded-2xl rounded-bl-none backdrop-blur-md flex items-center gap-2.5 shadow-xs transition-colors duration-150">
                      <div className="w-4 h-4 rounded-full overflow-hidden flex items-center justify-center">
                        <SiriOrb className="w-full h-full" />
                      </div>
                      <div className="flex items-center gap-1" aria-label="Echoless is thinking">
                        <motion.span
                          animate={shouldReduceMotion ? { opacity: 0.7 } : { opacity: [0.35, 1, 0.35] }}
                          transition={shouldReduceMotion ? { duration: 0 } : { duration: 1.2, repeat: Infinity, delay: 0 }}
                          className="w-1.5 h-1.5 rounded-full bg-primary/80"
                        />
                        <motion.span
                          animate={shouldReduceMotion ? { opacity: 0.7 } : { opacity: [0.35, 1, 0.35] }}
                          transition={shouldReduceMotion ? { duration: 0 } : { duration: 1.2, repeat: Infinity, delay: 0.2 }}
                          className="w-1.5 h-1.5 rounded-full bg-primary/80"
                        />
                        <motion.span
                          animate={shouldReduceMotion ? { opacity: 0.7 } : { opacity: [0.35, 1, 0.35] }}
                          transition={shouldReduceMotion ? { duration: 0 } : { duration: 1.2, repeat: Infinity, delay: 0.4 }}
                          className="w-1.5 h-1.5 rounded-full bg-primary/80"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <form onSubmit={sendMessage} className="relative z-10 p-3.5 border-t border-chat-border/50 flex-shrink-0 bg-background/30 backdrop-blur-md transition-colors duration-150">
                <div className="flex gap-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask anything about Devicharan..."
                    className="flex-1 text-base sm:text-sm bg-chat-input-bg border-chat-border/60 text-chat-text placeholder:text-chat-text-muted/60 rounded-xl focus:border-primary focus:ring-1 focus:ring-primary/30 transition-colors duration-150"
                    disabled={isLoading}
                    maxLength={2000}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        sendMessage(e);
                      }
                    }}
                  />
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      type="submit"
                      size="sm"
                      disabled={!input.trim() || isLoading}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl px-3.5 shadow-xs transition-colors duration-150 cursor-pointer"
                    >
                      <Send size={16} />
                    </Button>
                  </motion.div>
                </div>
              </form>

              {/* Social Links Footer */}
              <div className="relative z-10 px-4 py-2.5 border-t border-chat-border/50 flex justify-center items-center gap-4 bg-background/40 backdrop-blur-md transition-colors duration-150">
                {[
                  { icon: Linkedin, url: 'https://www.linkedin.com/in/geddadadevicharan', label: 'LinkedIn' },
                  { icon: Instagram, url: 'https://www.instagram.com/imdvichrn', label: 'Instagram' },
                  { icon: Facebook, url: 'https://www.facebook.com/imdvichrn', label: 'Facebook' },
                  { icon: Github, url: 'https://github.com/imdvichrn/imdvichrn', label: 'GitHub' },
                ].map((social, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => window.open(social.url, '_blank', 'noopener,noreferrer')}
                    className="w-7 h-7 rounded-full hover:bg-primary/15 flex items-center justify-center transition-colors cursor-pointer"
                    aria-label={social.label}
                  >
                    <social.icon size={15} className="text-chat-text-muted hover:text-primary transition-colors" />
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});