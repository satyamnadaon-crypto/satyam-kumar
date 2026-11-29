import React, { useState } from 'react';
import { X, Clock, Video, CheckCircle2, ArrowRight, ExternalLink } from 'lucide-react';
import { CAL_BOOKING_URL, CONTACT_EMAIL } from '../../data/content';

interface PrismaInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  brandName?: string;
}

export const PrismaInquiryModal: React.FC<PrismaInquiryModalProps> = ({
  isOpen,
  onClose,
  brandName = 'Prisma',
}) => {
  const [selectedSlot, setSelectedSlot] = useState('2:30 PM EST');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [goal, setGoal] = useState('Pacing & Retention Editing');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    setSubmitted(true);
  };

  const timeSlots = ['10:00 AM EST', '1:00 PM EST', '2:30 PM EST', '4:15 PM EST', '5:30 PM EST'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#101010] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Glow Accent */}
        <div className="w-56 h-12 bg-[#DEDBC8]/10 rounded-full filter blur-3xl absolute -top-4 left-1/2 -translate-x-1/2 pointer-events-none"></div>

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#E1E0CC] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="flex flex-col items-center text-center py-6 animate-in zoom-in-95 duration-200">
            <div className="w-14 h-14 rounded-2xl bg-[#DEDBC8]/10 border border-[#DEDBC8]/30 flex items-center justify-center text-[#DEDBC8] mb-4">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-medium tracking-tight mb-2" style={{ color: '#E1E0CC' }}>
              Meeting Reserved
            </h3>
            <p className="text-xs text-gray-400 max-w-xs leading-relaxed mb-6">
              Thank you, <span className="text-[#E1E0CC] font-medium">{name}</span>. Your meeting window at{' '}
              <span className="text-[#DEDBC8]">{selectedSlot}</span> has been confirmed. A calendar invite has been sent to{' '}
              <span className="text-[#E1E0CC]">{email}</span>.
            </p>

            <div className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-left mb-6 text-xs space-y-2">
              <div className="flex items-center gap-2 text-gray-300">
                <Clock className="w-4 h-4 text-[#DEDBC8]" />
                <span>15 Minutes Discovery &amp; Content Audit</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <Video className="w-4 h-4 text-emerald-400" />
                <span>Google Meet link generated automatically</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="flex-1 py-3 bg-[#DEDBC8] text-black font-semibold text-xs rounded-xl active:scale-95 transition-transform cursor-pointer"
              >
                Return to Site
              </button>
              <a
                href={CAL_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-[#E1E0CC] text-xs font-medium rounded-xl border border-white/10 flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Direct Cal.com Link</span>
                <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
              </a>
            </div>
          </div>
        ) : (
          <div className="overflow-y-auto pr-1">
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-wider text-[#DEDBC8] mb-2 font-mono">
                APEX MEDIA • STRATEGY SESSION
              </div>
              <h3 className="text-2xl font-medium tracking-tight" style={{ color: '#E1E0CC' }}>
                Join the Meeting
              </h3>
              <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                Book a quick 15-minute call. We'll understand your content, your metrics, and calculate your target retention lift.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
              {/* Window */}
              <div>
                <label className="text-[11px] font-medium text-gray-300 uppercase tracking-wider block mb-2">
                  Select Time Window
                </label>
                <div className="flex flex-wrap gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      type="button"
                      key={slot}
                      onClick={() => setSelectedSlot(slot)}
                      className={`px-3 py-2 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                        selectedSlot === slot
                          ? 'bg-[#DEDBC8] text-black border-[#DEDBC8] shadow-sm font-semibold'
                          : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Information */}
              <div className="space-y-3 pt-2 border-t border-white/10">
                <div>
                  <label className="text-[11px] text-gray-400 block mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Founder or Executive Name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-[#E1E0CC] placeholder-gray-600 text-xs focus:outline-none focus:border-[#DEDBC8] transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] text-gray-400 block mb-1">Work Email</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="founder@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-[#E1E0CC] placeholder-gray-600 text-xs focus:outline-none focus:border-[#DEDBC8] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-gray-400 block mb-1">Company / Handle</label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="@handle or company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/60 border border-white/10 text-[#E1E0CC] placeholder-gray-600 text-xs focus:outline-none focus:border-[#DEDBC8] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] text-gray-400 block mb-1">Primary Objective</label>
                  <select
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#181818] border border-white/10 text-[#E1E0CC] text-xs focus:outline-none focus:border-[#DEDBC8] transition-colors"
                  >
                    <option value="Pacing & Retention Editing">Pacing &amp; Retention Editing</option>
                    <option value="Visual Storytelling for Numbers & Insights">Visual Storytelling for Numbers &amp; Insights</option>
                    <option value="Custom AI Tools & Ecosystem">Custom AI Tools &amp; Ecosystem</option>
                    <option value="Complete Founder Re-Architecture">Complete Founder Re-Architecture</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex flex-col gap-2">
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#DEDBC8] text-black font-semibold text-xs rounded-xl shadow-lg hover:bg-[#eae8d8] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Confirm Meeting</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center justify-between text-[11px] text-gray-500 pt-1">
                  <span>Direct inquiries: {CONTACT_EMAIL}</span>
                  <a
                    href={CAL_BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#DEDBC8] hover:underline inline-flex items-center gap-1"
                  >
                    Cal.com Direct Link ↗
                  </a>
                </div>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
