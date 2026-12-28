import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import { optimizeMediaUrl } from '../lib/cloudinary';

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  { threshold: 0.0, label: '01 · Conventional Space' },
  { threshold: 0.28, label: '02 · Acoustic Architecture' },
  { threshold: 0.56, label: '03 · Tiered Theatre Seating' },
  { threshold: 0.82, label: '04 · AimSoft Edu Theatre' },
];

export default function ScrollHero({ hero }) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const listener = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', listener);
    return () => mq.removeEventListener?.('change', listener);
  }, []);

  useEffect(() => {
    if (!hero?.visible || reducedMotion) return;

    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    let targetTime = 0;
    let rafId = null;
    let isMounted = true;

    const primeVideo = () => {
      try {
        video.pause();
        video.currentTime = 0;
        setVideoReady(true);
      } catch {
        // Ignore seek before metadata
      }
    };

    if (video.readyState >= 1) {
      primeVideo();
    } else {
      video.addEventListener('loadedmetadata', primeVideo, { once: true });
    }

    // Smoothly lerp video.currentTime toward scroll-driven targetTime
    const renderLoop = () => {
      if (!isMounted) return;
      if (video.readyState >= 2 && video.duration) {
        const diff = targetTime - video.currentTime;
        if (Math.abs(diff) > 0.012) {
          video.currentTime = Math.max(
            0,
            Math.min(video.duration - 0.04, video.currentTime + diff * 0.22)
          );
        }
      }
      rafId = requestAnimationFrame(renderLoop);
    };
    rafId = requestAnimationFrame(renderLoop);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=240%',
        pin: true,
        scrub: 0.4,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          setProgress(p);
          if (video.duration) {
            targetTime = p * (video.duration - 0.04);
          }
        },
      });
    }, section);

    return () => {
      isMounted = false;
      if (rafId) cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [hero?.visible, hero?.videoUrl, reducedMotion]);

  if (!hero?.visible) return null;

  const alignClass =
    hero.textAlignment === 'center'
      ? 'items-center text-center mx-auto'
      : hero.textAlignment === 'right'
      ? 'items-end text-right ml-auto'
      : 'items-start text-left';

  const activeStageIndex = STAGES.reduce(
    (acc, stage, idx) => (progress >= stage.threshold ? idx : acc),
    0
  );

  const videoSrc = optimizeMediaUrl(hero.videoUrl || './assets/hero-video.mp4', {
    resourceType: 'video',
  });

  const renderActionBtn = (text, link, variant) => {
    if (!text) return null;
    const isExternal = /^(https?:|tel:|mailto:)/.test(link || '');
    const className =
      variant === 'primary'
        ? 'btn-primary inline-flex items-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold shadow-glow'
        : 'inline-flex items-center gap-2 px-7 py-3.5 text-sm sm:text-base font-semibold rounded-[var(--btn-radius,9999px)] border border-white/40 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-all';

    if (isExternal) {
      return (
        <a href={link} className={className}>
          <span>{text}</span>
          {variant === 'primary' && <ArrowRight className="w-4 h-4" />}
        </a>
      );
    }
    return (
      <Link to={link || '/contact'} className={className}>
        <span>{text}</span>
        {variant === 'primary' && <ArrowRight className="w-4 h-4" />}
      </Link>
    );
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen min-h-[620px] overflow-hidden bg-[#09152B]"
      aria-label="AimSoft Edu Theatre Hero"
    >
      {/* Scroll-controlled HTML5 Video (or reduced-motion poster fallback) */}
      {reducedMotion ? (
        <img
          src={hero.posterUrl || './assets/hero-poster.jpg'}
          alt={hero.heading || 'AimSoft Edu Theatre'}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <video
          ref={videoRef}
          src={videoSrc}
          poster={hero.posterUrl || './assets/hero-poster.jpg'}
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover will-change-transform"
        />
      )}

      {/* Configurable Gradient Overlay */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          backgroundColor: hero.overlayColor || '#09152B',
          opacity: hero.overlayOpacity ?? 0.42,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(9,21,43,0.45) 0%, rgba(9,21,43,0.12) 45%, rgba(9,21,43,0.78) 100%)',
        }}
      />

      {/* Hero Foreground Content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-14 sm:pb-20 pt-28">
        <div
          className={`flex flex-col max-w-3xl gap-5 ${alignClass}`}
          style={{ color: hero.textColor || '#FFFFFF' }}
        >
          {hero.badge && (
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs sm:text-sm font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              {hero.badge}
            </span>
          )}

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight drop-shadow-sm">
            {hero.heading}
          </h1>

          {hero.subheading && (
            <p className="text-base sm:text-xl font-medium opacity-95 max-w-2xl">
              {hero.subheading}
            </p>
          )}

          {hero.description && (
            <p className="text-sm sm:text-base opacity-80 max-w-xl leading-relaxed hidden sm:block">
              {hero.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            {renderActionBtn(hero.primaryButtonText, hero.primaryButtonLink, 'primary')}
            {renderActionBtn(hero.secondaryButtonText, hero.secondaryButtonLink, 'secondary')}
          </div>
        </div>

        {/* Bottom Scroll-Sync Transformation Indicator */}
        {!reducedMotion && (
          <div className="mt-8 sm:mt-10 pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white/85">
            <div className="flex flex-wrap items-center gap-2">
              {STAGES.map((stage, idx) => (
                <span
                  key={stage.label}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all duration-300 ${
                    idx === activeStageIndex
                      ? 'bg-[#0099FF] text-white shadow-glow'
                      : idx < activeStageIndex
                      ? 'bg-white/20 text-white'
                      : 'bg-white/5 text-white/50'
                  }`}
                >
                  {stage.label}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <div className="w-32 sm:w-44 h-1.5 rounded-full bg-white/20 overflow-hidden">
                <div
                  className="h-full bg-[#38BDF8] rounded-full transition-all duration-75"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-white/80 shrink-0">
                {videoReady ? 'Scroll to explore' : 'Loading theatre...'}
                <ChevronDown className="w-4 h-4 animate-bounce" />
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
