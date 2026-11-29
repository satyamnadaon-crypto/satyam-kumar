import React, { useState } from 'react';
import { X, Calendar, Clock, Video, CheckCircle2, ArrowRight, ExternalLink } from 'lucide-react';
import { CAL_BOOKING_URL } from '../data/content';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [selectedDate, setSelectedDate] = useState<string>('Tomorrow');
  const [selectedTime, setSelectedTime] = useState<string>('2:30 PM');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [goal, setGoal] = useState('Pacing & Retention Editing');
  const [booked, setBooked] = useState(false);

  if (!isOpen) return null;

  const dates = [
    { label: 'Tomorrow', sub: 'Oct 5' },
    { label: 'Tuesday', sub: 'Oct 6' },
    { label: 'Wednesday', sub: 'Oct 7' },
    { label: 'Thursday', sub: 'Oct 8' },
  ];

  const times = ['10:00 AM', '11:30 AM', '2:30 PM', '4:00 PM', '5:15 PM'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    setBooked(true);
  };

  const handleReset = () => {
    setBooked(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#0E121A] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Glow Accent */}
        <div className="w-48 h-12 bg-blue-600/30 rounded-full filter blur-3xl absolute -top-4 left-1/2 -translate-x-1/2 pointer-events-none"></div>

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close booking modal"
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {booked ? (
          <div className="flex flex-col items-center text-center py-6 animate-in zoom-in-95 duration-300">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white font-display mb-2">
              Call Confirmed with Apex Media
            </h3>
            <p className="text-xs text-slate-300 max-w-xs leading-relaxed mb-6">
              We have reserved your slot for <span className="text-white font-semibold">{selectedDate} at {selectedTime}</span>. An invite has been scheduled for <span className="text-blue-400">{email}</span>.
            </p>

            <div className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-left mb-6 text-xs space-y-2">
              <div className="flex items-center gap-2 text-slate-300">
                <Clock className="w-4 h-4 text-blue-400" />
                <span>15 Minutes Discovery & Content Audit</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Video className="w-4 h-4 text-emerald-400" />
                <span>Google Meet link sent via calendar</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <button
                onClick={handleReset}
                className="flex-1 py-3 bg-white text-black font-bold text-xs rounded-xl active:scale-95 transition-transform"
              >
                Done
              </button>
              <a
                href={CAL_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 bg-white/10 hover:bg-white/15 text-white font-semibold text-xs rounded-xl border border-white/10 flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>View on Cal.com</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ) : (
          <div className="overflow-y-auto pr-1">
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] font-mono text-[#3D6BFF] uppercase tracking-wider mb-2">
                Discovery Session
              </div>
              <h3 className="text-2xl font-bold text-white font-display">
                Book a 15-Min Strategy Call
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                We will unpack your vision, breakdown your target hold rates, and determine the exact pacing architecture for your content.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
              {/* Date selection */}
              <div>
                <label className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider block mb-2">
                  Select Day
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {dates.map((d) => (
                    <button
                      type="button"
                      key={d.label}
                      onClick={() => setSelectedDate(d.label)}
                      className={`p-2.5 rounded-xl border text-center transition-all ${
                        selectedDate === d.label
                          ? 'bg-blue-600/20 border-blue-500 text-white shadow-sm'
                          : 'bg-white/5 border-white/10 text-slate-300 hover:border-white/20'
                      }`}
                    >
                      <div className="text-xs font-bold">{d.label}</div>
                      <div className="text-[10px] text-slate-400">{d.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time selection */}
              <div>
                <label className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider block mb-2">
                  Select Time Slot (EST)
                </label>
                <div className="flex flex-wrap gap-2">
                  {times.map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setSelectedTime(t)}
                      className={`px-3 py-2 rounded-xl border text-xs font-semibold transition-all ${
                        selectedTime === t
                          ? 'bg-[#3D6BFF] text-white border-[#3D6BFF] shadow-sm'
                          : 'bg-white/5 border-white/10 text-slate-300 hover:border-white/20'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Form Details */}
              <div className="space-y-3 pt-2 border-t border-white/10">
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Saurav or Founder Name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Work Email</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="founder@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Company / Handle</label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Hyperion / @ApexMedia"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Primary Focus</label>
                  <select
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#131722] border border-white/10 text-white text-xs focus:outline-none focus:border-blue-500 transition-colors"
                  >
                    <option value="Pacing & Retention Editing">Pacing &amp; Retention Editing</option>
                    <option value="Visual Storytelling for Numbers">Visual Storytelling for Numbers &amp; Insights</option>
                    <option value="Founder Vision / Launch Video">Founder Vision / Launch Video</option>
                    <option value="Longform & Podcast Re-architecture">Longform &amp; Podcast Re-architecture</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex flex-col gap-2">
                <button
                  type="submit"
                  className="w-full py-3.5 bg-white text-black font-bold text-xs rounded-xl shadow-lg hover:bg-slate-100 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Confirm Discovery Call</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center justify-center gap-1 text-[11px] text-slate-400">
                  <span>Prefer standard Cal.com?</span>
                  <a
                    href={CAL_BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:underline inline-flex items-center gap-0.5"
                  >
                    cal.com/saurav-apex-ai-93xovd/15min
                    <ExternalLink className="w-2.5 h-2.5" />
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
