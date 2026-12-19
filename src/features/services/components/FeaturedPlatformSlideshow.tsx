"use client";

import { FeaturedPlatformSlideshowProps } from "../types";

export function FeaturedPlatformSlideshow({ photos, currentSlideIndex, onOpenModal, onPhotoError }: FeaturedPlatformSlideshowProps) {
  if (!photos.length) return null;
  return (
    <button
      type="button"
      aria-label="Open featured platform viewer"
      aria-haspopup="dialog"
      className="block w-full lg:flex-1 relative overflow-hidden shadow-inner rounded-3xl bg-gradient-to-br from-muted to-accent aspect-video cursor-pointer group"
      onClick={(event) => {
        event.currentTarget.focus();
        onOpenModal();
      }}
    >
      {photos.map((imgUrl, index) => (
        <img 
          key={imgUrl}
          src={imgUrl} 
          alt={`Platform Mockup ${index + 1}`}
          aria-hidden={index !== currentSlideIndex}
          onError={() => onPhotoError(imgUrl)}
          className={`absolute top-0 left-0 w-full h-full object-contain p-2 md:p-6 transition-all duration-1000 ${index === currentSlideIndex ? 'opacity-100 scale-100 group-hover:scale-105 group-hover:opacity-90' : 'opacity-0 scale-105'}`}
        />
      ))}
      
      {/* Overlay Gradient for indicators */}
      {photos.length > 1 && <>
      <span className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-black/50 to-transparent pointer-events-none z-10" />
      
      <span className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5 z-20" aria-hidden="true">
        {photos.map((_, index) => (
          <span 
            key={index} 
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === currentSlideIndex ? 'bg-white shadow-[0_0_8px_rgba(0,0,0,0.5)] scale-110' : 'bg-white/40 hover:bg-white/60'}`}
          ></span>
        ))}
      </span>
      </>}
    </button>
  );
}
