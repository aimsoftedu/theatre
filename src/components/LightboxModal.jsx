import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { optimizeMediaUrl } from '../lib/cloudinary';

export default function LightboxModal({ items = [], activeIndex = 0, onClose, onNavigate }) {
  const item = items[activeIndex];

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && items.length > 1) {
        onNavigate((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeIndex, items.length, onClose, onNavigate]);

  if (!item) return null;

  const isYouTube =
    typeof item.url === 'string' &&
    (item.url.includes('youtube.com/embed') || item.url.includes('youtu.be'));
  const isVideo =
    item.mediaType === 'video' ||
    isYouTube ||
    (typeof item.url === 'string' && /\.(mp4|webm|mov)(\?|$)/i.test(item.url));

  return (
    <div
      className="fixed inset-0 z-[100] bg-slate-950/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close preview"
        className="absolute top-5 right-5 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
      >
        <X className="w-6 h-6" />
      </button>

      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((activeIndex - 1 + items.length) % items.length);
            }}
            aria-label="Previous media"
            className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((activeIndex + 1) % items.length);
            }}
            aria-label="Next media"
            className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      <div
        className="relative max-w-5xl w-full flex flex-col items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        {isYouTube ? (
          <div className="w-full aspect-video rounded-2xl overflow-hidden bg-black shadow-2xl">
            <iframe
              src={item.url}
              title={item.title || 'Smart Theatre Video'}
              className="w-full h-full"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : isVideo ? (
          <video
            src={optimizeMediaUrl(item.url, { resourceType: 'video' })}
            controls
            autoPlay
            className="max-h-[78vh] w-auto max-w-full rounded-2xl shadow-2xl bg-black"
          />
        ) : (
          <img
            src={optimizeMediaUrl(item.url, { width: 1800 })}
            alt={item.title || 'AimSoft Edu Theatre'}
            className="max-h-[78vh] w-auto max-w-full object-contain rounded-2xl shadow-2xl"
          />
        )}

        {(item.title || item.caption) && (
          <div className="text-center text-white max-w-2xl px-4">
            {item.title && <h4 className="font-display font-bold text-lg">{item.title}</h4>}
            {item.caption && <p className="text-sm text-slate-300 mt-1">{item.caption}</p>}
            {items.length > 1 && (
              <p className="text-xs text-slate-400 mt-2">
                {activeIndex + 1} / {items.length}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
