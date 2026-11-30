import React from 'react';
import { signatureCards } from '../data/awaData.js';

const WAVE_TEXT = 'Tasty and Tender';

export default function HorizontalSignature({ t, onOpenOrderModal }) {
  const handleImgError = (e, fallback) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = fallback;
  };

  return (
    <section id="karya-rasa" className="relative bg-[#FAFAFA] overflow-hidden">
      <div
        id="horizontal-pin-wrapper"
        className="pt-20 pb-12 sm:py-20 flex flex-col justify-center min-h-[92svh]"
      >
        {/* Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-7 sm:mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="text-center md:text-left">
              {/* 8. Letter Wave Script */}
              <p
                id="waveScript"
                aria-label={WAVE_TEXT}
                className="font-script text-3xl sm:text-4xl text-awa-darkred font-bold leading-none mb-1"
              >
                {WAVE_TEXT.split('').map((ch, idx) =>
                  ch === ' ' ? (
                    <span key={idx} className="inline-block w-2" />
                  ) : (
                    <span key={idx} className="wave-char">
                      {ch}
                    </span>
                  )
                )}
              </p>

              {/* 7. Mask Reveal */}
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-black tracking-tight">
                <span className="mask-line">
                  <span className="mask-line-inner">{t.horiz_title}</span>
                </span>
              </h2>

              {/* 5. Blur-in Description */}
              <p className="blur-in-el text-gray-500 text-sm sm:text-base max-w-xl mt-2 mx-auto md:mx-0">
                {t.horiz_desc}
              </p>
            </div>

            <div className="flex items-center justify-center md:justify-end gap-3 text-xs font-bold uppercase tracking-wider text-gray-500">
              <span>Geser Karya Rasa</span>
              <div className="w-28 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div id="horizProgressBar" className="h-full bg-awa-red w-0 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Moving Track */}
        <div id="horizontal-scroll-shell" className="w-full overflow-hidden no-scrollbar">
          <div
            id="horizontal-track"
            className="flex gap-5 sm:gap-7 px-4 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))] w-max will-change-transform"
          >
            {signatureCards.map((card) => (
              <article
                key={card.series}
                className="w-[82vw] sm:w-[360px] lg:w-[400px] shrink-0 bg-white rounded-3xl overflow-hidden shadow-lg border border-black/5 flex flex-col group"
              >
                <div className="relative aspect-[4/3] overflow-hidden img-shell">
                  <img
                    src={card.img}
                    onError={(e) => handleImgError(e, card.fallback)}
                    alt={card.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span
                    className={`absolute top-3.5 left-3.5 px-3 py-1 rounded-full ${card.badgeClass} font-display text-xs font-bold uppercase tracking-wider shadow`}
                  >
                    {card.badge}
                  </span>
                  <span className="absolute bottom-3.5 right-3.5 px-3 py-1 rounded-full bg-black/80 backdrop-blur-sm text-white font-bold text-xs">
                    {card.pricePill}
                  </span>
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-awa-red">
                      {card.series}
                    </p>
                    <h3 className="font-display text-2xl font-bold uppercase text-gray-900 mt-1">
                      {card.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-2 leading-relaxed">{card.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenOrderModal(card.orderName, card.orderPrice)}
                    className="mt-5 w-full py-2.5 rounded-full bg-black hover:bg-awa-red text-white font-bold text-xs uppercase tracking-wider transition-colors"
                  >
                    Pesan Menu Ini
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
