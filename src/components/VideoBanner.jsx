import React from 'react';

export default function VideoBanner({ onOpenVideoModal }) {
  const handleImgError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = 'https://placehold.co/1600x900/18181B/FACC15?text=AWA+Official+Video';
  };

  return (
    <section
      id="video-story"
      onClick={onOpenVideoModal}
      className="relative w-full h-[54vh] min-h-[340px] max-h-[540px] overflow-hidden bg-black group cursor-pointer"
    >
      <img
        src="https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=1600&q=85"
        onError={handleImgError}
        alt="Proses Penggorengan AWA Fried Chicken"
        className="w-full h-full object-cover brightness-[0.55] group-hover:scale-105 transition-transform duration-700"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/40" />

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <button
          type="button"
          aria-label="Putar Video AWA Fried Chicken"
          className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-[3px] border-white/90 bg-black/25 backdrop-blur-sm flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-awa-red/85 group-hover:border-awa-yellow transition-all duration-300 shadow-2xl"
        >
          <svg className="w-8 h-8 sm:w-10 sm:h-10 ml-1" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>
        <p className="mt-4 font-display uppercase tracking-widest text-sm sm:text-base text-white/90">
          Kenikmatan AWA Fried Chicken · Official Reel
        </p>
      </div>
    </section>
  );
}
