import React, { useState, useRef } from 'react';
import { blogArticles } from '../data/awaData.js';

export default function BlogSection({ t, onOpenBlogModal }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const touchStartX = useRef(0);

  const goToSlide = (idx) => {
    setCurrentSlide((idx + blogArticles.length) % blogArticles.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      goToSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
    }
  };

  const handleImgError = (e, fallback) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = fallback;
  };

  return (
    <section id="blog" className="py-16 sm:py-24 bg-[#F9F9F9]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-black tracking-tight">
            {t.blog_title}
          </h2>
          <p className="blur-in-el text-gray-500 text-sm sm:text-base mt-3 leading-relaxed">
            {t.blog_desc}
          </p>
        </div>

        {/* Blog Carousel Viewport */}
        <div className="overflow-hidden rounded-2xl">
          <div
            id="blogTrack"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            className="flex transition-transform duration-500 ease-out"
          >
            {blogArticles.map((article, idx) => (
              <article
                key={article.title}
                className="w-full shrink-0 bg-white rounded-2xl overflow-hidden shadow-sm border border-black/5"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 items-center">
                  <div className="aspect-[4/3] md:aspect-auto md:h-full min-h-[240px] img-shell overflow-hidden">
                    <img
                      src={article.img}
                      onError={(e) => handleImgError(e, article.fallback)}
                      alt={article.alt}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6 sm:p-8">
                    <span className="text-xs font-bold uppercase tracking-wider text-awa-red">
                      {article.tag}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2 leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-gray-500 text-sm sm:text-base mt-3 leading-relaxed">
                      {article.excerpt}
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenBlogModal(idx)}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-black hover:text-awa-red transition-colors"
                    >
                      Baca Selengkapnya →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Template179 Yellow Pill + Grey Dots Blog Pagination */}
        <div
          className="mt-8 flex items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Blog Slides"
        >
          {blogArticles.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => goToSlide(idx)}
              aria-label={`Artikel ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                idx === currentSlide
                  ? 'w-8 bg-awa-gold'
                  : 'w-2.5 bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
