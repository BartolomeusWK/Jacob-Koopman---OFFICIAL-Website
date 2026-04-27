"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, ChevronLeft, HelpCircle } from "lucide-react";
import { useForm } from "@formspree/react";

export function Contact() {
  const [step, setStep] = useState(1);
  const [showInfo, setShowInfo] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    eventType: '',
    date: '',
    location: '',
    email: '',
    phone: '',
    info: '',
    agreed: false
  });

  const updateForm = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const value = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const [state, submitToFormspree] = useForm(import.meta.env.VITE_FORMSPREE_ID || 'your-formspree-id-here');

  useEffect(() => {
    if (state.succeeded) {
      setStep(5);
    }
  }, [state.succeeded]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreed) return;
    await submitToFormspree(formData);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-start relative px-4 md:px-6 pt-[48px] md:pt-[100px] pb-20 overflow-x-hidden">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-4xl mx-auto w-full relative z-10 pt-4 md:pt-[20px] -mt-[0px] md:-mt-[20px]"
      >
        <div className="text-center mb-10 flex flex-col items-center">
          <div className="flex items-center justify-center relative w-full px-2">
            <div className="relative inline-flex items-center justify-center">
              <h2 
                className="text-3xl sm:text-4xl md:text-6xl text-white tracking-wider uppercase leading-none drop-shadow-xl m-0 whitespace-nowrap overflow-hidden text-ellipsis text-center"
                style={{ fontFamily: "'Anton', Impact, 'Arial Black', sans-serif", letterSpacing: "0.02em", transform: "scaleY(1.1)", transformOrigin: "bottom center" }}
              >
                Booking Inquiry
              </h2>
              <button 
                className="absolute -right-8 pb-1 flex items-center cursor-help outline-none flex-shrink-0"
                onMouseEnter={() => setShowInfo(true)}
                onMouseLeave={() => setShowInfo(false)}
                onTouchStart={() => setShowInfo(!showInfo)}
                aria-label="More information"
              >
                <HelpCircle className="w-5 h-5 text-white/40 hover:text-white transition-colors" />
              </button>
            </div>
          </div>
          <div className="text-[10px] md:text-xs tracking-[0.4em] font-light text-white/40 mt-3 md:mt-4">お問い合わせ</div>
          <div className="w-16 h-px bg-teal-500/50 mt-5 md:mt-6" />
        </div>

        <div className="bg-[#0a0a0a] border border-white/10 p-4 md:p-14 shadow-2xl relative rounded-2xl w-full box-border">
          
          <AnimatePresence>
            {showInfo && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-2xl flex items-center justify-center p-8 md:p-16 text-center rounded-2xl border border-teal-500/20"
              >
                <p className="text-slate-300 font-light text-lg md:text-xl leading-relaxed max-w-lg shadow-black drop-shadow-md">
                  Looking to elevate your event? Whether it's a private party, corporate function, or festival stage, Jacob brings an unforgettable live experience. Fill out the details below to check availability.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <h3 className="text-lg text-white font-medium mb-6">Step 1: The Basics</h3>
                
                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-widest text-slate-400">Name</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={updateForm}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-slate-600 focus:bg-white/10 focus:border-teal-400 focus:ring-1 focus:ring-teal-400 outline-none transition-all duration-300"
                    placeholder="Your Full Name"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-widest text-slate-400">Event Type</label>
                  <div className="relative">
                    <select 
                      name="eventType"
                      value={formData.eventType}
                      onChange={updateForm}
                      className="w-full appearance-none bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-slate-600 focus:bg-white/10 focus:border-teal-400 focus:ring-1 focus:ring-teal-400 outline-none transition-all duration-300"
                    >
                      <option value="" disabled className="bg-black text-slate-400">Select event type</option>
                      <option value="Wedding" className="bg-black text-white">Wedding</option>
                      <option value="Corporate" className="bg-black text-white">Corporate Event</option>
                      <option value="Festival" className="bg-black text-white">Festival / Venue</option>
                      <option value="Private Party" className="bg-black text-white">Private Party</option>
                      <option value="Other" className="bg-black text-white">Other</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <h3 className="text-lg text-white font-medium mb-6">Step 2: When & Where</h3>
                
                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-widest text-slate-400">Date</label>
                  <input 
                    type="date" 
                    name="date"
                    value={formData.date}
                    onChange={updateForm}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-slate-600 focus:bg-white/10 focus:border-teal-400 focus:ring-1 focus:ring-teal-400 outline-none transition-all duration-300 [color-scheme:dark]"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-widest text-slate-400">Location / Venue Name</label>
                  <input 
                    type="text" 
                    name="location"
                    value={formData.location}
                    onChange={updateForm}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-slate-600 focus:bg-white/10 focus:border-teal-400 focus:ring-1 focus:ring-teal-400 outline-none transition-all duration-300"
                    placeholder="3Arena, Croke Park, The Westin, etc."
                  />
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <h3 className="text-lg text-white font-medium mb-6">Step 3: Contact Info</h3>
                
                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-widest text-slate-400">Email Address *</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={updateForm}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-slate-600 focus:bg-white/10 focus:border-teal-400 focus:ring-1 focus:ring-teal-400 outline-none transition-all duration-300"
                    placeholder="hello@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-widest text-slate-400">Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={updateForm}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-slate-600 focus:bg-white/10 focus:border-teal-400 focus:ring-1 focus:ring-teal-400 outline-none transition-all duration-300"
                    placeholder="+353 812 345 678"
                  />
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <h3 className="text-lg text-white font-medium mb-6">Step 4: Final Details</h3>
                
                <div className="space-y-2">
                  <label className="block text-xs uppercase tracking-widest text-slate-400">Additional Information</label>
                  <textarea 
                    name="info"
                    value={formData.info}
                    onChange={updateForm}
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-slate-600 focus:bg-white/10 focus:border-teal-400 focus:ring-1 focus:ring-teal-400 outline-none transition-all duration-300 resize-none leading-relaxed"
                    placeholder="Tell us a little more about your event. Expected attendance, desired set length, specific song requests..."
                  />
                </div>

                <div className="pt-4 flex flex-col space-y-4">
                  <div className="flex items-start space-x-4 bg-white/[0.02] p-4 rounded-xl border border-white/5">
                    <div className="flex items-center h-5 mt-0.5">
                      <input 
                        id="agreed" 
                        name="agreed"
                        type="checkbox" 
                        checked={formData.agreed}
                        onChange={updateForm}
                        className="w-5 h-5 rounded border-gray-500 text-teal-600 focus:ring-teal-600/50 bg-transparent accent-teal-500 cursor-pointer"
                      />
                    </div>
                    <div className="text-sm">
                      <label htmlFor="agreed" className="text-slate-300 leading-relaxed cursor-pointer select-none">
                        I have read and agree to the <a href="#" className="text-teal-400 hover:text-teal-300 hover:underline transition-colors font-medium">Technical Rider</a> and <a href="#" className="text-teal-400 hover:text-teal-300 hover:underline transition-colors font-medium">Booking Policy</a>.
                      </label>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <div className="w-20 h-20 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(20,184,166,0.2)]">
                  <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-3xl font-serif text-white mb-3">Inquiry Sent</h3>
                <p className="text-slate-400 text-lg leading-relaxed max-w-sm mx-auto">
                  Thank you for reaching out. Jacob's management team will be in touch with you shortly regarding availability.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {step < 5 && (
            <div className="mt-12 flex justify-between items-center pt-8 border-t border-white/10">
              {step > 1 ? (
                <button 
                  onClick={prevStep}
                  className="flex items-center text-sm font-medium tracking-widest text-slate-400 hover:text-white uppercase transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 mr-1" /> Back
                </button>
              ) : <div />}

              <div className="flex items-center space-x-4 md:space-x-6">
                <span className="font-mono text-teal-400/80 italic text-sm tracking-widest">
                  {step}/4
                </span>

                {step < 4 ? (
                  <button 
                    onClick={nextStep}
                    disabled={step === 1 && !formData.name}
                    className="flex items-center text-sm font-medium tracking-widest text-teal-400 hover:text-teal-300 disabled:opacity-30 disabled:hover:text-teal-400 uppercase transition-all bg-teal-500/10 hover:bg-teal-500/20 rounded-full border border-teal-500/30 px-6 py-1.5"
                  >
                    Next Step <ChevronRight className="w-4 h-4 ml-1 md:w-5 md:h-5 md:ml-2" />
                  </button>
                ) : (
                  <button 
                    onClick={handleSubmit}
                    disabled={!formData.agreed || state.submitting}
                    className="flex items-center text-sm font-medium tracking-widest text-teal-400 hover:text-teal-300 disabled:opacity-30 disabled:hover:text-teal-400 uppercase transition-all bg-teal-500/10 hover:bg-teal-500/20 px-6 py-1.5 rounded-full border border-teal-500/30"
                  >
                    {state.submitting ? "Sending..." : "Send"} <ChevronRight className="w-4 h-4 ml-1 md:w-5 md:h-5 md:ml-2" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
