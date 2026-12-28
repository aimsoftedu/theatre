import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  MonitorPlay,
  Presentation,
  Users,
  Film,
  Sparkles,
  Volume2,
  BookOpen,
  GraduationCap,
  Building2,
  Layers,
  Briefcase,
  Award,
  MapPin,
  Play,
  PhoneCall,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import SeoHead from '../components/SeoHead';
import ScrollHero from '../components/ScrollHero';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import LightboxModal from '../components/LightboxModal';
import { optimizeMediaUrl, buildResponsiveSrcSet } from '../lib/cloudinary';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  MonitorPlay,
  Presentation,
  Users,
  Film,
  Sparkles,
  Volume2,
  BookOpen,
  GraduationCap,
  Building2,
  Layers,
  Briefcase,
  Award,
};

export default function HomePage() {
  const { hero, homepageSections, projects, gallery, seo } = useSite();
  const pageRef = useRef(null);
  const [lightboxState, setLightboxState] = useState({ open: false, items: [], index: 0 });

  const activeSections = [...(homepageSections || [])]
    .filter((s) => s.enabled !== false)
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  const featuredProjects = (projects || []).filter((p) => p.published !== false && p.showOnHome);
  const featuredGallery = (gallery || []).filter((g) => g.published !== false && g.showOnHome);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.reveal-up').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 42 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray('.stagger-grid').forEach((grid) => {
        const cards = grid.querySelectorAll('.stagger-card');
        if (!cards.length) return;
        gsap.fromTo(
          cards,
          { opacity: 0, y: 34, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.09,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: grid,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, [activeSections.length, featuredProjects.length, featuredGallery.length]);

  const renderSection = (section) => {
    const sectionStyle = {
      backgroundColor: section.bgColor || undefined,
      color: section.textColor || undefined,
    };

    switch (section.type) {
      case 'about':
        return (
          <section
            key={section.id}
            style={sectionStyle}
            className="py-20 sm:py-28 bg-luminous-mesh relative overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6 reveal-up">
                {section.badge && (
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0099FF]/10 text-[#0099FF] text-xs font-bold uppercase tracking-wider">
                    {section.badge}
                  </span>
                )}
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-[1.12] tracking-tight text-[var(--color-primary,#0F2347)]">
                  {section.heading}
                </h2>
                {section.subheading && (
                  <p className="text-lg font-medium text-slate-700 leading-relaxed">
                    {section.subheading}
                  </p>
                )}
                <p className="text-base text-slate-600 leading-relaxed">{section.description}</p>

                {Array.isArray(section.highlights) && section.highlights.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    {section.highlights.map((h, i) => (
                      <div
                        key={i}
                        className="glass-badge rounded-2xl p-4 flex items-start gap-3"
                      >
                        <div className="w-10 h-10 rounded-xl bg-[#0099FF]/12 text-[#0099FF] flex items-center justify-center shrink-0">
                          <Sparkles className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-display font-bold text-sm text-[var(--color-primary,#0F2347)]">
                            {h.title}
                          </h3>
                          <p className="text-xs text-slate-500 mt-0.5">{h.subtitle}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {section.buttonText && (
                  <div className="pt-2">
                    <Link
                      to={section.buttonLink || '/contact'}
                      className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold"
                    >
                      <span>{section.buttonText}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                )}
              </div>

              <div className="lg:col-span-6 relative reveal-up">
                <div className="relative rounded-3xl overflow-hidden shadow-card border border-white/80 bg-white">
                  <img
                    src={optimizeMediaUrl(section.imageUrl, { width: 1200 })}
                    srcSet={buildResponsiveSrcSet(section.imageUrl)}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    alt={section.heading}
                    className="w-full aspect-[4/3] object-cover"
                    loading="lazy"
                  />
                </div>
                {section.secondaryImageUrl && (
                  <div className="hidden sm:block absolute -bottom-6 -left-6 w-52 rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white">
                    <img
                      src={optimizeMediaUrl(section.secondaryImageUrl, { width: 500 })}
                      alt="Smart Theatre Seating"
                      className="w-full aspect-[4/3] object-cover"
                      loading="lazy"
                    />
                  </div>
                )}
              </div>
            </div>
          </section>
        );

      case 'smart_theatre':
        return (
          <section key={section.id} style={sectionStyle} className="py-20 sm:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
              <div className="max-w-3xl mx-auto text-center space-y-4 reveal-up">
                {section.badge && (
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0099FF]/10 text-[#0099FF] text-xs font-bold uppercase tracking-wider">
                    {section.badge}
                  </span>
                )}
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[var(--color-primary,#0F2347)]">
                  {section.heading}
                </h2>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  {section.subheading}
                </p>
              </div>

              {/* Interactive Before / After Comparison Slider */}
              {section.beforeImageUrl && section.afterImageUrl && (
                <div className="reveal-up">
                  <BeforeAfterSlider
                    beforeImage={section.beforeImageUrl}
                    afterImage={section.afterImageUrl}
                    beforeLabel={section.beforeLabel}
                    afterLabel={section.afterLabel}
                  />
                </div>
              )}

              {/* 01 / 02 / 03 Smart Theatre Pillars */}
              {Array.isArray(section.pillars) && section.pillars.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 stagger-grid">
                  {section.pillars.map((pillar) => (
                    <div
                      key={pillar.number}
                      className="stagger-card rounded-3xl bg-white border border-slate-200/80 p-7 shadow-card hover:-translate-y-1.5 transition-all duration-300"
                    >
                      <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#0099FF]/10 text-[#0099FF] font-display font-extrabold text-sm mb-5">
                        {pillar.number}
                      </span>
                      <h3 className="font-display font-bold text-xl text-[var(--color-primary,#0F2347)] mb-3">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{pillar.body}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Walkthrough Video Showcase */}
              {section.videoEmbedUrl && (
                <div className="reveal-up rounded-3xl bg-[var(--color-primary,#0F2347)] p-6 sm:p-10 text-white shadow-2xl">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-5 space-y-4">
                      <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-[#38BDF8] text-xs font-bold uppercase tracking-wider">
                        <Play className="w-3.5 h-3.5" />
                        Watch Theatre Walkthrough
                      </span>
                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl leading-tight">
                        Experience the Smart Theatre in Action
                      </h3>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {section.description}
                      </p>
                    </div>
                    <div className="lg:col-span-7">
                      <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black shadow-xl border border-white/10">
                        <iframe
                          src={section.videoEmbedUrl}
                          title="Experience the Smart Theatre"
                          className="w-full h-full"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
        );

      case 'features':
        return (
          <section key={section.id} style={sectionStyle} className="py-20 sm:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="max-w-3xl space-y-4 reveal-up">
                {section.badge && (
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0099FF]/10 text-[#0099FF] text-xs font-bold uppercase tracking-wider">
                    {section.badge}
                  </span>
                )}
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[var(--color-primary,#0F2347)]">
                  {section.heading}
                </h2>
                <p className="text-base sm:text-lg text-slate-600">{section.subheading}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-grid">
                {(section.items || []).map((item, idx) => {
                  const Icon = ICON_MAP[item.icon] || Sparkles;
                  return (
                    <div
                      key={idx}
                      className="stagger-card group rounded-3xl bg-slate-50/90 hover:bg-white border border-slate-200/80 hover:border-[#0099FF]/40 p-7 transition-all duration-300 hover:shadow-card"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-white group-hover:bg-[#0099FF] text-[#0099FF] group-hover:text-white shadow-sm flex items-center justify-center mb-5 transition-colors duration-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-display font-bold text-lg text-[var(--color-primary,#0F2347)] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );

      case 'applications':
        return (
          <section key={section.id} style={sectionStyle} className="py-20 sm:py-28 bg-luminous-mesh">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="max-w-3xl mx-auto text-center space-y-4 reveal-up">
                {section.badge && (
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0099FF]/10 text-[#0099FF] text-xs font-bold uppercase tracking-wider">
                    {section.badge}
                  </span>
                )}
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[var(--color-primary,#0F2347)]">
                  {section.heading}
                </h2>
                <p className="text-base sm:text-lg text-slate-600">{section.subheading}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-grid">
                {(section.sectors || []).map((sector, idx) => {
                  const Icon = ICON_MAP[sector.icon] || GraduationCap;
                  return (
                    <div
                      key={idx}
                      className="stagger-card rounded-3xl bg-white/90 backdrop-blur-sm border border-white shadow-card p-7 hover:-translate-y-1.5 transition-all duration-300"
                    >
                      <div className="w-11 h-11 rounded-2xl bg-[var(--color-primary,#0F2347)] text-white flex items-center justify-center mb-4">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display font-bold text-lg text-[var(--color-primary,#0F2347)] mb-2">
                        {sector.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{sector.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );

      case 'featured_projects':
        return (
          <section key={section.id} style={sectionStyle} className="py-20 sm:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 reveal-up">
                <div className="max-w-2xl space-y-3">
                  {section.badge && (
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0099FF]/10 text-[#0099FF] text-xs font-bold uppercase tracking-wider">
                      {section.badge}
                    </span>
                  )}
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[var(--color-primary,#0F2347)]">
                    {section.heading}
                  </h2>
                  <p className="text-base text-slate-600">{section.subheading}</p>
                </div>
                <Link
                  to={section.buttonLink || '/projects'}
                  className="btn-outline inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold self-start md:self-auto"
                >
                  <span>{section.buttonText || 'View All Projects'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 stagger-grid">
                {featuredProjects.map((project) => (
                  <Link
                    key={project.id}
                    to={`/projects/${project.slug}`}
                    className="stagger-card group rounded-3xl overflow-hidden bg-white border border-slate-200/80 shadow-card hover:shadow-xl transition-all duration-300 flex flex-col"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                      <img
                        src={optimizeMediaUrl(project.featuredImage, { width: 900 })}
                        alt={project.title}
                        className="w-full h-full object-cover img-zoom"
                        loading="lazy"
                      />
                      {project.category && (
                        <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-bold text-[var(--color-primary,#0F2347)]">
                          {project.category}
                        </span>
                      )}
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <p className="text-xs font-semibold text-[#0099FF] flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5" />
                          {project.location}
                        </p>
                        <h3 className="font-display font-bold text-xl text-[var(--color-primary,#0F2347)] group-hover:text-[#0099FF] transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
                          {project.shortDescription}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary,#0F2347)] group-hover:text-[#0099FF]">
                        View Project Details
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>

              <div className="text-center pt-2">
                <Link
                  to={section.buttonLink || '/projects'}
                  className="btn-primary inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold"
                >
                  <span>{section.buttonText || 'View All Projects'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>
        );

      case 'featured_gallery':
        return (
          <section key={section.id} style={sectionStyle} className="py-20 sm:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 reveal-up">
                <div className="max-w-2xl space-y-3">
                  {section.badge && (
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0099FF]/10 text-[#0099FF] text-xs font-bold uppercase tracking-wider">
                      {section.badge}
                    </span>
                  )}
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-[var(--color-primary,#0F2347)]">
                    {section.heading}
                  </h2>
                  <p className="text-base text-slate-600">{section.subheading}</p>
                </div>
                <Link
                  to={section.buttonLink || '/gallery'}
                  className="btn-outline inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold self-start md:self-auto"
                >
                  <span>{section.buttonText || 'View Full Gallery'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-grid">
                {featuredGallery.slice(0, 6).map((item, idx) => (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() =>
                      setLightboxState({ open: true, items: featuredGallery, index: idx })
                    }
                    className="stagger-card group relative rounded-3xl overflow-hidden bg-slate-900 aspect-[16/10] text-left shadow-card"
                  >
                    <img
                      src={optimizeMediaUrl(item.thumbnailUrl || item.url, { width: 900 })}
                      alt={item.title}
                      className="w-full h-full object-cover img-zoom opacity-95 group-hover:opacity-100"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent" />
                    {item.mediaType === 'video' && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="w-14 h-14 rounded-full bg-white/90 text-[#0F2347] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                          <Play className="w-6 h-6 fill-current ml-0.5" />
                        </span>
                      </div>
                    )}
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#38BDF8]">
                        {item.category}
                      </span>
                      <h3 className="font-display font-bold text-base mt-0.5 line-clamp-1">
                        {item.title}
                      </h3>
                    </div>
                  </button>
                ))}
              </div>

              <div className="text-center pt-2">
                <Link
                  to={section.buttonLink || '/gallery'}
                  className="btn-primary inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold"
                >
                  <span>{section.buttonText || 'View Full Gallery'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>
        );

      case 'contact_cta':
        return (
          <section key={section.id} className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
            <div
              style={{
                backgroundColor: section.bgColor || '#0F2347',
                color: section.textColor || '#FFFFFF',
              }}
              className="reveal-up max-w-7xl mx-auto rounded-[2rem] p-8 sm:p-14 lg:p-16 shadow-2xl relative overflow-hidden"
            >
              <div
                className="absolute -right-24 -top-24 w-96 h-96 rounded-full pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(0,153,255,0.32) 0%, rgba(0,153,255,0) 70%)',
                }}
              />
              <div className="relative z-10 max-w-3xl space-y-5">
                {section.badge && (
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-[#38BDF8] text-xs font-bold uppercase tracking-wider">
                    {section.badge}
                  </span>
                )}
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight">
                  {section.heading}
                </h2>
                <p className="text-base sm:text-lg opacity-85 leading-relaxed">
                  {section.subheading}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-3">
                  <Link
                    to={section.buttonLink || '/contact'}
                    className="btn-primary inline-flex items-center gap-2 px-8 py-4 text-sm sm:text-base font-semibold"
                  >
                    <span>{section.buttonText || 'Send an Enquiry'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  {section.secondaryButtonText && (
                    <a
                      href={section.secondaryButtonLink || 'tel:+917561028711'}
                      className="inline-flex items-center gap-2 px-7 py-4 rounded-[var(--btn-radius,9999px)] border border-white/30 bg-white/10 hover:bg-white/20 text-sm sm:text-base font-semibold transition-colors"
                    >
                      <PhoneCall className="w-4 h-4" />
                      <span>{section.secondaryButtonText}</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </section>
        );

      default:
        return (
          <section key={section.id} style={sectionStyle} className="py-20 sm:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className={section.imageUrl ? 'lg:col-span-6 space-y-5 reveal-up' : 'lg:col-span-10 space-y-5 reveal-up'}>
                {section.badge && (
                  <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#0099FF]/10 text-[#0099FF] text-xs font-bold uppercase tracking-wider">
                    {section.badge}
                  </span>
                )}
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl">{section.heading}</h2>
                {section.subheading && <p className="text-lg opacity-85">{section.subheading}</p>}
                {section.description && <p className="text-base opacity-80 leading-relaxed whitespace-pre-line">{section.description}</p>}
                {section.buttonText && (
                  <Link
                    to={section.buttonLink || '/contact'}
                    className="btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold"
                  >
                    <span>{section.buttonText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
              {section.imageUrl && (
                <div className="lg:col-span-6 reveal-up">
                  <img
                    src={optimizeMediaUrl(section.imageUrl, { width: 1200 })}
                    alt={section.heading}
                    className="w-full rounded-3xl shadow-card object-cover aspect-[16/10]"
                    loading="lazy"
                  />
                </div>
              )}
            </div>
          </section>
        );
    }
  };

  return (
    <div ref={pageRef}>
      <SeoHead seo={seo?.home} />

      {/* 1. Scroll-Controlled Cinematic Hero */}
      <ScrollHero hero={hero} />

      {/* 2. Dedicated Intro Section Below Hero (Subheading & Description moved out of video) */}
      {(hero?.subheading || hero?.description) && (
        <section className="bg-white py-14 sm:py-20 border-b border-slate-200/70">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 reveal-up">
            {hero?.subheading && (
              <h2 className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight text-[var(--color-primary,#0F2347)] leading-snug">
                {hero.subheading}
              </h2>
            )}
            {hero?.description && (
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
                {hero.description}
              </p>
            )}
          </div>
        </section>
      )}

      {/* Kinetic Typography Strip */}
      <div className="bg-slate-50/70 border-b border-slate-200/70 py-5 overflow-hidden select-none">
        <div className="animate-marquee flex items-center gap-10 whitespace-nowrap font-display font-extrabold text-2xl sm:text-4xl tracking-tight text-slate-900/15">
          {[1, 2].map((dup) => (
            <div key={dup} className="flex items-center gap-10">
              <span>SMART EDUCATIONAL THEATRE</span>
              <span className="text-[#0099FF]/60">•</span>
              <span>ACOUSTIC ARCHITECTURE</span>
              <span className="text-[#0099FF]/60">•</span>
              <span>INTERACTIVE DIGITAL PODIUM</span>
              <span className="text-[#0099FF]/60">•</span>
              <span>CINEMA-GRADE PROJECTION</span>
              <span className="text-[#0099FF]/60">•</span>
            </div>
          ))}
        </div>
      </div>

      {/* Dynamic Reorderable & Toggleable Homepage Sections */}
      {activeSections.map(renderSection)}

      {/* Lightbox for Featured Gallery */}
      {lightboxState.open && (
        <LightboxModal
          items={lightboxState.items}
          activeIndex={lightboxState.index}
          onClose={() => setLightboxState({ open: false, items: [], index: 0 })}
          onNavigate={(idx) => setLightboxState((prev) => ({ ...prev, index: idx }))}
        />
      )}
    </div>
  );
}
