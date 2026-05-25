import { useState } from "react";
import { FAQS, TESTIMONIALS } from "../data";
import { ChevronDown, ChevronUp, Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

export default function FAQAndTestimonials() {
  const [openFaq, setOpenFaq] = useState<string | null>("faq-1"); // Open first QA by default
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  const handleNextReview = () => {
    setActiveTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrevReview = () => {
    setActiveTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const activeReview = TESTIMONIALS[activeTestimonialIdx];

  return (
    <section className="py-24 relative bg-[#05070A]">
      {/* Absolute graphic filters */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-cyan-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Double Column layout for parallel reading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 xl:gap-16 items-start">
          
          {/* Left Column: FAQ Accordions */}
          <div id="faqs" className="lg:col-span-7 space-y-8">
            
            <div className="space-y-3 text-center lg:text-left">
              <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/20 text-[10px] font-mono font-bold tracking-widest text-cyan-400 uppercase">
                <span>Frequently Asked Questions</span>
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-white">
                ANSWERS TO YOUR QUESTIONS
              </h2>
              <p className="text-slate-400 font-light text-sm">
                Got doubts about router installation, roommate split bills, or connection procedures? Here is all you need to know about Jennik loops.
              </p>
            </div>

            {/* Accordion List */}
            <div className="space-y-4">
              {FAQS.map((faq) => {
                const isOpen = openFaq === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`rounded-2xl transition-all duration-300 border ${
                      isOpen
                        ? "bg-[#090623]/80 border-purple-500/35 shadow-lg shadow-purple-950/10"
                        : "glassmorphism hover:border-slate-700/60 border-slate-800/80"
                    }`}
                  >
                    {/* Expand Trigger Button */}
                    <button
                      id={`faq-trigger-${faq.id}`}
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full text-left px-5 sm:px-6 py-4.5 flex items-center justify-between text-slate-100 hover:text-white font-display font-bold text-sm sm:text-base cursor-pointer"
                    >
                      <span className="pr-4 leading-tight">{faq.question}</span>
                      <div className={`p-1 rounded-lg bg-slate-800/30 border border-slate-700/10 shrink-0 ${isOpen ? "text-purple-400" : "text-slate-400"}`}>
                        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </div>
                    </button>

                    {/* Collapsible Content */}
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-5 text-xs sm:text-sm text-slate-400 font-light leading-relaxed border-t border-slate-800/30 pt-4">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Student Reviews Horinzontal Slider */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between self-stretch">
            
            <div className="space-y-3 text-center lg:text-left">
              <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/20 text-[10px] font-mono font-bold tracking-widest text-purple-300 uppercase">
                <span>Student Testimonials</span>
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-white mb-1">
                APPROVED BY COLLEGE STUDENTS
              </h2>
              <p className="text-slate-400 font-light text-xs sm:text-sm">
                Authentic diagnostic evaluations from students who rely on JENNIK ENTERPRISE to study, stream and game on a budget.
              </p>
            </div>

            {/* Slider Frame */}
            <div 
              id="student-testimonials-box"
              className="relative glassmorphism rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl flex flex-col justify-between grow space-y-6"
            >
              <div className="absolute top-6 left-6 text-purple-500/10 pointer-events-none">
                <Quote className="w-24 h-24 stroke-[4]" />
              </div>

              {/* Review Quote text */}
              <div className="space-y-4 relative z-10">
                
                {/* Five star indicator */}
                <div className="flex space-x-1 justify-center lg:justify-start">
                  {[...Array(activeReview.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-500" />
                  ))}
                </div>

                <p className="italic text-slate-200 text-sm sm:text-base font-light leading-relaxed text-center lg:text-left">
                  “ {activeReview.quote} ”
                </p>
              </div>

              {/* Review Author parameters */}
              <div className="pt-6 border-t border-slate-800/50 flex flex-col sm:flex-row justify-between items-center gap-4 relative z-10">
                <div className="text-center sm:text-left">
                  <span className="block font-display font-extrabold text-white text-base">
                    {activeReview.author}
                  </span>
                  <span className="block text-[10px] font-mono text-cyan-400 font-medium">
                    {activeReview.college} — {activeReview.year}
                  </span>
                </div>

                {/* Slider trigger arrows */}
                <div className="flex items-center space-x-2 shrink-0">
                  <button
                    id="slider-prev"
                    onClick={handlePrevReview}
                    className="p-2.5 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer transition-all"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    id="slider-next"
                    onClick={handleNextReview}
                    className="p-2.5 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer transition-all"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive quick banner track record */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-black/40 border border-slate-900 text-center">
                <span className="block text-2xl font-mono font-black tracking-tight text-cyan-400 glow-text-cyan leading-none">500+</span>
                <span className="block text-[8px] uppercase tracking-widest font-mono text-slate-500 mt-1">Active Room Connections</span>
              </div>
              <div className="p-4 rounded-2xl bg-black/40 border border-slate-900 text-center">
                <span className="block text-2xl font-mono font-black tracking-tight text-purple-300 glow-text-purple leading-none">99.9%</span>
                <span className="block text-[8px] uppercase tracking-widest font-mono text-slate-500 mt-1">Uptime SLA Guaranteed</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
