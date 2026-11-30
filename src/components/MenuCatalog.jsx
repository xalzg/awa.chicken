import React, { useState, useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { menuCategories, menuItems } from '../data/awaData.js';

export default function MenuCatalog({ t, isReducedMotion, onOpenOrderModal }) {
  const [activeCat, setActiveCat] = useState('all');
  const [showAll, setShowAll] = useState(false);

  const filtered =
    activeCat === 'all' ? menuItems : menuItems.filter((item) => item.cat === activeCat);
  const visible = showAll ? filtered : filtered.slice(0, 4);

  useEffect(() => {
    if (!isReducedMotion) {
      const timer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 80);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [activeCat, showAll, isReducedMotion]);

  const handleSelectCat = (catId) => {
    setActiveCat(catId);
    setShowAll(false);
  };

  const handleImgError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = 'https://placehold.co/600x600/7F1D1D/FACC15?text=AWA+Fried+Chicken';
  };

  return (
    <section id="our-menu" className="py-16 sm:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <p className="font-script text-3xl sm:text-4xl text-awa-darkred font-bold leading-none mb-1">
            Tasty and Tender
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-black tracking-tight">
            {t.menu_title}
          </h2>
          <p className="blur-in-el text-gray-500 text-sm sm:text-base mt-3 leading-relaxed">
            {t.menu_desc}
          </p>

          {/* Clean Filter Pills */}
          <div className="mt-6 flex flex-wrap justify-center gap-2" role="tablist">
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCat === cat.id}
                onClick={() => handleSelectCat(cat.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors ${
                  activeCat === cat.id
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Cards Grid */}
        <div id="menuGrid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {visible.map((item) => (
            <article
              key={item.name}
              className="group cursor-pointer text-center"
              onClick={() => onOpenOrderModal(item.name, item.price)}
            >
              <div className="aspect-square rounded-2xl overflow-hidden img-shell shadow-sm border border-black/5 mb-4 relative">
                <img
                  src={item.img}
                  onError={handleImgError}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white/95 text-black font-bold text-xs shadow-md whitespace-nowrap">
                  {item.price}
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold text-gray-900 group-hover:text-awa-red transition-colors">
                {item.name}
              </h3>
            </article>
          ))}
        </div>

        {/* Black Pill CTA Button */}
        {filtered.length > 4 && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex px-9 py-3.5 rounded-full bg-black hover:bg-awa-red text-white font-display text-lg tracking-wide transition-colors shadow-lg"
            >
              <span>{showAll ? t.btn_show_less : t.btn_see_all}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
