import React, { useState } from 'react';
import { FAQ_DATA } from '../data/content';

export const FaqSection: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<number | null>(null);

  const toggleFaq = (id: number) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="pt-4 flex flex-col gap-3" data-purpose="faq-accordion" id="faq">
      <div className="px-2">
        <h2 className="text-xs font-bold uppercase tracking-widest text-[#3D6BFF] mb-1">
          Got Questions?
        </h2>
        <h3 className="text-xl font-bold text-white font-display">
          Frequently Asked
        </h3>
      </div>

      <div className="flex flex-col gap-2">
        {FAQ_DATA.map((faq) => {
          const isOpen = openFaqId === faq.id;
          return (
            <div
              key={faq.id}
              className={`faq-item rounded-2xl glass-card overflow-hidden transition-all duration-200 ${
                isOpen ? 'border-blue-500/40' : 'hover:border-white/20'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleFaq(faq.id)}
                className="faq-btn w-full p-4 text-left flex items-center justify-between text-xs font-bold text-white cursor-pointer select-none"
              >
                <span className="pr-3 leading-snug">{faq.question}</span>
                <span
                  className={`faq-chevron text-[#3D6BFF] transition-transform duration-300 shrink-0 text-sm ${
                    isOpen ? 'rotate-180' : 'rotate-0'
                  }`}
                >
                  ▾
                </span>
              </button>

              {isOpen && (
                <div className="px-4 pb-4 text-xs text-slate-300 leading-relaxed border-t border-white/5 pt-2 animate-in fade-in duration-200">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
