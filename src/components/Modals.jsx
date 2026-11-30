import React, { useState, useEffect } from 'react';
import {
  WA_PHONE,
  IG_URL,
  YT_URL,
  YT_EMBED_URL,
  blogArticles,
} from '../data/awaData.js';

export function OrderModal({ orderItem, onClose }) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (orderItem) {
      setQty(1);
    }
  }, [orderItem]);

  if (!orderItem) return null;

  const safeQty = Math.max(1, parseInt(qty, 10) || 1);
  const waMessage = `Halo AWA Fried Chicken! Saya ingin memesan:\n• Menu: ${orderItem.name}\n• Jumlah: ${safeQty} porsi\n• Estimasi Harga: ${orderItem.price}`;
  const waHref = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(waMessage)}`;

  return (
    <div
      id="orderModal"
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl relative"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold"
        >
          &times;
        </button>
        <span className="text-xs font-bold uppercase tracking-widest text-awa-red">
          Pesan Cepat AWA
        </span>
        <h3 className="font-display text-2xl font-bold uppercase text-black mt-1">
          {orderItem.name}
        </h3>
        <p className="text-sm font-bold text-awa-gold mt-1">{orderItem.price}</p>
        <p className="text-xs text-gray-500 mt-3 leading-relaxed">
          Pilih jumlah porsi untuk lanjut pesan langsung via WhatsApp outlet AWA Fried Chicken
          terdekat:
        </p>
        <div className="mt-4 flex items-center gap-3">
          <label htmlFor="orderQty" className="text-xs font-bold text-gray-700">
            Jumlah Porsi:
          </label>
          <input
            id="orderQty"
            type="number"
            min="1"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            className="w-20 px-3 py-1.5 rounded-lg border border-gray-300 text-sm font-bold text-center"
          />
        </div>
        <div className="mt-5 flex flex-col gap-2.5">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 rounded-full bg-awa-wa hover:bg-[#1fb857] text-white font-bold text-sm text-center transition-colors shadow"
          >
            Lanjut Pesan via WhatsApp
          </a>
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs uppercase"
          >
            Batal
          </button>
        </div>
      </div>
    </div>
  );
}

export function VideoModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      id="videoModal"
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#141414] border border-white/15 rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative text-white"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <span className="font-display uppercase tracking-wider text-sm text-awa-yellow">
            AWA CHICKEN OFFICIAL · Video Story
          </span>
          <button
            type="button"
            onClick={onClose}
            className="text-white/70 hover:text-white text-2xl leading-none"
          >
            &times;
          </button>
        </div>
        <div className="aspect-video bg-black relative">
          <iframe
            className="w-full h-full"
            src={YT_EMBED_URL}
            title="AWA Fried Chicken Indonesia"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div className="p-4 text-xs text-white/70 flex items-center justify-between">
          <span>Tonton video lainnya di YouTube AWA CHICKEN OFFICIAL</span>
          <a
            href={YT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-awa-yellow font-bold hover:underline"
          >
            Buka Channel →
          </a>
        </div>
      </div>
    </div>
  );
}

export function BlogModal({ articleIndex, onClose }) {
  if (articleIndex === null || articleIndex === undefined) return null;
  const article = blogArticles[articleIndex] || blogArticles[0];

  return (
    <div
      id="blogModal"
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative max-h-[85vh] overflow-y-auto"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-bold"
        >
          &times;
        </button>
        <span className="text-xs font-bold uppercase tracking-widest text-awa-red">
          {article.tag}
        </span>
        <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-black mt-1 leading-tight">
          {article.title}
        </h3>
        <div className="text-sm text-gray-600 mt-4 leading-relaxed space-y-3">
          {article.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center">
          <a
            href={IG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-awa-red hover:underline"
          >
            Lihat Postingan di @awa.chicken_official →
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-full bg-black text-white text-xs font-bold"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}

export function LightboxModal({ lightboxData, onClose }) {
  if (!lightboxData) return null;

  return (
    <div
      id="lightboxModal"
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
    >
      <div className="max-w-3xl w-full text-center" onClick={(e) => e.stopPropagation()}>
        <img
          src={lightboxData.src}
          alt="Preview Galeri AWA"
          className="max-h-[72vh] mx-auto rounded-2xl shadow-2xl object-contain"
        />
        <p className="text-white/90 text-sm mt-4 max-w-xl mx-auto">{lightboxData.caption}</p>
        <button
          type="button"
          onClick={onClose}
          className="mt-4 px-5 py-2 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-bold uppercase tracking-wider"
        >
          Tutup
        </button>
      </div>
    </div>
  );
}
