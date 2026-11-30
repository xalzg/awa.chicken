import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { heroSlidesData, morphPhrases } from '../data/awaData.js';

export default function HeroSection({ t, isReducedMotion }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [morphIndex, setMorphIndex] = useState(0);
  const [isMorphing, setIsMorphing] = useState(false);
  const titleRef = useRef(null);
  const isFirstRender = useRef(true);

  // Auto-play hero slides when motion is enabled
  useEffect(() => {
    if (isReducedMotion) return undefined;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlidesData.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isReducedMotion, currentSlide]);

  // Subtle Mask Reveal re-trigger on slide change
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (isReducedMotion || !titleRef.current) return;
    const lines = titleRef.current.querySelectorAll('.mask-line-inner');
    gsap.fromTo(
      lines,
      { yPercent: 100, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.65, stagger: 0.08, ease: 'power3.out', overwrite: 'auto' }
    );
  }, [currentSlide, isReducedMotion]);

  // Text Morph cycle (#2)
  useEffect(() => {
    if (isReducedMotion) {
      setIsMorphing(false);
      return undefined;
    }
    let timeoutId = null;
    const intervalId = setInterval(() => {
      setIsMorphing(true);
      timeoutId = setTimeout(() => {
        setMorphIndex((prev) => (prev + 1) % morphPhrases.length);
        setIsMorphing(false);
      }, 320);
    }, 2800);

    return () => {
      clearInterval(intervalId);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [isReducedMotion]);

  const activeData = heroSlidesData[currentSlide];

  const handleImgError = (e, fallback) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = fallback;
  };

  return (
    <section
      id="hero"
      className="relative h-[100svh] min-h-[600px] max-h-[960px] w-full overflow-hidden bg-[#121212] text-white"
    >
      {/* Background Layer (Moves SLOWER on Scroll -> Parallax Layer 1) */}
      <div id="heroBgParallax" className="absolute inset-0 scale-110 will-change-transform">
        {heroSlidesData.map((slide, idx) => (
          <div
            key={slide.alt}
            className={`hero-slide img-shell ${idx === currentSlide ? 'active' : ''}`}
            data-slide={idx}
          >
            <img
              src={slide.img}
              onError={(e) => handleImgError(e, slide.fallback)}
              alt={slide.alt}
              className={slide.imgClass}
            />
            <div className={slide.overlayClass} />
          </div>
        ))}
      </div>

      {/* Foreground Content Layer (Moves FASTER than BG on Scroll -> Parallax Layer 2) */}
      <div
        id="heroTextParallax"
        className="relative z-10 h-full max-w-7xl mx-auto px-6 sm:px-10 flex flex-col justify-center will-change-transform"
      >
        <div className="max-w-2xl pt-10 pl-4 sm:pl-0">
          {/* 9. Tracking Effect Eyebrow */}
          <p
            id="heroSubtitle"
            className="tracking-el text-xs sm:text-sm font-medium text-white/90 uppercase tracking-[0.08em] mb-3 flex items-center gap-2"
          >
            <span className="w-6 h-[2px] bg-awa-yellow inline-block" />
            <span>{activeData.sub}</span>
          </p>

          {/* 7. Mask Reveal Giant Condensed Headline */}
          <h1
            id="heroTitle"
            ref={titleRef}
            className="font-display font-bold uppercase text-5xl sm:text-7xl lg:text-[5.25rem] tracking-tight text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)]"
          >
            <span className="mask-line">
              <span className="mask-line-inner">{activeData.l1}</span>
            </span>
            <span className="mask-line">
              <span className="mask-line-inner">{activeData.l2}</span>
            </span>
            <span className="mask-line">
              <span className="mask-line-inner text-awa-yellow">{activeData.l3}</span>
            </span>
          </h1>

          {/* 2. Text Morph Dynamic Flavor Line */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-sm sm:text-base font-semibold">
            <span className="text-white/80">{t.hero_morph_prefix}</span>
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-awa-red/90 border border-white/20 text-awa-yellow font-display tracking-wider uppercase text-sm sm:text-base shadow-lg">
              <span className={`morph-word ${isMorphing ? 'is-morphing' : ''}`}>
                {morphPhrases[morphIndex]}
              </span>
            </span>
          </div>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#karya-rasa"
              className="px-6 py-3.5 rounded-full bg-white text-black hover:bg-awa-yellow font-bold text-sm uppercase tracking-wider transition-all shadow-xl flex items-center gap-2"
            >
              <span>{t.hero_cta_menu}</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </a>
            <a
              href="#kemitraan"
              className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold text-sm uppercase tracking-wider transition-all"
            >
              <span>{t.hero_cta_partner}</span>
            </a>
          </div>
        </div>

        {/* Floating Foreground Crispy Card (Moves FASTEST -> Parallax Layer 3) */}
        <div
          id="heroFgParallax"
          className="hidden md:flex absolute right-10 bottom-24 z-20 items-center gap-3.5 bg-black/65 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 pr-5 shadow-2xl will-change-transform"
        >
          <div className="w-16 h-16 rounded-xl overflow-hidden img-shell shrink-0 border border-awa-yellow/40">
            <img
              src="https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=300&q=80"
              onError={(e) =>
                handleImgError(
                  e,
                  'https://placehold.co/300x300/7F1D1D/FACC15?text=AWA+Kocok'
                )
              }
              alt="Ayam Kocok Pedas AWA"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-awa-yellow text-black mb-1">
              Top Pick IG
            </span>
            <p className="font-display text-lg uppercase leading-none text-white">
              Ayam Kocok Pedas
            </p>
            <p className="text-xs text-white/70 mt-1">
              Mulai <strong className="text-awa-yellow">Rp 14.000</strong> · Rating 4.8★
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Slide Dots */}
      <div
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3"
        role="tablist"
        aria-label="Hero Slide Navigation"
      >
        {heroSlidesData.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setCurrentSlide(idx)}
            aria-label={`Slide ${idx + 1}`}
            className={`w-3 h-3 rounded-full border-2 border-white transition-all ${
              idx === currentSlide
                ? 'bg-white scale-110'
                : 'bg-transparent hover:bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
