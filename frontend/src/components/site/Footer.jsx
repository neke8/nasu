import React from 'react';
import { ArrowUp } from 'lucide-react';
import { footerLinks } from '../../data/mock';

const Footer = () => {
  return (
    <footer style={{ background: '#FFFFFF', color: '#374837' }} className="border-t border-[#374837]/15">
      <div className="container-x px-6 pt-16 md:pt-20 pb-10">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <p className="font-display uppercase text-5xl md:text-7xl" style={{ color: '#374837' }}>
              Connect.
            </p>
            <p className="mt-4 max-w-md text-[#374837]/75">
              From managing talent and crafting game-changing creator strategies to producing
              scroll-stopping content, we offer end-to-end influencer marketing services UK brands
              trust.
            </p>
            <a href="/enquiry" className="btn-base btn-primary mt-6">
              Book a free strategy session
            </a>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-5 gap-8 text-sm">
            {Object.entries(footerLinks).map(([key, items]) => (
              <div key={key}>
                <p className="font-semibold uppercase tracking-wider text-xs text-[#374837]/60 mb-4">
                  {key === 'management' ? 'Connect Management' : key === 'agency' ? 'Connect Agency' : key === 'academy' ? 'Connect Academy' : key === 'explore' ? 'Explore' : 'Follow us'}
                </p>
                <ul className="space-y-3">
                  {items.map((i) => (
                    <li key={i}>
                      <a href="#" className="text-[#374837] hover:text-[#374837]/60 transition-colors">
                        {i}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#374837]/15 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between text-sm">
          <p className="text-[#374837]/70">© 2026 Connect Agency. All rights reserved.</p>
          <div className="flex flex-wrap gap-6 text-[#374837]/80">
            <a href="/terms-conditions" className="hover:text-[#374837]">Terms & Conditions</a>
            <a href="/privacy-policy" className="hover:text-[#374837]">Privacy Policy</a>
            <a href="/privacy-policy" className="hover:text-[#374837]">Cookie Policy</a>
          </div>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#374837]/30 hover:bg-[#374837] hover:text-white transition-colors"
          >
            Back to top <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
