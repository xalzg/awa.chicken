import React from 'react';
import { galleryRows, IG_URL } from '../data/awaData.js';

export default function GallerySection({ onOpenLightbox }) {
  const handleImgError = (e, fallback) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = fallback;
  };

  return (
    <section id="galeri" className="py-14 sm:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* IG Handle Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-awa-red">
              Official Instagram Feed
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-black">
              @awa.chicken_official
            </h2>
          </div>
          <a
            href={IG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:opacity-95 transition-opacity w-fit"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            Follow Instagram
          </a>
        </div>

        {/* Exact Template179 Grid Rhythm: Wide -> Wide -> 2-Col -> 2-Col -> Wide */}
        <div className="space-y-3 sm:space-y-4">
          {galleryRows.map((row, rowIdx) => {
            if (row.type === 'wide') {
              const { item } = row;
              return (
                <button
                  key={rowIdx}
                  type="button"
                  onClick={() => onOpenLightbox(item.fullImg, item.caption)}
                  className={`gallery-item block w-full ${row.heightClass} rounded-xl overflow-hidden relative group img-shell text-left`}
                >
                  <img
                    src={item.thumbImg}
                    onError={(e) => handleImgError(e, item.fallback)}
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-colors flex items-end p-4">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity text-white text-xs font-semibold">
                      {item.hoverLabel}
                    </span>
                  </div>
                </button>
              );
            }

            return (
              <div key={rowIdx} className="grid grid-cols-2 gap-3 sm:gap-4">
                {row.items.map((item) => (
                  <button
                    key={item.alt}
                    type="button"
                    onClick={() => onOpenLightbox(item.fullImg, item.caption)}
                    className="gallery-item block w-full aspect-square rounded-xl overflow-hidden relative group img-shell text-left"
                  >
                    <img
                      src={item.thumbImg}
                      onError={(e) => handleImgError(e, item.fallback)}
                      alt={item.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-colors flex items-end p-3">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity text-white text-xs font-semibold">
                        {item.hoverLabel}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
