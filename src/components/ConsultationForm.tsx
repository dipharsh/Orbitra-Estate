'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ConsultationForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    propertyType: '',
    budget: '',
    location: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate luxury API response delay
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <section
      id="consultation"
      className="relative min-h-screen w-full flex items-center justify-center py-24 px-6 md:px-16 overflow-hidden bg-charcoal text-ivory"
    >
      {/* Background Image with blur & dim */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30 filter blur-sm scale-105"
        style={{ backgroundImage: "url('/images/hero.png')" }}
      />
      <div className="absolute inset-0 bg-charcoal/80" />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
        
        {/* Left Side: Call to Action text */}
        <div className="lg:col-span-5 flex flex-col items-start">
          <span className="text-[9px] tracking-[0.3em] uppercase text-gold mb-4">
            09 / ENTRANCE
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-light tracking-wide leading-tight mb-6">
            Begin Your <br />
            <span className="italic">Journey</span>
          </h2>
          <p className="font-sans text-xs md:text-sm text-stone/60 font-light leading-relaxed tracking-wider">
            Consultations are held in strict confidence. A dedicated portfolio advisor will contact you within 24 hours to coordinate a private view or discuss your design parameters.
          </p>
        </div>

        {/* Right Side: Form */}
        <div className="lg:col-span-7 bg-ivory/5 border border-ivory/10 p-8 md:p-12 backdrop-blur-md relative overflow-hidden">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-8"
              >
                {/* Inputs Row 1: Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="relative group">
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-transparent border-b border-ivory/20 focus:border-gold py-3 text-xs md:text-sm font-light tracking-wider outline-none transition-colors duration-300 placeholder-ivory/40"
                    />
                  </div>
                  <div className="relative">
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-transparent border-b border-ivory/20 focus:border-gold py-3 text-xs md:text-sm font-light tracking-wider outline-none transition-colors duration-300 placeholder-ivory/40"
                    />
                  </div>
                </div>

                {/* Inputs Row 2: Phone & Location */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="relative">
                    <input
                      type="tel"
                      required
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-transparent border-b border-ivory/20 focus:border-gold py-3 text-xs md:text-sm font-light tracking-wider outline-none transition-colors duration-300 placeholder-ivory/40"
                    />
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder="Preferred Location"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full bg-transparent border-b border-ivory/20 focus:border-gold py-3 text-xs md:text-sm font-light tracking-wider outline-none transition-colors duration-300 placeholder-ivory/40"
                    />
                  </div>
                </div>

                {/* Inputs Row 3: Dropdowns */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <select
                      required
                      value={formData.propertyType}
                      onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                      className="w-full bg-transparent border-b border-ivory/20 focus:border-gold py-3 text-xs md:text-sm font-light tracking-wider outline-none transition-colors duration-300 text-ivory/80 cursor-pointer appearance-none rounded-none"
                    >
                      <option value="" className="bg-charcoal text-ivory">Property Type</option>
                      <option value="penthouse" className="bg-charcoal text-ivory">Aurelia Penthouse</option>
                      <option value="sanctuary" className="bg-charcoal text-ivory">Kaiyo Sanctuary</option>
                      <option value="custom" className="bg-charcoal text-ivory">Custom Commission</option>
                    </select>
                  </div>
                  <div>
                    <select
                      required
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full bg-transparent border-b border-ivory/20 focus:border-gold py-3 text-xs md:text-sm font-light tracking-wider outline-none transition-colors duration-300 text-ivory/80 cursor-pointer appearance-none rounded-none"
                    >
                      <option value="" className="bg-charcoal text-ivory">Budget Range</option>
                      <option value="10-25" className="bg-charcoal text-ivory">₹10cr - ₹25cr</option>
                      <option value="25-50" className="bg-charcoal text-ivory">₹25cr - ₹50cr</option>
                      <option value="50+" className="bg-charcoal text-ivory">₹50cr+</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <textarea
                    rows={4}
                    placeholder="Message / Design Outline"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-transparent border-b border-ivory/20 focus:border-gold py-3 text-xs md:text-sm font-light tracking-wider outline-none transition-colors duration-300 placeholder-ivory/40 resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="group relative w-full bg-gold hover:bg-gold/90 text-charcoal py-4 text-[10px] tracking-[0.25em] uppercase font-sans font-bold transition-colors duration-500 rounded-none cursor-pointer flex items-center justify-center gap-3"
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-charcoal border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      Request Private Consultation
                      <svg
                        className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-center text-center py-12"
              >
                <div className="w-16 h-16 rounded-full border border-gold flex items-center justify-center text-gold mb-6">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl font-light text-ivory tracking-wide mb-4">
                  Inquiry Received
                </h3>
                <p className="font-sans text-xs text-stone/50 font-light max-w-sm leading-relaxed tracking-wider">
                  Thank you. Your dossier has been securely logged. An architectural advisor from Orbitra Estate will contact you shortly to coordinate details.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-8 text-[9px] tracking-widest uppercase text-gold hover:text-ivory transition-colors duration-300 font-sans cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
