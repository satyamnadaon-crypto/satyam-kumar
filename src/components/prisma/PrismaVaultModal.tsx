import React, { useState } from 'react';
import { X, ExternalLink, ChevronDown, Check, FolderOpen } from 'lucide-react';
import { FAQ_DATA, WORK_CASES, TESTIMONIALS, DRIVE_SHOWCASE_URL, CAL_BOOKING_URL } from '../../data/content';

interface PrismaVaultModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenInquiry: () => void;
  initialTab?: 'work' | 'faq' | 'testimonials';
}

export const PrismaVaultModal: React.FC<PrismaVaultModalProps> = ({
  isOpen,
  onClose,
  onOpenInquiry,
  initialTab = 'work',
}) => {
  const [activeTab, setActiveTab] = useState<'work' | 'faq' | 'testimonials'>(initialTab);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-[#101010] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#E1E0CC] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header Tabs */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#DEDBC8]">
              STUDIO ARCHIVE
            </span>
          </div>
          <div className="flex items-center gap-2 border-b border-white/10 pb-3">
            <button
              onClick={() => setActiveTab('work')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                activeTab === 'work'
                  ? 'bg-[#DEDBC8] text-black font-semibold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Selected Work
            </button>
            <button
              onClick={() => setActiveTab('testimonials')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                activeTab === 'testimonials'
                  ? 'bg-[#DEDBC8] text-black font-semibold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Founders &amp; Testimonials
            </button>
            <button
              onClick={() => setActiveTab('faq')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                activeTab === 'faq'
                  ? 'bg-[#DEDBC8] text-black font-semibold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Frequently Asked
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {activeTab === 'work' && (
            <div className="space-y-4">
              {WORK_CASES.map((work) => (
                <div
                  key={work.id}
                  className="p-4 rounded-2xl bg-[#181818] border border-white/5 hover:border-white/15 transition-all flex flex-col sm:flex-row gap-4"
                >
                  <img
                    src={work.thumbnail}
                    alt={work.title}
                    className="w-full sm:w-40 aspect-video rounded-xl object-cover bg-black"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-[11px] mb-1">
                        <span className="text-[#DEDBC8] font-medium">{work.category}</span>
                        <span className="text-gray-400 font-mono">{work.retentionLift}</span>
                      </div>
                      <h4 className="text-sm font-semibold text-[#E1E0CC] mb-1">{work.title}</h4>
                      <p className="text-xs text-gray-400 leading-relaxed mb-2">
                        {work.description}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {work.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded bg-black/60 text-[10px] text-gray-400 font-mono"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'testimonials' && (
            <div className="space-y-4">
              {TESTIMONIALS.map((t) => (
                <div
                  key={t.id}
                  className="p-5 rounded-2xl bg-[#181818] border border-white/5 flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-semibold text-[#E1E0CC]">{t.author}</h4>
                      <p className="text-[11px] text-gray-400">
                        {t.role}, {t.company}
                      </p>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#DEDBC8]/10 text-[10px] text-[#DEDBC8] font-mono">
                      {t.metric}
                    </span>
                  </div>
                  <p className="text-xs text-gray-300 italic leading-relaxed pt-1">"{t.quote}"</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'faq' && (
            <div className="space-y-2">
              {FAQ_DATA.map((faq) => {
                const isOpen = openFaq === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-xl bg-[#181818] border border-white/5 overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                      className="w-full p-4 text-left flex items-center justify-between text-xs font-semibold text-[#E1E0CC] cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#DEDBC8] transition-transform duration-200 shrink-0 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 pt-1 text-xs text-gray-400 leading-relaxed border-t border-white/5">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 mt-4">
          <a
            href={DRIVE_SHOWCASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-4 py-2.5 bg-white/5 hover:bg-white/10 text-[#E1E0CC] text-xs font-medium rounded-xl border border-white/10 flex items-center justify-center gap-1.5 transition-colors"
          >
            <FolderOpen className="w-3.5 h-3.5 text-[#DEDBC8]" />
            <span>Open Google Drive Showcase</span>
            <ExternalLink className="w-3 h-3 text-gray-500" />
          </a>

          <button
            onClick={() => {
              onClose();
              onOpenInquiry();
            }}
            className="w-full sm:w-auto px-5 py-2.5 bg-[#DEDBC8] text-black text-xs font-semibold rounded-xl active:scale-95 transition-transform hover:bg-[#eae8d8] cursor-pointer"
          >
            Book Lab Consultation
          </button>
        </div>
      </div>
    </div>
  );
};
