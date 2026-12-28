import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, CheckCircle2, Play, Maximize2, ArrowRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import SeoHead from '../components/SeoHead';
import LightboxModal from '../components/LightboxModal';
import { optimizeMediaUrl } from '../lib/cloudinary';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const { projects } = useSite();
  const [lightbox, setLightbox] = useState({ open: false, items: [], index: 0 });

  const project = (projects || []).find((p) => p.slug === slug || p.id === slug);

  if (!project) {
    return (
      <div className="pt-36 pb-24 max-w-3xl mx-auto px-4 text-center space-y-5">
        <h1 className="font-display font-bold text-3xl text-[#0F2347]">Project Not Found</h1>
        <p className="text-slate-600">
          The requested Smart Theatre project could not be located.
        </p>
        <Link to="/projects" className="btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold">
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>
      </div>
    );
  }

  const imageItems = (project.images?.length ? project.images : [project.featuredImage])
    .filter(Boolean)
    .map((url, idx) => ({
      url,
      mediaType: 'image',
      title: `${project.title} — Photo ${idx + 1}`,
      caption: project.location,
    }));

  const videoItems = (project.videos || []).filter(Boolean).map((url, idx) => ({
    url,
    mediaType: 'video',
    title: `${project.title} — Video ${idx + 1}`,
    caption: project.location,
  }));

  return (
    <div className="pt-28 pb-24 bg-luminous-mesh min-h-screen">
      <SeoHead
        seo={
          project.seo || {
            metaTitle: `${project.title} | AimSoft Edu Theatre`,
            metaDescription: project.shortDescription,
            ogImage: project.featuredImage,
          }
        }
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#0099FF] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to All Projects
        </Link>

        {/* Header */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            {project.category && (
              <span className="px-4 py-1.5 rounded-full bg-[#0099FF]/10 text-[#0099FF] text-xs font-bold uppercase tracking-wider">
                {project.category}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600">
              <MapPin className="w-4 h-4 text-[#0099FF]" />
              {project.location}
            </span>
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[var(--color-primary,#0F2347)]">
            {project.title}
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl leading-relaxed">
            {project.shortDescription}
          </p>
        </div>

        {/* Featured Hero Image */}
        <button
          type="button"
          onClick={() => setLightbox({ open: true, items: imageItems, index: 0 })}
          className="group relative w-full aspect-[16/9] rounded-3xl overflow-hidden shadow-card border border-white/80 bg-slate-900 block"
        >
          <img
            src={optimizeMediaUrl(project.featuredImage, { width: 1600 })}
            alt={project.title}
            className="w-full h-full object-cover img-zoom"
          />
          <span className="absolute bottom-5 right-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-950/75 text-white text-xs font-semibold backdrop-blur-md">
            <Maximize2 className="w-3.5 h-3.5" />
            View Full Screen
          </span>
        </button>

        {/* Overview & Services */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 rounded-3xl bg-white border border-slate-200/80 p-8 shadow-card space-y-4">
            <h2 className="font-display font-bold text-2xl text-[var(--color-primary,#0F2347)]">
              Project Overview
            </h2>
            <p className="text-base text-slate-600 leading-relaxed whitespace-pre-line">
              {project.detailedDescription}
            </p>
          </div>

          <div className="lg:col-span-4 rounded-3xl bg-white border border-slate-200/80 p-8 shadow-card space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="font-display font-bold text-lg text-[var(--color-primary,#0F2347)]">
                Solutions Implemented
              </h3>
              <ul className="space-y-3">
                {(project.services || []).map((svc, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#0099FF] shrink-0 mt-0.5" />
                    <span>{svc}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              to="/contact"
              className="btn-primary w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold"
            >
              <span>Request Similar Setup</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Project Photos */}
        {imageItems.length > 1 && (
          <div className="space-y-5">
            <h2 className="font-display font-bold text-2xl text-[var(--color-primary,#0F2347)]">
              Project Gallery
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {imageItems.map((img, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setLightbox({ open: true, items: imageItems, index: idx })}
                  className="group relative aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100 shadow-card"
                >
                  <img
                    src={optimizeMediaUrl(img.url, { width: 900 })}
                    alt={img.title}
                    className="w-full h-full object-cover img-zoom"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Project Videos */}
        {videoItems.length > 0 && (
          <div className="space-y-5">
            <h2 className="font-display font-bold text-2xl text-[var(--color-primary,#0F2347)]">
              Project Videos
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {videoItems.map((vid, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setLightbox({ open: true, items: videoItems, index: idx })}
                  className="group relative aspect-video rounded-3xl overflow-hidden bg-slate-900 shadow-card flex items-center justify-center"
                >
                  <img
                    src={optimizeMediaUrl(project.featuredImage, { width: 900 })}
                    alt={vid.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="relative z-10 inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-white text-[#0F2347] font-semibold text-sm shadow-xl group-hover:bg-[#0099FF] group-hover:text-white transition-colors">
                    <Play className="w-4 h-4 fill-current" />
                    Play Walkthrough Video
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {lightbox.open && (
        <LightboxModal
          items={lightbox.items}
          activeIndex={lightbox.index}
          onClose={() => setLightbox({ open: false, items: [], index: 0 })}
          onNavigate={(idx) => setLightbox((prev) => ({ ...prev, index: idx }))}
        />
      )}
    </div>
  );
}
