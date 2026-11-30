import React, { useState } from 'react';
import { WA_PHONE, IG_URL } from '../data/awaData.js';

export function LanguagePill({ lang, onChangeLang }) {
  return (
    <div
      className="fixed left-0 top-[44%] -translate-y-1/2 z-40 bg-white/95 backdrop-blur-md shadow-lg rounded-r-xl border border-l-0 border-black/10 p-1 flex flex-col gap-1 opacity-90 hover:opacity-100 transition-opacity"
      role="group"
      aria-label="Pilih Bahasa"
    >
      <button
        type="button"
        onClick={() => onChangeLang('en')}
        title="English"
        aria-label="Switch to English"
        className={`w-7 h-5 rounded overflow-hidden border-2 transition-all ${
          lang === 'en'
            ? 'border-awa-red opacity-100 shadow-sm'
            : 'border-transparent opacity-60 hover:opacity-100'
        }`}
      >
        <svg viewBox="0 0 32 22" className="w-full h-full object-cover">
          <rect width="32" height="22" fill="#B22234" />
          <path d="M0 3h32M0 7h32M0 11h32M0 15h32M0 19h32" stroke="#FFF" strokeWidth="1.8" />
          <rect width="14" height="12" fill="#3C3B6E" />
        </svg>
      </button>
      <button
        type="button"
        onClick={() => onChangeLang('id')}
        title="Bahasa Indonesia"
        aria-label="Ganti ke Bahasa Indonesia"
        className={`w-7 h-5 rounded overflow-hidden border-2 transition-all ${
          lang === 'id'
            ? 'border-awa-red opacity-100 shadow-sm'
            : 'border-transparent opacity-60 hover:opacity-100'
        }`}
      >
        <svg viewBox="0 0 32 22" className="w-full h-full object-cover">
          <rect width="32" height="11" fill="#CE1126" />
          <rect y="11" width="32" height="11" fill="#FFFFFF" />
        </svg>
      </button>
    </div>
  );
}

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed right-4 bottom-5 sm:right-6 sm:bottom-6 z-40 flex flex-col items-end gap-3">
      {open && (
        <div
          id="waPopup"
          className="w-64 bg-white rounded-2xl shadow-2xl border border-black/10 overflow-hidden text-sm"
        >
          <div className="bg-[#075E54] text-white px-4 py-3 flex items-center justify-between">
            <div>
              <p className="font-bold text-sm leading-tight">AWA Fried Chicken</p>
              <p className="text-[11px] text-emerald-200">@awa.chicken_official · Fast Response</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-white/80 hover:text-white text-lg leading-none"
            >
              &times;
            </button>
          </div>
          <div className="p-3 space-y-2 bg-[#ECE5DD]">
            <a
              href={`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(
                'Halo AWA Fried Chicken! Saya mau pesan menu crispynya.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white hover:bg-emerald-50 p-2.5 rounded-xl shadow-sm transition-colors"
            >
              <p className="font-bold text-gray-900 text-xs">🍗 Pesan Ayam &amp; Paket Hemat</p>
              <p className="text-[11px] text-gray-500">Order langsung / GoFood &amp; GrabFood</p>
            </a>
            <a
              href={`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(
                'Halo Tim AWA Indonesia! Saya tertarik info Kemitraan Modal 9 Jutaan.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white hover:bg-amber-50 p-2.5 rounded-xl shadow-sm transition-colors"
            >
              <p className="font-bold text-gray-900 text-xs">🤝 Info Kemitraan 9 Jutaan</p>
              <p className="text-[11px] text-gray-500">Gabung mitra UMKM AWA Indonesia</p>
            </a>
            <a
              href={IG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white hover:bg-pink-50 p-2.5 rounded-xl shadow-sm transition-colors"
            >
              <p className="font-bold text-gray-900 text-xs">📸 Cek Instagram Resmi</p>
              <p className="text-[11px] text-gray-500">@awa.chicken_official</p>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Chat WhatsApp AWA Fried Chicken"
        className="w-14 h-14 rounded-full bg-awa-wa hover:bg-[#20bd5a] text-white shadow-2xl flex items-center justify-center transition-transform hover:scale-105 active:scale-95 wa-pulse"
      >
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.031 2c-5.516 0-9.998 4.482-9.998 10 0 1.768.46 3.493 1.334 5.012L2 22l5.129-1.345a9.957 9.957 0 004.902 1.287h.004c5.515 0 9.997-4.482 9.997-10s-4.482-9.942-10.001-9.942zm5.822 14.172c-.245.69-1.425 1.318-1.976 1.399-.506.074-1.163.106-1.878-.121-.434-.138-.99-.322-1.701-.63-2.99-1.292-4.942-4.316-5.091-4.515-.148-.199-1.215-1.617-1.215-3.084s.769-2.188 1.041-2.487c.273-.299.596-.374.794-.374s.397.002.571.01c.184.009.43-.07.673.514.248.597.844 2.062.918 2.212.074.149.124.324.025.523-.099.199-.149.324-.298.498-.149.174-.313.389-.447.523-.149.149-.304.311-.131.61.174.299.772 1.273 1.658 2.063 1.139 1.015 2.099 1.329 2.397 1.479.298.149.472.124.646-.075.174-.199.745-.871.944-1.17.199-.299.397-.249.671-.149.273.099 1.737.82 2.035.969.298.149.497.224.571.348.075.125.075.722-.17 1.412z" />
        </svg>
      </button>
    </div>
  );
}
