import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { MapPin, ArrowRight, Film, Image as ImageIcon } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import SeoHead from '../components/SeoHead';
import { optimizeMediaUrl } from '../lib/cloudinary';

export default function ProjectsPage() {
  const { projects, pages, seo } = useSite();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const gridRef = useRef(null);

  const publishedProjects = [...(projects || [])]
    .filter((p) => p.published !== false)
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  const categories = [
    'All',
    ...Array.from(new Set(publishedProjects.map((p) => p.category).filter(Boolean))),
  ];

  const filtered =
    selectedCategory === 'All'
      ? publishedProjects
      : publishedProjects.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !gridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-card',
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.08, ease: 'power3.out' }
      );
    }, gridRef);
    return () => ctx.revert();
  }, [selectedCategory, filtered.length]);

  return (
    <div className="pt-28 pb-24 bg-luminous-mesh min-h-screen">
      <SeoHead seo={seo?.projects} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Page Header */}
        <div className="max-w-3xl space-y-4">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#0099FF]/10 text-[#0099FF] text-xs font-bold uppercase tracking-wider">
            {pages?.projects?.badge || 'Our Portfolio'}
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-[var(--color-primary,#0F2347)]">
            {pages?.projects?.heading || 'Smart Theatre Installations'}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {pages?.projects?.description}
          </p>
        </div>

        {/* Category Filter Pills */}
        {categories.length > 2 && (
          <div className="flex flex-wrap items-center gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-[var(--color-primary,#0F2347)] text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-[#0099FF]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Projects Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.slug}`}
              className="project-card group rounded-3xl overflow-hidden bg-white border border-slate-200/80 shadow-card hover:shadow-2xl transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={optimizeMediaUrl(project.featuredImage, { width: 1100 })}
                  alt={project.title}
                  className="w-full h-full object-cover img-zoom"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  {project.category && (
                    <span className="px-3.5 py-1 rounded-full bg-white/92 backdrop-blur-md text-xs font-bold text-[var(--color-primary,#0F2347)]">
                      {project.category}
                    </span>
                  )}
                </div>
                <div className="absolute bottom-4 right-4 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/70 text-white text-[11px] font-semibold">
                    <ImageIcon className="w-3 h-3" />
                    {(project.images || []).length}
                  </span>
                  {(project.videos || []).length > 0 && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0099FF] text-white text-[11px] font-semibold">
                      <Film className="w-3 h-3" />
                      {project.videos.length}
                    </span>
                  )}
                </div>
              </div>

              <div className="p-7 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-[#0099FF] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    {project.location}
                  </p>
                  <h2 className="font-display font-bold text-2xl text-[var(--color-primary,#0F2347)] group-hover:text-[#0099FF] transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">
                    {(project.services || []).slice(0, 2).join(' · ')}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary,#0F2347)] group-hover:text-[#0099FF]">
                    Explore Project
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
