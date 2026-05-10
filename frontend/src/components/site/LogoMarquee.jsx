import React from 'react';
import { brandLogos } from '../../data/mock';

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
            <div key={i} className="shrink-0 h-10 md:h-12 flex items-center">
              <img
                src={b.src}
                alt={b.name}
                className="h-full w-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
                style={{ filter: 'brightness(0) saturate(100%) invert(15%) sepia(60%) saturate(2200%) hue-rotate(216deg) brightness(80%) contrast(95%)' }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoMarquee;
