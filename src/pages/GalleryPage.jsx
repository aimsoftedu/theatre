import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Play, Image as ImageIcon, Film } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import SeoHead from '../components/SeoHead';
import LightboxModal from '../components/LightboxModal';
import { optimizeMediaUrl } from '../lib/cloudinary';

export default function GalleryPage() {
  const { gallery, pages, seo } = useSite();
  const [activeCategory, setActiveCategory] = useState('All');
  const [mediaFilter, setMediaFilter] = useState('all'); // 'all' | 'image' | 'video'
  const [lightbox, setLightbox] = useState({ open: false, index: 0 });
  const gridRef = useRef(null);

  const publishedItems = [...(gallery || [])]
    .filter((g) => g.published !== false)
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  const categories = [
    'All',
    ...Array.from(
      new Set([
        ...(pages?.gallery?.categories || []).filter((c) => c !== 'All'),
        ...publishedItems.map((i) => i.category).filter(Boolean),
      ])
    ),
  ];

  const filtered = publishedItems.filter((item) => {
    const matchCat = activeCategory === 'All' || item.category === activeCategory;
    const matchType = mediaFilter === 'all' || item.mediaType === mediaFilter;
    return matchCat && matchType;
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !gridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gallery-item',
        { opacity: 0, y: 24, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.06, ease: 'power3.out' }
      );
    }, gridRef);
    return () => ctx.revert();
  }, [activeCategory, mediaFilter, filtered.length]);

  return (
    <div className="pt-28 pb-24 bg-luminous-mesh min-h-screen">
      <SeoHead seo={seo?.gallery} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#0099FF]/10 text-[#0099FF] text-xs font-bold uppercase tracking-wider">
            {pages?.gallery?.badge || 'Media Showcase'}
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-[var(--color-primary,#0F2347)]">
            {pages?.gallery?.heading || 'Smart Theatre Gallery'}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {pages?.gallery?.description}
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-[var(--color-primary,#0F2347)] text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-[#0099FF]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center p-1 rounded-full bg-white border border-slate-200 self-start">
            {[
              { id: 'all', label: 'All' },
              { id: 'image', label: 'Images', icon: ImageIcon },
              { id: 'video', label: 'Videos', icon: Film },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setMediaFilter(t.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  mediaFilter === t.id
                    ? 'bg-[#0099FF] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.icon && <t.icon className="w-3.5 h-3.5" />}
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry / Responsive Grid */}
        {filtered.length === 0 ? (
          <div className="py-16 text-center rounded-3xl bg-white border border-slate-200 text-slate-500">
            No gallery items match this filter yet.
          </div>
        ) : (
          <div ref={gridRef} className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filtered.map((item, idx) => (
              <button
                type="button"
                key={item.id}
                onClick={() => setLightbox({ open: true, index: idx })}
                className="gallery-item break-inside-avoid group relative w-full rounded-3xl overflow-hidden bg-slate-900 shadow-card text-left block"
              >
                <img
                  src={optimizeMediaUrl(item.thumbnailUrl || item.url, { width: 900 })}
                  alt={item.title}
                  className="w-full h-auto object-cover img-zoom"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />

                {item.mediaType === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-14 h-14 rounded-full bg-white/95 text-[#0F2347] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </span>
                  </div>
                )}

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#38BDF8]">
                    {item.category}
                  </span>
                  <h2 className="font-display font-bold text-base mt-0.5">{item.title}</h2>
                  {item.caption && (
                    <p className="text-xs text-slate-200/90 mt-1 line-clamp-2">{item.caption}</p>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {lightbox.open && (
        <LightboxModal
          items={filtered}
          activeIndex={lightbox.index}
          onClose={() => setLightbox({ open: false, index: 0 })}
          onNavigate={(index) => setLightbox({ open: true, index })}
        />
      )}
    </div>
  );
}
