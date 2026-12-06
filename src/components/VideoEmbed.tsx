import { useState } from 'react';
import { Play } from 'lucide-react';
import { getYoutubeThumbnailFallbacks } from '@/lib/video';

interface VideoEmbedProps {
  youtubeId: string;
  title?: string;
  className?: string;
}

export function VideoEmbed({ youtubeId, title = "Pro-Stream Plugin Demo", className = "" }: VideoEmbedProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [thumb, setThumb] = useState(getYoutubeThumbnailFallbacks(youtubeId)[0]);
  const fallbacks = getYoutubeThumbnailFallbacks(youtubeId);

  const handleImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const img = e.currentTarget;
    const next = fallbacks.find((u) => u !== img.src);
    if (next) setThumb(next);
  };

  return (
    <div className={`relative w-full aspect-video rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl bg-black/20 border border-border/40 ${className}`}>
      {!isLoaded ? (
        <button
          type="button"
          onClick={() => setIsLoaded(true)}
          className="absolute inset-0 w-full h-full group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          aria-label={`Play ${title} video demonstration by Geddada Devicharan`}
        >
          <img 
            src={thumb} 
            loading="lazy"
            decoding="async"
            fetchPriority="low" 
            onError={handleImgError}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100" 
            alt={`${title} — DaVinci Resolve post-production reel by Geddada Devicharan`} 
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
            <div className="w-14 h-14 sm:w-20 sm:h-20 bg-primary/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-all duration-300 group-hover:shadow-[0_0_30px_rgba(var(--primary),0.5)] shadow-xl motion-reduce:transition-none motion-reduce:group-hover:scale-100">
              <Play className="w-6 h-6 sm:w-9 sm:h-9 text-white fill-white ml-0.5 sm:ml-1" />
            </div>
          </div>
        </button>
      ) : (
        <iframe 
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&modestbranding=1&rel=0`} 
          title={title} 
          className="absolute inset-0 w-full h-full border-0" 
          allowFullScreen 
        />
      )}
    </div>
  );
}
