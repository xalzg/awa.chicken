import React from 'react';
import { pinSteps, pinStats } from '../data/awaData.js';

export default function PinnedFeatures({ t, currentPinStep, onSelectPinStep }) {
  const activeStep = pinSteps[currentPinStep] || pinSteps[0];

  const handleImgError = (e, fallback) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = fallback;
  };

  return (
    <section id="keunggulan" className="relative bg-[#111111] text-white">
      {/* ANIMATED PINNED STAGE (Fits cleanly inside 100svh on mobile & desktop) */}
      <div
        id="pin-stage-animated"
        className="min-h-[100svh] w-full flex flex-col justify-center pt-20 pb-8 sm:py-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto w-full">
          {/* Section Header + Live Step Counter */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4 sm:mb-8 pl-4 sm:pl-0">
            <div>
              <p className="tracking-el text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-awa-yellow mb-1">
                {t.pin_eyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-5xl font-bold uppercase tracking-tight leading-none">
                <span className="mask-line">
                  <span className="mask-line-inner">{t.pin_title}</span>
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span
                id="pinStepCounter"
                className="font-display text-xl sm:text-3xl text-awa-yellow font-bold tracking-wider"
              >
                {`0${currentPinStep + 1} / 0${pinSteps.length}`}
              </span>
              <div className="w-28 sm:w-40 h-1.5 bg-white/15 rounded-full overflow-hidden">
                <div
                  id="pinProgressBar"
                  className="h-full bg-gradient-to-r from-awa-red to-awa-yellow w-1/4 rounded-full transition-[width] duration-150"
                />
              </div>
            </div>
          </div>

          {/* 2-Column Pinned Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-center">
            {/* Visual Frame (Order 1 on mobile -> always visible; Order 2 on desktop) */}
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative w-full h-44 sm:h-64 lg:h-auto lg:aspect-[5/4] rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 shadow-2xl img-shell">
                {pinSteps.map((step, idx) => (
                  <div
                    key={step.visualBadge}
                    className={`pin-visual-card ${idx === currentPinStep ? 'active' : ''}`}
                    data-visual={idx}
                  >
                    <img
                      src={step.img}
                      onError={(e) => handleImgError(e, step.fallback)}
                      alt={step.alt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                      <span
                        className={`px-2.5 py-1 rounded-full ${step.visualBadgeClass} text-[10px] sm:text-xs font-bold uppercase`}
                      >
                        {step.visualBadge}
                      </span>
                      <span className="text-[11px] sm:text-xs font-semibold text-white/85">
                        {step.visualSub}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Left: Feature Steps Content (Swaps cleanly on Scroll) */}
            <div className="lg:col-span-6 order-2 lg:order-1 space-y-3.5 sm:space-y-5">
              {/* Step Selector Pills */}
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {pinSteps.map((step, idx) => (
                  <button
                    key={step.pillLabel}
                    type="button"
                    onClick={() => onSelectPinStep(idx)}
                    className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all ${
                      idx === currentPinStep
                        ? 'bg-awa-yellow text-black'
                        : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    {step.pillLabel}
                  </button>
                ))}
              </div>

              {/* Dynamic Active Copy Card */}
              <div className="bg-[#1B1B1B] border border-white/10 rounded-2xl p-4 sm:p-7 min-h-[168px] sm:min-h-[220px] flex flex-col justify-between shadow-2xl">
                <div>
                  <span className="inline-block text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-awa-yellow mb-1.5">
                    {activeStep.tag}
                  </span>
                  <h3 className="font-display text-xl sm:text-3xl lg:text-4xl font-bold uppercase leading-tight text-white">
                    {activeStep.heading}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm lg:text-base text-white/75 leading-relaxed">
                    {activeStep.desc}
                  </p>
                </div>
                <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between text-[11px] sm:text-xs text-white/60">
                  <span className="font-semibold text-white/90">{activeStep.highlight}</span>
                  <span className="hidden sm:inline text-awa-yellow">Scroll untuk lanjut ↓</span>
                </div>
              </div>

              {/* 4. Counting Numbers Strip */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
                {pinStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white/5 border border-white/10 rounded-xl p-2.5 sm:p-4 text-center"
                  >
                    <p className="font-display text-xl sm:text-3xl font-bold text-awa-yellow">
                      <span
                        className="count-num"
                        data-target={stat.target}
                        data-decimals={stat.decimals}
                        data-suffix={stat.suffix}
                      >
                        {stat.display}
                      </span>
                    </p>
                    <p className="text-[10px] sm:text-xs text-white/70 mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* REDUCED MOTION FALLBACK (Clean Static Grid — shown ONLY when Reduced Motion is active) */}
      <div
        id="pin-stage-fallback"
        className="hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div className="md:col-span-2 mb-4">
          <p className="text-xs font-bold uppercase tracking-widest text-awa-yellow">
            {t.pin_eyebrow}
          </p>
          <h2 className="font-display text-4xl font-bold uppercase mt-1">{t.pin_title}</h2>
        </div>
        {pinSteps.map((step) => (
          <div
            key={step.fallbackTag}
            className="bg-[#1B1B1B] p-6 rounded-2xl border border-white/10"
          >
            <span className="text-awa-yellow font-display font-bold text-lg">
              {step.fallbackTag}
            </span>
            <h3 className="font-display text-2xl uppercase mt-1">{step.fallbackTitle}</h3>
            <p className="text-sm text-white/75 mt-2">{step.fallbackDesc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
