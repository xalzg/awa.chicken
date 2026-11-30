import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { i18nDict, pinSteps } from './data/awaData.js';
import Navbar from './components/Navbar.jsx';
import { LanguagePill, WhatsAppWidget } from './components/FloatingWidgets.jsx';
import HeroSection from './components/HeroSection.jsx';
import PromoBanners from './components/PromoBanners.jsx';
import PinnedFeatures from './components/PinnedFeatures.jsx';
import HorizontalSignature from './components/HorizontalSignature.jsx';
import MenuCatalog from './components/MenuCatalog.jsx';
import VideoBanner from './components/VideoBanner.jsx';
import BlogSection from './components/BlogSection.jsx';
import GallerySection from './components/GallerySection.jsx';
import Footer from './components/Footer.jsx';
import { OrderModal, VideoModal, BlogModal, LightboxModal } from './components/Modals.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [lang, setLang] = useState('id');
  const [isReducedMotion, setIsReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [currentPinStep, setCurrentPinStep] = useState(0);

  // Interactive modal states
  const [orderItem, setOrderItem] = useState(null);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [blogModalIndex, setBlogModalIndex] = useState(null);
  const [lightboxData, setLightboxData] = useState(null);

  const rootRef = useRef(null);
  const pinTriggerRef = useRef(null);

  const t = i18nDict[lang] || i18nDict.id;

  // Sync <html lang="..."> & refresh ScrollTrigger on language switch
  useEffect(() => {
    document.documentElement.lang = lang;
    if (!isReducedMotion) {
      const timer = setTimeout(() => ScrollTrigger.refresh(), 60);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [lang, isReducedMotion]);

  // Listen to OS prefers-reduced-motion changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e) => setIsReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Close any open modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOrderItem(null);
        setVideoModalOpen(false);
        setBlogModalIndex(null);
        setLightboxData(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // GSAP ScrollTrigger Engine (Parallax, Pinned Section, Horizontal Scroll + 7 Text FX)
  useLayoutEffect(() => {
    document.body.classList.toggle('reduced-motion', isReducedMotion);
    pinTriggerRef.current = null;

    if (isReducedMotion) {
      document.querySelectorAll('.highlight-wipe').forEach((el) => el.classList.add('is-wiped'));
      return undefined;
    }

    document.querySelectorAll('.highlight-wipe').forEach((el) => el.classList.remove('is-wiped'));
    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      const isMobile = window.innerWidth < 768;

      // A. 1. PARALLAX IN HERO
      gsap.to('#heroBgParallax', {
        yPercent: isMobile ? 12 : 18,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('#heroTextParallax', {
        yPercent: isMobile ? -10 : -16,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      if (!isMobile) {
        gsap.to('#heroFgParallax', {
          yPercent: -42,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // B. HERO OPENING TEXT FX (#7 Mask Reveal + #9 Tracking)
      gsap.from('#heroTitle .mask-line-inner', {
        yPercent: 105,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.utils.toArray('.tracking-el').forEach((el) => {
        gsap.fromTo(
          el,
          { letterSpacing: '0.02em', opacity: 0.5 },
          {
            letterSpacing: '0.16em',
            opacity: 1,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      // C. TEXT FX: #3 Spring Pop, #6 Highlighter Wipe, #5 Blur-in, #8 Letter Wave, #4 Counting
      gsap.utils.toArray('.spring-pop-el').forEach((badge) => {
        gsap.from(badge, {
          scale: 0.35,
          opacity: 0,
          duration: 0.75,
          ease: 'back.out(2.1)',
          scrollTrigger: {
            trigger: badge,
            start: 'top 88%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('.highlight-wipe').forEach((hl) => {
        ScrollTrigger.create({
          trigger: hl,
          start: 'top 88%',
          once: true,
          onEnter: () => hl.classList.add('is-wiped'),
        });
      });

      gsap.utils.toArray('.blur-in-el').forEach((el) => {
        gsap.fromTo(
          el,
          { filter: 'blur(8px)', opacity: 0, y: 14 },
          {
            filter: 'blur(0px)',
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      gsap.from('#waveScript .wave-char', {
        y: 14,
        opacity: 0,
        duration: 0.55,
        stagger: 0.03,
        ease: 'sine.out',
        scrollTrigger: {
          trigger: '#waveScript',
          start: 'top 88%',
          once: true,
        },
      });

      gsap.utils.toArray('.count-num').forEach((el) => {
        const target = parseFloat(el.dataset.target);
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const suffix = el.dataset.suffix || '';
        const obj = { val: 0 };
        ScrollTrigger.create({
          trigger: el,
          start: 'top 92%',
          once: true,
          onEnter: () => {
            gsap.to(obj, {
              val: target,
              duration: 1.4,
              ease: 'power2.out',
              onUpdate: () => {
                el.textContent = obj.val.toFixed(decimals) + suffix;
              },
            });
          },
        });
      });

      // D. 2. PINNED SECTION (#keunggulan)
      const pinStage = document.getElementById('pin-stage-animated');
      if (pinStage) {
        pinTriggerRef.current = ScrollTrigger.create({
          trigger: pinStage,
          start: 'top top',
          end: () => `+=${window.innerHeight * (isMobile ? 2.1 : 2.6)}`,
          pin: true,
          scrub: 0.4,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            const bar = document.getElementById('pinProgressBar');
            if (bar) bar.style.width = `${Math.max(25, p * 100)}%`;

            const stepIndex = Math.min(
              pinSteps.length - 1,
              Math.floor(p * pinSteps.length)
            );
            setCurrentPinStep((prev) => (prev === stepIndex ? prev : stepIndex));
          },
        });
      }

      // E. 3. HORIZONTAL SCROLL (#karya-rasa)
      const horizTrack = document.getElementById('horizontal-track');
      const horizWrapper = document.getElementById('horizontal-pin-wrapper');

      if (horizTrack && horizWrapper) {
        const getScrollAmount = () => {
          const amount =
            horizTrack.scrollWidth - window.innerWidth + (window.innerWidth < 640 ? 24 : 64);
          return Math.max(0, amount);
        };

        gsap.to(horizTrack, {
          x: () => -getScrollAmount(),
          ease: 'none',
          scrollTrigger: {
            trigger: horizWrapper,
            start: 'top top',
            end: () => `+=${getScrollAmount() * 1.05}`,
            pin: true,
            scrub: 0.65,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              const bar = document.getElementById('horizProgressBar');
              if (bar) bar.style.width = `${self.progress * 100}%`;
            },
          },
        });
      }

      // F. Subtle gallery fade-in
      gsap.from('.gallery-item', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#galeri',
          start: 'top 82%',
          once: true,
        },
      });
    }, rootRef);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
      pinTriggerRef.current = null;
    };
  }, [isReducedMotion]);

  const handleSelectPinStep = useCallback(
    (idx) => {
      if (pinTriggerRef.current && !isReducedMotion) {
        const st = pinTriggerRef.current;
        const progress = idx / (pinSteps.length - 1);
        const targetY = st.start + (st.end - st.start) * Math.min(0.98, progress);
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      } else {
        setCurrentPinStep(idx);
        const bar = document.getElementById('pinProgressBar');
        if (bar) bar.style.width = `${((idx + 1) / pinSteps.length) * 100}%`;
      }
    },
    [isReducedMotion]
  );

  const handleToggleMotion = useCallback(() => {
    setIsReducedMotion((prev) => !prev);
  }, []);

  const handleOpenOrderModal = useCallback((name, price) => {
    setOrderItem({ name, price });
  }, []);

  const handleOpenLightbox = useCallback((src, caption) => {
    setLightboxData({ src, caption });
  }, []);

  return (
    <div ref={rootRef}>
      <Navbar
        t={t}
        isReducedMotion={isReducedMotion}
        onToggleMotion={handleToggleMotion}
      />

      <LanguagePill lang={lang} onChangeLang={setLang} />
      <WhatsAppWidget />

      <main>
        <HeroSection t={t} isReducedMotion={isReducedMotion} />
        <PromoBanners />
        <PinnedFeatures
          t={t}
          currentPinStep={currentPinStep}
          onSelectPinStep={handleSelectPinStep}
        />
        <HorizontalSignature t={t} onOpenOrderModal={handleOpenOrderModal} />
        <MenuCatalog
          t={t}
          isReducedMotion={isReducedMotion}
          onOpenOrderModal={handleOpenOrderModal}
        />
        <VideoBanner onOpenVideoModal={() => setVideoModalOpen(true)} />
        <BlogSection t={t} onOpenBlogModal={setBlogModalIndex} />
        <GallerySection onOpenLightbox={handleOpenLightbox} />
      </main>

      <Footer />

      {/* Interactive Modals */}
      <OrderModal orderItem={orderItem} onClose={() => setOrderItem(null)} />
      <VideoModal isOpen={videoModalOpen} onClose={() => setVideoModalOpen(false)} />
      <BlogModal articleIndex={blogModalIndex} onClose={() => setBlogModalIndex(null)} />
      <LightboxModal lightboxData={lightboxData} onClose={() => setLightboxData(null)} />
    </div>
  );
}
