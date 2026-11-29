import React from 'react';

export const TrustDivider: React.FC = () => {
  return (
    <section className="py-2 flex flex-col items-center gap-2" data-purpose="trust-divider">
      <p className="text-xs tracking-wider uppercase text-slate-400 font-semibold text-center">
        TRUSTED BY FUNDS AND FOUNDERS
      </p>
      <div className="flex items-center gap-3 text-[11px] font-medium tracking-widest text-slate-500 uppercase">
        <span>RETENTION CRAFT</span>
        <span className="text-slate-600 font-bold">✦</span>
        <span>HIGH SIGNAL CONTENT</span>
      </div>
    </section>
  );
};
