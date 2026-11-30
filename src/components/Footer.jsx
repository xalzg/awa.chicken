import React from 'react';
import AwaLogo from './AwaLogo.jsx';
import { WA_PHONE, IG_URL, YT_URL } from '../data/awaData.js';

export default function Footer() {
  return (
    <footer id="kemitraan" className="bg-[#111111] text-white pt-16 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Kemitraan Banner Box */}
        <div className="rounded-3xl bg-gradient-to-r from-awa-darkred via-awa-red to-orange-600 p-7 sm:p-10 mb-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-2xl">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-black/30 text-awa-yellow text-xs font-bold uppercase tracking-widest mb-3">
              Peluang Usaha UMKM · AWA Indonesia ®
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase leading-none">
              GABUNG KEMITRAAN AWA FRIED CHICKEN
            </h2>
            <p className="text-white/90 text-sm sm:text-base mt-3 leading-relaxed">
              Modal mulai{' '}
              <span
                className="highlight-wipe font-bold text-black"
                style={{ '--hl-color': '#FACC15' }}
              >
                9 Jutaan
              </span>{' '}
              sudah dapat booth, perlengkapan lengkap, SOP masak kriuk, dan suplai bahan baku resmi
              AWA.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(
                'Halo AWA Indonesia! Saya ingin konsultasi Kemitraan AWA Fried Chicken.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-full bg-white text-black hover:bg-awa-yellow font-bold text-sm uppercase tracking-wider transition-colors shadow-xl"
            >
              Hubungi Sales Kemitraan
            </a>
            <a
              href={IG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-full bg-black/35 hover:bg-black/60 border border-white/25 text-white font-bold text-sm uppercase tracking-wider transition-colors"
            >
              @awa.chicken_official
            </a>
          </div>
        </div>

        {/* Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-white/10 text-sm">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-11 h-11 rounded-full bg-[#E11D1D] ring-2 ring-awa-yellow/60 overflow-hidden inline-flex items-center justify-center shrink-0">
                <AwaLogo showSubLabel={false} />
              </span>
              <span className="text-2xl tracking-tight">
                <span className="font-light">awa</span>
                <strong className="font-extrabold text-awa-yellow">chicken</strong>
              </span>
              <span className="px-2 py-0.5 rounded bg-awa-yellow text-black text-[10px] font-extrabold uppercase">
                HALAL
              </span>
            </div>
            <p className="text-white/65 max-w-md leading-relaxed">
              Brand Fried Chicken &amp; Kemitraan UMKM Indonesia dengan cita rasa renyah, gurih
              meresap, dan harga terjangkau untuk semua kalangan.
            </p>
            <p className="text-xs text-white/45 mt-4">
              Hadir di: Tangerang (Daraham, Cisoka, Kutabumi) · Serang, Banten · Banjarmasin &amp;
              Martapura (Kalsel) · Makassar &amp; sekitarnya.
            </p>
          </div>

          <div>
            <h3 className="font-display text-lg uppercase tracking-wider text-awa-yellow mb-3">
              Navigasi
            </h3>
            <ul className="space-y-2 text-white/70">
              <li>
                <a href="#promo" className="hover:text-white transition-colors">
                  Promo Spesial
                </a>
              </li>
              <li>
                <a href="#keunggulan" className="hover:text-white transition-colors">
                  Keunggulan AWA
                </a>
              </li>
              <li>
                <a href="#karya-rasa" className="hover:text-white transition-colors">
                  Karya Rasa
                </a>
              </li>
              <li>
                <a href="#our-menu" className="hover:text-white transition-colors">
                  Daftar Menu
                </a>
              </li>
              <li>
                <a href="#blog" className="hover:text-white transition-colors">
                  Blog &amp; Update IG
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg uppercase tracking-wider text-awa-yellow mb-3">
              Kanal Resmi
            </h3>
            <ul className="space-y-2 text-white/70">
              <li>
                <a
                  href={IG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-awa-yellow transition-colors"
                >
                  Instagram: @awa.chicken_official
                </a>
              </li>
              <li>
                <a
                  href={YT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-awa-yellow transition-colors"
                >
                  YouTube: AWA CHICKEN OFFICIAL
                </a>
              </li>
              <li>
                <span className="text-white/50">Order: GoFood &amp; GrabFood</span>
              </li>
              <li>
                <span className="text-white/50">Jam Buka: 09:00 – 22:00 WIB</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/45">
          <p>
            &copy; 2026 AWA Fried Chicken Indonesia. Built with React.js, Tailwind CSS &amp; GSAP
            ScrollTrigger.
          </p>
          <p>
            Mendukung <code className="text-white/70">prefers-reduced-motion</code> &amp;
            Mobile-First Smooth Scroll.
          </p>
        </div>
      </div>
    </footer>
  );
}
