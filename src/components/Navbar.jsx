import React, { useState, useEffect } from 'react';
import AwaLogo from './AwaLogo.jsx';
import { IG_URL } from '../data/awaData.js';

export default function Navbar({ t, isReducedMotion, onToggleMotion }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <header
        id="navbar"
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#111111]/95 backdrop-blur-md shadow-lg'
            : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 group"
            aria-label="AWA Fried Chicken Home"
          >
            <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full shadow-lg ring-2 ring-awa-yellow/70 group-hover:scale-105 transition-transform duration-300 overflow-hidden bg-[#E11D1D] shrink-0">
              <AwaLogo showSubLabel={true} />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-white text-xl sm:text-2xl tracking-tight flex items-baseline">
                <span className="font-light">awa</span>
                <span className="font-extrabold text-awa-yellow ml-0.5">chicken</span>
              </span>
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/75 mt-0.5">
                Official Indonesia
              </span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-white/90 tracking-wide">
            <a href="#promo" className="hover:text-awa-yellow transition-colors">
              {t.nav_promo}
            </a>
            <a href="#keunggulan" className="hover:text-awa-yellow transition-colors">
              {t.nav_features}
            </a>
            <a href="#karya-rasa" className="hover:text-awa-yellow transition-colors">
              {t.nav_signature}
            </a>
            <a href="#our-menu" className="hover:text-awa-yellow transition-colors">
              {t.nav_menu}
            </a>
            <a href="#blog" className="hover:text-awa-yellow transition-colors">
              {t.nav_blog}
            </a>
            <a href="#galeri" className="hover:text-awa-yellow transition-colors">
              {t.nav_gallery}
            </a>
            <a
              href="#kemitraan"
              className="px-4 py-2 rounded-full bg-awa-red hover:bg-red-600 text-white text-xs uppercase tracking-wider font-bold transition-colors shadow-lg"
            >
              {t.nav_franchise}
            </a>
          </nav>

          {/* Right Actions: Motion Toggle + Hamburger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onToggleMotion}
              title="Toggle Reduced Motion"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-[11px] font-semibold backdrop-blur-md transition-colors"
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isReducedMotion ? 'bg-amber-400' : 'bg-emerald-400'
                }`}
              />
              <span>{isReducedMotion ? 'Reduced Motion' : 'Motion: ON'}</span>
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Buka Navigasi"
              className="p-2 text-white hover:text-awa-yellow transition-colors lg:hidden"
            >
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        id="mobileDrawer"
        className={`fixed inset-0 z-[60] transition-opacity duration-300 ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          onClick={closeDrawer}
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        />
        <aside
          className={`absolute right-0 top-0 bottom-0 w-72 max-w-[82vw] bg-[#141414] text-white p-6 flex flex-col justify-between transition-transform duration-300 shadow-2xl border-l border-white/10 ${
            drawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <span className="font-display text-xl tracking-wider uppercase text-awa-yellow">
                AWA FRIED CHICKEN
              </span>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Tutup Menu"
                className="p-1.5 text-white/70 hover:text-white"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-3.5 text-base font-semibold">
              <a
                href="#hero"
                onClick={closeDrawer}
                className="py-1.5 hover:text-awa-yellow transition-colors"
              >
                Beranda
              </a>
              <a
                href="#promo"
                onClick={closeDrawer}
                className="py-1.5 hover:text-awa-yellow transition-colors"
              >
                {t.nav_promo}
              </a>
              <a
                href="#keunggulan"
                onClick={closeDrawer}
                className="py-1.5 hover:text-awa-yellow transition-colors"
              >
                {t.nav_features}
              </a>
              <a
                href="#karya-rasa"
                onClick={closeDrawer}
                className="py-1.5 hover:text-awa-yellow transition-colors"
              >
                {t.nav_signature}
              </a>
              <a
                href="#our-menu"
                onClick={closeDrawer}
                className="py-1.5 hover:text-awa-yellow transition-colors"
              >
                {t.nav_menu}
              </a>
              <a
                href="#blog"
                onClick={closeDrawer}
                className="py-1.5 hover:text-awa-yellow transition-colors"
              >
                {t.nav_blog}
              </a>
              <a
                href="#galeri"
                onClick={closeDrawer}
                className="py-1.5 hover:text-awa-yellow transition-colors"
              >
                {t.nav_gallery}
              </a>
              <a
                href="#kemitraan"
                onClick={closeDrawer}
                className="mt-2 py-3 px-4 rounded-xl bg-awa-red text-center font-bold uppercase tracking-wider text-sm"
              >
                Info Kemitraan 9 Jutaan
              </a>
            </nav>
          </div>

          <div className="pt-6 border-t border-white/10 space-y-3">
            <button
              type="button"
              onClick={onToggleMotion}
              className="w-full py-2.5 px-3 rounded-lg bg-white/10 text-xs font-semibold flex items-center justify-between"
            >
              <span>Aksesibilitas Animasi</span>
              <span className={isReducedMotion ? 'text-amber-400' : 'text-emerald-400'}>
                {isReducedMotion ? 'Reduced' : 'Aktif'}
              </span>
            </button>
            <a
              href={IG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-xs text-white/75 hover:text-awa-yellow"
            >
              <span>Instagram: @awa.chicken_official</span>
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
