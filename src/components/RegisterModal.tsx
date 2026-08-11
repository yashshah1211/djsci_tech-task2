'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, User, Mail, Phone, School, Code2, CheckCircle2, ChevronRight, ChevronLeft, Trophy, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { TRACKS } from '@/lib/data';
import { RegistrationFormData } from '@/lib/types';
import { soundFx } from '@/lib/audio';

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedTrackId?: string;
}

export default function RegisterModal({ isOpen, onClose, preselectedTrackId }: RegisterModalProps) {
  const [step, setStep] = useState<number>(1);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [formData, setFormData] = useState<RegistrationFormData>({
    teamName: '',
    trackId: preselectedTrackId || 'ai-agents',
    leaderName: '',
    leaderEmail: '',
    leaderPhone: '',
    leaderCollege: '',
    leaderYear: '3rd Year',
    leaderGithub: '',
    member2Name: '',
    member2Email: '',
    member3Name: '',
    member3Email: '',
    member4Name: '',
    member4Email: '',
    projectPitch: '',
  });

  useEffect(() => {
    if (preselectedTrackId) {
      setFormData((prev) => ({ ...prev, trackId: preselectedTrackId }));
    }
  }, [preselectedTrackId]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMsg(null);
  };

  const validateStep1 = () => {
    if (!formData.teamName.trim()) return 'Team Name is required.';
    if (!formData.leaderName.trim()) return 'Team Leader Name is required.';
    if (!formData.leaderEmail.trim() || !formData.leaderEmail.includes('@')) return 'Valid Leader Email is required.';
    if (!formData.leaderPhone.trim()) return 'Phone Number is required.';
    if (!formData.leaderCollege.trim()) return 'College Name is required.';
    return null;
  };

  const handleNext = () => {
    if (step === 1) {
      const err = validateStep1();
      if (err) {
        setErrorMsg(err);
        soundFx.playGlitch();
        return;
      }
    }
    setErrorMsg(null);
    soundFx.playClick();
    setStep(step + 1);
  };

  const handleBack = () => {
    setErrorMsg(null);
    soundFx.playClick();
    setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validateStep1();
    if (err) {
      setStep(1);
      setErrorMsg(err);
      soundFx.playGlitch();
      return;
    }

    // Trigger victory fanfare & confetti
    soundFx.playSuccess();
    setSubmitted(true);

    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#00f0ff', '#ff0055', '#ffe600', '#00ff66'],
      });
    } catch {
      // Confetti fallback
    }
  };

  const selectedTrack = TRACKS.find((t) => t.id === formData.trackId) || TRACKS[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="cyber-glass max-w-2xl w-full p-6 sm:p-8 rounded-2xl border border-[#00f0ff]/40 shadow-[0_0_40px_rgba(0,240,255,0.2)] relative my-8"
      >
        {/* Close Button */}
        <button
          onClick={() => {
            soundFx.playClick();
            onClose();
          }}
          className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors font-mono"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <>
            {/* Header & Step Wizard Bar */}
            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-2 text-[#00f0ff] font-mono text-xs font-bold uppercase">
                <Sparkles className="w-4 h-4 text-[#ff0055]" />
                CYBER_RUNNER 2026 TEAM REGISTRATION
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white font-mono">
                REGISTER <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#ff0055]">YOUR TEAM</span>
              </h2>

              {/* Steps Progress Pills */}
              <div className="flex items-center justify-between gap-2 pt-2 border-b border-slate-800 pb-4">
                {[
                  { num: 1, label: 'Leader & Track' },
                  { num: 2, label: 'Teammates' },
                  { num: 3, label: 'Pitch & Confirm' },
                ].map((s) => (
                  <div
                    key={s.num}
                    className={`flex items-center gap-2 font-mono text-xs ${
                      step === s.num
                        ? 'text-[#00f0ff] font-bold'
                        : step > s.num
                        ? 'text-[#00ff66]'
                        : 'text-slate-500'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center border text-[11px] ${
                        step === s.num
                          ? 'border-[#00f0ff] bg-[#00f0ff]/20 text-[#00f0ff]'
                          : step > s.num
                          ? 'border-[#00ff66] bg-[#00ff66]/20 text-[#00ff66]'
                          : 'border-slate-800 bg-slate-900 text-slate-500'
                      }`}
                    >
                      {step > s.num ? '✓' : s.num}
                    </span>
                    <span className="hidden sm:inline">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Error Message Alert */}
            {errorMsg && (
              <div className="mb-4 p-3 rounded-lg bg-[#ff0055]/10 border border-[#ff0055]/40 text-[#ff0055] text-xs font-mono flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5 font-sans">
              
              {/* STEP 1 */}
              {step === 1 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-300 uppercase mb-1">
                        Team Name *
                      </label>
                      <input
                        type="text"
                        name="teamName"
                        required
                        placeholder="e.g. CyberKnights"
                        value={formData.teamName}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-lg bg-slate-900 border border-slate-700 focus:border-[#00f0ff] text-white text-sm focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-300 uppercase mb-1">
                        Select Hackathon Track *
                      </label>
                      <select
                        name="trackId"
                        value={formData.trackId}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-lg bg-slate-900 border border-slate-700 focus:border-[#00f0ff] text-white text-sm focus:outline-none font-mono"
                      >
                        {TRACKS.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.title} ({t.prizes})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-300 uppercase mb-1">
                        Team Leader Name *
                      </label>
                      <input
                        type="text"
                        name="leaderName"
                        required
                        placeholder="Full Name"
                        value={formData.leaderName}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-lg bg-slate-900 border border-slate-700 focus:border-[#00f0ff] text-white text-sm focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-300 uppercase mb-1">
                        Leader Email Address *
                      </label>
                      <input
                        type="email"
                        name="leaderEmail"
                        required
                        placeholder="leader@college.edu"
                        value={formData.leaderEmail}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-lg bg-slate-900 border border-slate-700 focus:border-[#00f0ff] text-white text-sm focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-300 uppercase mb-1">
                        WhatsApp / Phone *
                      </label>
                      <input
                        type="tel"
                        name="leaderPhone"
                        required
                        placeholder="+91 9876543210"
                        value={formData.leaderPhone}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-lg bg-slate-900 border border-slate-700 focus:border-[#00f0ff] text-white text-sm focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-300 uppercase mb-1">
                        College / University *
                      </label>
                      <input
                        type="text"
                        name="leaderCollege"
                        required
                        placeholder="D.J. Sanghvi College"
                        value={formData.leaderCollege}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-lg bg-slate-900 border border-slate-700 focus:border-[#00f0ff] text-white text-sm focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-300 uppercase mb-1">
                        Year of Study
                      </label>
                      <select
                        name="leaderYear"
                        value={formData.leaderYear}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-lg bg-slate-900 border border-slate-700 focus:border-[#00f0ff] text-white text-sm focus:outline-none font-mono"
                      >
                        <option value="1st Year">1st Year</option>
                        <option value="2nd Year">2nd Year</option>
                        <option value="3rd Year">3rd Year</option>
                        <option value="4th Year">4th Year</option>
                        <option value="Postgraduate">Postgraduate</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-400 font-mono">
                    Add up to 3 additional team members (Minimum team size: 2, Maximum: 4).
                  </p>

                  <div className="space-y-3">
                    <h4 className="text-xs font-mono text-[#00f0ff] uppercase font-bold">Member 2 Details</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        name="member2Name"
                        placeholder="Member 2 Name"
                        value={formData.member2Name}
                        onChange={handleChange}
                        className="px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 focus:border-[#00f0ff] text-white text-sm focus:outline-none"
                      />
                      <input
                        type="email"
                        name="member2Email"
                        placeholder="Member 2 Email"
                        value={formData.member2Email}
                        onChange={handleChange}
                        className="px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 focus:border-[#00f0ff] text-white text-sm focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs font-mono text-[#ff0055] uppercase font-bold">Member 3 Details (Optional)</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        name="member3Name"
                        placeholder="Member 3 Name"
                        value={formData.member3Name}
                        onChange={handleChange}
                        className="px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 focus:border-[#00f0ff] text-white text-sm focus:outline-none"
                      />
                      <input
                        type="email"
                        name="member3Email"
                        placeholder="Member 3 Email"
                        value={formData.member3Email}
                        onChange={handleChange}
                        className="px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 focus:border-[#00f0ff] text-white text-sm focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs font-mono text-[#ffe600] uppercase font-bold">Member 4 Details (Optional)</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        name="member4Name"
                        placeholder="Member 4 Name"
                        value={formData.member4Name}
                        onChange={handleChange}
                        className="px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 focus:border-[#00f0ff] text-white text-sm focus:outline-none"
                      />
                      <input
                        type="email"
                        name="member4Email"
                        placeholder="Member 4 Email"
                        value={formData.member4Email}
                        onChange={handleChange}
                        className="px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 focus:border-[#00f0ff] text-white text-sm focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <div className="space-y-4 font-sans">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 uppercase mb-1">
                      Project Idea Pitch / Brief (Optional)
                    </label>
                    <textarea
                      name="projectPitch"
                      rows={3}
                      placeholder="Briefly describe what your team plans to build..."
                      value={formData.projectPitch}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-lg bg-slate-900 border border-slate-700 focus:border-[#00f0ff] text-white text-sm focus:outline-none"
                    />
                  </div>

                  <div className="cyber-glass p-4 rounded-xl border border-slate-800 space-y-2 font-mono text-xs">
                    <h4 className="text-[#00f0ff] font-bold uppercase">Registration Summary</h4>
                    <div className="grid grid-cols-2 gap-2 text-slate-300">
                      <div><span className="text-slate-500">Team:</span> {formData.teamName}</div>
                      <div><span className="text-slate-500">Track:</span> {selectedTrack.title}</div>
                      <div><span className="text-slate-500">Leader:</span> {formData.leaderName}</div>
                      <div><span className="text-slate-500">College:</span> {formData.leaderCollege}</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Buttons Toolbar */}
              <div className="pt-4 flex items-center justify-between border-t border-slate-800">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="px-4 py-2 rounded-lg font-mono text-xs text-slate-400 hover:text-white flex items-center gap-1"
                  >
                    <ChevronLeft className="w-4 h-4" /> Back
                  </button>
                ) : <div />}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="btn-cyber-primary px-6 py-2.5 rounded-lg text-xs uppercase font-bold flex items-center gap-1"
                  >
                    Continue <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="btn-cyber-pink px-8 py-3 rounded-xl text-xs uppercase font-extrabold tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(255,0,85,0.4)]"
                  >
                    <Sparkles className="w-4 h-4" /> Complete Registration
                  </button>
                )}
              </div>

            </form>
          </>
        ) : (
          /* SUCCESS VIEW */
          <div className="text-center py-8 space-y-5 font-mono">
            <div className="w-20 h-20 rounded-full bg-[#00ff66]/20 border-2 border-[#00ff66] flex items-center justify-center mx-auto shadow-[0_0_30px_#00ff66] animate-bounce">
              <CheckCircle2 className="w-10 h-10 text-[#00ff66]" />
            </div>

            <h3 className="text-3xl font-black text-white text-glow-cyan">
              TEAM REGISTRATION CONFIRMED! ⚡
            </h3>

            <p className="text-slate-300 text-sm max-w-md mx-auto font-sans leading-relaxed">
              Welcome to CYBER_RUNNER 2026! Confirmation instructions, discord invite, and hacker badge details have been dispatched to <span className="text-[#00f0ff] font-mono">{formData.leaderEmail}</span>.
            </p>

            <div className="cyber-glass p-4 rounded-xl border border-slate-800 max-w-md mx-auto text-left text-xs space-y-1">
              <div><span className="text-slate-500">TEAM NAME:</span> {formData.teamName}</div>
              <div><span className="text-slate-500">ASSIGNED TRACK:</span> {selectedTrack.title}</div>
              <div><span className="text-slate-500">CHECK-IN DATE:</span> OCT 24, 2026 • 08:30 AM</div>
            </div>

            <button
              onClick={() => {
                soundFx.playClick();
                setSubmitted(false);
                setStep(1);
                onClose();
              }}
              className="btn-cyber-primary px-8 py-3 rounded-xl text-xs uppercase font-bold"
            >
              Done & Return To Main Page
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
