import { useState } from 'react';
import { Play } from 'lucide-react';
import { getYoutubeThumbnailFallbacks } from '@/lib/video';
import { WindowChrome } from '@/components/WindowChrome';

interface VideoWindowProps {
  youtubeId: string;
  title: string;
  className?: string;
}

/**
 * macOS Safari-style Video Window Component
 * Features glass-morphism effect, window chrome buttons, and thumbnail facade for performance
 */
export function VideoWindow({ youtubeId, title, className = '' }: VideoWindowProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const fallbacks = getYoutubeThumbnailFallbacks(youtubeId);
  const [thumbnailUrl, setThumbnailUrl] = useState(fallbacks[0]);
  const [thumbnailIndex, setThumbnailIndex] = useState(0);

  const handleThumbnailError = () => {
    const nextIndex = thumbnailIndex + 1;
    if (nextIndex < fallbacks.length) {
      setThumbnailIndex(nextIndex);
      setThumbnailUrl(fallbacks[nextIndex]);
    }
  };

  return (
    <div 
      className={`glass-elevated border-glass-border rounded-xl overflow-hidden shadow-2xl transition-transform duration-200 hover:scale-[1.01] motion-reduce:transition-none motion-reduce:hover:scale-100 ${className}`}
    >
      {/* macOS Window Header */}
      <WindowChrome title={`${title} — Safari`} />
      
      {/* Video Player Area */}
      <div className="aspect-video bg-black relative">
        {!isLoaded ? (
          // Thumbnail Facade with Play Button
          <button
            type="button"
            onClick={() => setIsLoaded(true)}
            className="absolute inset-0 w-full h-full group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            aria-label={`Play ${title} — DaVinci Resolve Video Production`}
          >
            {/* YouTube Thumbnail */}
            <img
              src={thumbnailUrl}
              alt={`${title} video thumbnail`}
              onError={handleThumbnailError}
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
              decoding="async"
              {...({ fetchPriority: 'low' } as React.ImgHTMLAttributes<HTMLImageElement>)}
            />
            
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent group-hover:from-black/75 transition-all duration-300" />
            
            {/* Title bar at bottom */}
            <div className="absolute bottom-0 left-0 right-0 px-4 py-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-white/85 text-xs font-medium truncate">{title}</span>
            </div>
            
            {/* Play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-primary/30 animate-ping motion-reduce:animate-none" style={{ animationDuration: '2.2s' }} />
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-primary/90 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:bg-primary transition-all duration-300 motion-reduce:transition-none motion-reduce:group-hover:scale-100 shadow-[0_0_30px_rgba(var(--primary),0.4)] backdrop-blur-sm">
                  <Play className="w-6 h-6 sm:w-7 sm:h-7 md:w-9 md:h-9 text-white fill-white ml-0.5 sm:ml-1" />
                </div>
              </div>
            </div>
          </button>
        ) : (
          // Lazy-loaded iframe after click
          <iframe
            src={`https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1&showinfo=0&autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-none"
          />
        )}
      </div>
    </div>
  );
}
