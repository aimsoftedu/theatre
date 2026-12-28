import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown } from 'lucide-react';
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

  // Split heading into words & indexed letters for smooth scroll-driven letter-by-letter reveal
  const headingTokens = useMemo(() => {
    const text = hero?.heading || '';
    const words = text.split(' ');
    let charIndex = 0;
    const mapped = words.map((word) => {
      const letters = Array.from(word).map((ch) => ({ ch, idx: charIndex++ }));
      charIndex++; // account for space
      return letters;
    });
    return { words: mapped, totalChars: Math.max(1, charIndex - 1) };
  }, [hero?.heading]);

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
        ? 'btn-primary inline-flex items-center gap-2 px-7 py-3 text-sm sm:text-base font-semibold shadow-glow'
        : 'inline-flex items-center gap-2 px-7 py-3 text-sm sm:text-base font-semibold rounded-[var(--btn-radius,9999px)] border border-white/70 bg-slate-950/45 backdrop-blur-md text-white hover:bg-slate-950/65 transition-all shadow-lg';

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

  // Reveal range: letters appear progressively from scroll progress 0.02 to 0.85
  const revealWindow = 0.82;
  const overlayOpacity = hero.overlayOpacity ?? 0;

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen min-h-[620px] overflow-hidden bg-slate-950"
      aria-label="AimSoft Edu Theatre Hero"
    >
      {/* Unmasked Full-Clarity Scroll-Controlled HTML5 Video */}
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

      {/* Optional Overlay ONLY if explicitly raised above 0 in Admin Dashboard */}
      {overlayOpacity > 0 && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            backgroundColor: hero.overlayColor || '#09152B',
            opacity: overlayOpacity,
          }}
        />
      )}

      {/* Lower-Third Layout: Scroll-Revealed Heading -> Stage Bar -> Bottom CTA Buttons */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-7 sm:pb-10 pt-24">
        {/* Heading positioned directly above the progress bar (where buttons previously sat) */}
        <div className={`flex flex-col max-w-4xl mb-6 ${alignClass}`}>
          <h1
            className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl leading-[1.1] tracking-tight flex flex-wrap gap-x-[0.28em] gap-y-1"
            style={{
              color: hero.textColor || '#FFFFFF',
              textShadow:
                '0 2px 10px rgba(0, 0, 0, 0.88), 0 4px 24px rgba(0, 0, 0, 0.65), 0 1px 2px rgba(0, 0, 0, 0.95)',
            }}
            aria-label={hero.heading}
          >
            {headingTokens.words.map((wordLetters, wIdx) => (
              <span key={wIdx} className="inline-flex whitespace-nowrap">
                {wordLetters.map(({ ch, idx }) => {
                  const charStart = (idx / headingTokens.totalChars) * revealWindow;
                  const charSpan = Math.max(0.04, (1 / headingTokens.totalChars) * 2.2);
                  const letterProgress = reducedMotion
                    ? 1
                    : Math.max(0, Math.min(1, (progress - charStart) / charSpan));

                  return (
                    <span
                      key={idx}
                      style={{
                        opacity: letterProgress,
                        transform: `translateY(${(1 - letterProgress) * 14}px)`,
                        transition: 'opacity 90ms linear, transform 120ms ease-out',
                      }}
                      className="inline-block will-change-transform"
                    >
                      {ch}
                    </span>
                  );
                })}
              </span>
            ))}
          </h1>
        </div>

        {/* Scroll-Sync Stage Indicator Row */}
        {!reducedMotion && (
          <div className="pt-4 pb-5 border-t border-white/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-white">
            <div className="flex flex-wrap items-center gap-2">
              {STAGES.map((stage, idx) => (
                <span
                  key={stage.label}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md transition-all duration-300 ${
                    idx === activeStageIndex
                      ? 'bg-[#0099FF] text-white shadow-glow'
                      : idx < activeStageIndex
                      ? 'bg-slate-950/55 text-white border border-white/20'
                      : 'bg-slate-950/35 text-white/75 border border-white/15'
                  }`}
                >
                  {stage.label}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <div className="w-32 sm:w-44 h-1.5 rounded-full bg-slate-950/45 backdrop-blur-sm overflow-hidden border border-white/20">
                <div
                  className="h-full bg-[#38BDF8] rounded-full transition-all duration-75"
                  style={{ width: `${Math.round(progress * 100)}%` }}
                />
              </div>
              <span
                className="inline-flex items-center gap-1 text-xs font-semibold text-white shrink-0"
                style={{ textShadow: '0 1px 6px rgba(0,0,0,0.85)' }}
              >
                {videoReady ? 'Scroll to explore' : 'Loading theatre...'}
                <ChevronDown className="w-4 h-4 animate-bounce" />
              </span>
            </div>
          </div>
        )}

        {/* CTA Buttons positioned in the bottom-left green-marked zone */}
        <div className="flex flex-wrap items-center gap-3.5 pt-1">
          {renderActionBtn(hero.primaryButtonText, hero.primaryButtonLink, 'primary')}
          {renderActionBtn(hero.secondaryButtonText, hero.secondaryButtonLink, 'secondary')}
        </div>
      </div>
    </section>
  );
}
