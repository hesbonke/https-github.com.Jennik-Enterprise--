import React, { useState } from "react";
import { Phone, MapPin, BadgePercent, Clock, Send, Facebook, Instagram, Youtube, Smile, MessageCircleHeart } from "lucide-react";

export default function ContactAndFooter() {
  const [formName, setFormName] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [isSubmitLoading, setIsSubmitLoading] = useState(false);
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);

  const handleContactForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formPhone || !formMessage) return;

    // Direct phone verification
    const phoneRegex = /^(?:254|\+254|0)?(7|1)[0-9]{8}$/;
    if (!phoneRegex.test(formPhone)) {
      alert("Please enter a valid M-PESA phone number (e.g., 0712345678)");
      return;
    }

    setIsSubmitLoading(true);

    setTimeout(() => {
      setIsSubmitLoading(false);
      setIsSubmitSuccess(true);
      setFormName("");
      setFormPhone("");
      setFormMessage("");
      setTimeout(() => setIsSubmitSuccess(false), 8000); // reset banner
    }, 1500);
  };

  const handleScrollToPlans = () => {
    const el = document.getElementById("plans");
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 85,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="relative bg-[#05070A] text-slate-400">
      
      {/* Ready to connect visual CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 relative z-10">
        <div id="cta-connection-banner" className="relative p-8 sm:p-12 md:p-16 rounded-3xl overflow-hidden glassmorphism-heavy border border-purple-500/20 text-center space-y-6 shadow-2xl shadow-purple-950/20 max-w-5xl mx-auto -translate-y-12">
          
          {/* Neon absolute glows */}
          <div className="absolute inset-0 bg-radial-gradient-purple opacity-30 pointer-events-none" />
          
          <span className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/20 text-[10px] font-mono font-bold tracking-widest text-cyan-400 uppercase">
            <span>Instant setup Loop</span>
          </span>

          <h3 className="font-display font-black text-3xl sm:text-4xl text-white leading-tight">
            READY TO GET CONNECTED?
          </h3>
          
          <p className="text-slate-300 font-light text-sm sm:text-base max-w-xl mx-auto">
            Book your slot now and a Jennik Enterprise technician will reach out to install your high-speed WiFi router within hours. Zero setup fees!
          </p>

          <div className="flex justify-center pt-2">
            <button
              id="cta-footer-get-connected"
              onClick={handleScrollToPlans}
              className="px-8 py-4 rounded-xl font-bold tracking-wide uppercase text-xs btn-neon-cyan cursor-pointer text-center"
            >
              Order Free Installation Now
            </button>
          </div>
        </div>
      </div>

      {/* Main Contact Section details */}
      <div id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10 w-full">
        
        {/* Contact info grid: Col 1 */}
        <div className="lg:col-span-5 space-y-8 text-center lg:text-left">
          <div className="space-y-3">
            <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/20 text-[10px] font-mono font-bold tracking-widest text-cyan-400 uppercase">
              <span>Contact Desk</span>
            </span>
            <h2 className="font-display font-black text-3xl text-white">GET IN TOUCH IN SECONDS</h2>
            <p className="text-slate-400 font-light text-sm leading-relaxed">
              Have customized specifications or inquiries about bandwidth availability near your college hostel? Connect with our campus dispatchers.
            </p>
          </div>

          {/* Core lists labels */}
          <div className="space-y-4 max-w-md mx-auto lg:mx-0">
            
            {/* Phone */}
            <div className="flex items-center space-x-4 p-4 rounded-2xl bg-slate-900/30 border border-slate-900">
              <div className="p-3.5 rounded-xl bg-cyan-950/40 border border-cyan-500/20 text-cyan-400 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="text-left font-mono text-sm">
                <span className="block text-[8px] uppercase tracking-widest text-slate-500 font-bold">Official Hotline</span>
                <a href="tel:0713878616" className="font-extrabold text-white text-base hover:text-cyan-400 transition-colors">0713 878 616</a>
              </div>
            </div>

            {/* Coverage area */}
            <div className="flex items-center space-x-4 p-4 rounded-2xl bg-slate-900/30 border border-slate-900">
              <div className="p-3.5 rounded-xl bg-purple-950/40 border border-purple-500/20 text-purple-400 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="text-left font-mono text-sm">
                <span className="block text-[8px] uppercase tracking-widest text-slate-500 font-bold">Coverage Target</span>
                <span className="font-extrabold text-white">Near University & College Residences</span>
              </div>
            </div>

            {/* Zero setup installation */}
            <div className="flex items-center space-x-4 p-4 rounded-2xl bg-[#0d0925]/30 border border-slate-900">
              <div className="p-3.5 rounded-xl bg-pink-950/40 border border-pink-500/20 text-pink-400 shrink-0">
                <BadgePercent className="w-5 h-5" />
              </div>
              <div className="text-left font-mono text-sm">
                <span className="block text-[8px] uppercase tracking-widest text-slate-500 font-bold">Tariff Bonus</span>
                <span className="font-extrabold text-emerald-400">100% Free Setup & Fiber Router Installation</span>
              </div>
            </div>

            {/* Availability */}
            <div className="flex items-center space-x-4 p-4 rounded-2xl bg-slate-900/30 border border-slate-900">
              <div className="p-3.5 rounded-xl bg-cyan-950/40 border border-cyan-500/20 text-cyan-400 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="text-left font-mono text-sm">
                <span className="block text-[8px] uppercase tracking-widest text-slate-500 font-bold">SLA Guarantee</span>
                <span className="font-extrabold text-white">Active support online 24 hours / 7 days</span>
              </div>
            </div>

          </div>
        </div>

        {/* Contact Input Form: Col 2 */}
        <div className="lg:col-span-7">
          <div className="glassmorphism p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl relative">
            <h3 className="font-display font-bold text-lg text-white mb-6 text-center lg:text-left">
              Send Direct Message to Support Desk
            </h3>

            {isSubmitSuccess ? (
              <div className="py-12 text-center space-y-5 flex flex-col items-center justify-center bg-slate-950/40 rounded-2xl border border-slate-900">
                <div className="p-3 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 animate-bounce">
                  <Smile className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-black text-white text-base uppercase">Message Dispatched!</h4>
                  <p className="text-xs text-slate-300 max-w-sm mx-auto">
                    Thank you! Your message has been routed to our campus customer agents. We'll consult our availability maps and call you shortly.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContactForm} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-[10px] font-mono text-slate-400 uppercase font-bold">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Calvin Kiptum"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-black border border-slate-800 text-xs text-white focus:outline-none focus:border-purple-500 placeholder-slate-600"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-phone" className="block text-[10px] font-mono text-slate-400 uppercase font-bold">
                      Contact Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      placeholder="e.g. 0712345678"
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-black border border-slate-800 text-xs text-white focus:outline-none focus:border-purple-500 placeholder-slate-600 font-mono"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-msg" className="block text-[10px] font-mono text-slate-400 uppercase font-bold">
                    Inquiry Details / Hostel Location
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    required
                    placeholder="Briefly describe your hostel building, room location, and requested plan speed."
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-black border border-slate-800 text-xs text-white focus:outline-none focus:border-purple-500 placeholder-slate-600 resize-none font-sans"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <button
                    id="contact-form-submit"
                    type="submit"
                    className="w-full py-3.5 rounded-xl font-bold uppercase text-xs tracking-wider btn-neon-purple cursor-pointer text-center flex items-center justify-center space-x-2 shrink-0"
                  >
                    {isSubmitLoading ? (
                      <>
                        <div className="w-3.5 h-3.5 rounded-full border-2 border-slate-500 border-t-white animate-spin shrink-0" />
                        <span>Transmitting Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5 shrink-0" />
                        <span>Submit Inquiry Slip</span>
                      </>
                    )}
                  </button>

                  {/* Direct Whatsapp button */}
                  <a
                    href="https://wa.me/254713878616?text=Hello%20Jennik%20Enterprise,%20I%20am%20a%20student%20and%20I%20would%20like%20to%20get%20connected%20to%20your%20campus%20WiFi!"
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="w-full py-3.5 rounded-xl text-xs font-bold font-mono uppercase border border-slate-800 hover:border-emerald-600 bg-slate-900/50 hover:bg-emerald-950/25 text-slate-300 hover:text-emerald-400 flex items-center justify-center space-x-2 transition-all cursor-pointer text-center"
                  >
                    <MessageCircleHeart className="w-4 h-4 text-emerald-400" />
                    <span>Direct WhatsApp Chat</span>
                  </a>
                </div>

              </form>
            )}
          </div>
        </div>

      </div>

      {/* Brand Copyright layout section */}
      <div className="border-t border-slate-900 bg-black/60 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-6 text-center sm:text-left">
          
          <div className="space-y-1.5">
            <div className="flex items-center justify-center sm:justify-start space-x-1.5 select-none font-display font-black text-lg text-white tracking-widest">
              <span>JENNIK</span>
              <span className="text-cyan-400 text-xs font-mono tracking-widest font-bold">ENTERPRISE</span>
            </div>
            <p className="text-xs text-slate-500 max-w-sm">
              Affordable, reliable, and high-speed internet tailored near Kenyatta University, JKUAT, UON, MKU, Egerton, KCA & surrounding campus residency hostels.
            </p>
          </div>

          <div className="space-y-4">
            {/* Social handles */}
            <div className="flex items-center justify-center space-x-4">
              <a href="https://facebook.com/" target="_blank" referrerPolicy="no-referrer" className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/20 transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://instagram.com/" target="_blank" referrerPolicy="no-referrer" className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-purple-400 hover:border-purple-500/20 transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://youtube.com/" target="_blank" referrerPolicy="no-referrer" className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-pink-400 hover:border-pink-500/20 transition-all">
                <Youtube className="w-4 h-4" />
              </a>
            </div>

            <p className="text-[10px] font-mono text-slate-600">
              © 2026 Jennik Enterprise. All rights reserved. Designed for campus students.
            </p>
          </div>

        </div>
      </div>

    </footer>
  );
}
