import React, { useState } from 'react';
import { brandLogos } from '../../data/mock';

const LogoItem = ({ logo }) => {
  const [failed, setFailed] = useState(false);

  return (
    <div className="shrink-0 h-10 md:h-12 flex items-center">
      {failed ? (
        <div className="h-full inline-flex items-center px-4 rounded-full border border-[#12367F]/15 bg-[#12367F]/[0.03]">
          <span className="font-display text-lg md:text-xl leading-none text-[#12367F]/80 whitespace-nowrap">
            {logo.name}
          </span>
        </div>
      ) : (
        <img
          src={logo.src}
          alt={logo.name}
          className="h-full w-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
          style={{ filter: 'brightness(0) saturate(100%) invert(15%) sepia(60%) saturate(2200%) hue-rotate(216deg) brightness(80%) contrast(95%)' }}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
};

const LogoMarquee = () => {
  const items = [...brandLogos, ...brandLogos];
  return (
    <section className="py-14 md:py-20 border-y border-[#12367F]/10 overflow-hidden" style={{ background: '#FFFFFF' }}>
      <div className="container-x px-6 mb-8">
        <p className="text-xs md:text-sm uppercase tracking-[0.25em] text-[#12367F]/60 font-medium">
          Trusted by category-defining brands
        </p>
      </div>
      <div className="relative">
        <div className="flex gap-12 md:gap-16 items-center animate-marquee whitespace-nowrap will-change-transform" style={{ width: 'max-content' }}>
          {items.map((b, i) => (
            <LogoItem key={i} logo={b} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoMarquee;
