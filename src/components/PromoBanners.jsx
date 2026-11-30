import React from 'react';

export default function PromoBanners() {
  const handleImgError = (e, fallback) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = fallback;
  };

  return (
    <section id="promo" className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Promo Poster 1: Deep Crimson Red */}
          <article className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#991B1B] via-[#7F1D1D] to-[#450A0A] text-white p-6 sm:p-7 flex flex-col justify-between min-h-[370px] shadow-xl group">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="font-script text-2xl text-awa-yellow leading-none block">
                  Super Delicious
                </span>
                <h2 className="font-display text-4xl uppercase tracking-tight leading-none mt-1">
                  PAKET HEMAT AWA
                </h2>
                <p className="text-xs text-white/80 mt-1.5">Nasi Hangat + Ayam Crispy Original</p>
              </div>
              <span className="spring-pop-el shrink-0 px-3 py-1.5 rounded-xl bg-awa-yellow text-black font-display font-bold text-sm uppercase tracking-wider shadow-lg -rotate-3">
                BEST SELLER
              </span>
            </div>

            <div className="my-5 relative mx-auto w-44 h-44 rounded-full overflow-hidden border-4 border-awa-yellow/80 shadow-2xl img-shell group-hover:scale-105 transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=600&q=85"
                onError={(e) =>
                  handleImgError(
                    e,
                    'https://placehold.co/600x600/7F1D1D/FACC15?text=Paket+Hemat+AWA'
                  )
                }
                alt="Paket Hemat Nasi + Ayam Crispy AWA"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-white/75 mb-1">
                  Harga Bersahabat
                </p>
                <p className="font-display text-2xl font-bold text-black">
                  <span className="highlight-wipe" style={{ '--hl-color': '#FACC15' }}>
                    MULAI RP 14.000
                  </span>
                </p>
              </div>
              <a
                href="#our-menu"
                className="px-4 py-2 rounded-full bg-white text-awa-darkred hover:bg-awa-yellow hover:text-black font-bold text-xs uppercase tracking-wider transition-colors"
              >
                Pesan Now
              </a>
            </div>
          </article>

          {/* Promo Poster 2: Charcoal Black & Fiery Orange */}
          <article className="relative rounded-2xl overflow-hidden bg-[#141414] text-white p-6 sm:p-7 flex flex-col justify-between min-h-[370px] shadow-xl group">
            <div className="absolute -right-12 -bottom-12 w-56 h-56 rounded-full bg-gradient-to-tr from-orange-600 to-amber-400 opacity-90 pointer-events-none" />

            <div className="relative z-10 flex items-start justify-between gap-2">
              <div>
                <span className="font-script text-2xl text-orange-400 leading-none block">
                  Pedas &amp; Lumer
                </span>
                <h2 className="font-display text-4xl uppercase tracking-tight leading-none mt-1">
                  KOCOK &amp; GEPREK
                </h2>
                <p className="text-xs text-white/75 mt-1.5">Sambal Merah/Ijo + Opsi Mozzarella</p>
              </div>
              <span className="spring-pop-el shrink-0 px-3 py-1.5 rounded-xl bg-orange-500 text-white font-display font-bold text-sm uppercase tracking-wider shadow-lg rotate-3">
                PROMO COMBO
              </span>
            </div>

            <div className="relative z-10 my-5 rounded-xl overflow-hidden h-44 border-2 border-white/15 shadow-2xl img-shell group-hover:scale-[1.03] transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=800&q=85"
                onError={(e) =>
                  handleImgError(
                    e,
                    'https://placehold.co/800x500/9A3412/FDE047?text=Kocok+%26+Geprek+AWA'
                  )
                }
                alt="Ayam Kocok Pedas & Geprek Mozza AWA"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="relative z-10 flex items-end justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-white/75 mb-1">
                  Kombo + Es Teh Solo
                </p>
                <p className="font-display text-2xl font-bold text-black">
                  <span className="highlight-wipe" style={{ '--hl-color': '#FB923C' }}>
                    CUMA RP 22.000
                  </span>
                </p>
              </div>
              <a
                href="#karya-rasa"
                className="px-4 py-2 rounded-full bg-black text-white hover:bg-white hover:text-black font-bold text-xs uppercase tracking-wider transition-colors shadow-lg"
              >
                Cek Rasa
              </a>
            </div>
          </article>

          {/* Promo Poster 3: Warm Golden Amber */}
          <article className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-amber-400 via-orange-400 to-amber-500 text-black p-6 sm:p-7 flex flex-col justify-between min-h-[370px] shadow-xl group">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-awa-darkred block">
                  AWA INDONESIA ®
                </span>
                <h2 className="font-display text-4xl uppercase tracking-tight leading-none mt-1 text-white drop-shadow">
                  KEMITRAAN FRIED CHICKEN
                </h2>
              </div>
              <span className="spring-pop-el shrink-0 px-3 py-1.5 rounded-xl bg-awa-darkred text-awa-yellow font-display font-bold text-sm uppercase tracking-wider shadow-lg -rotate-2">
                500+ TARGET
              </span>
            </div>

            <div className="my-5 bg-white/95 backdrop-blur-sm rounded-xl p-4 sm:p-5 shadow-md border border-white">
              <p className="text-xs font-semibold text-gray-500 mb-1.5">
                Peluang Bisnis UMKM Lengkap:
              </p>
              <p className="text-sm font-bold text-gray-900 leading-snug">
                Booth eksklusif, perlengkapan masak, suplai bahan baku &amp; bimbingan manajemen AWA.
              </p>
            </div>

            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-awa-darkred mb-1">
                  Investasi Terjangkau
                </p>
                <p className="font-display text-2xl font-bold text-white">
                  <span className="highlight-wipe" style={{ '--hl-color': '#7F1D1D' }}>
                    MODAL 9 JUTAAN
                  </span>
                </p>
              </div>
              <a
                href="#kemitraan"
                className="px-4 py-2 rounded-full bg-black text-white hover:bg-awa-darkred font-bold text-xs uppercase tracking-wider transition-colors shadow-lg"
              >
                Daftar Mitra
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
