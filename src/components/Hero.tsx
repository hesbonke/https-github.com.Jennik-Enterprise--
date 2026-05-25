import { useState } from "react";
import { Zap, ShieldCheck, HelpCircle, ArrowRight, Play, Server, Smartphone, Monitor } from "lucide-react";

export default function Hero() {
  const [interactiveSpeed, setInteractiveSpeed] = useState(10); // Standard popular speed is 10Mbps

  // Get price and recommeded usage according to chosen speed slider
  const getSpeedDetails = (speed: number) => {
    if (speed <= 5) {
      return { price: "900 KES", usage: "Assignments, WhatsApp & Socials", deviceCount: "1-2 Devices" };
    } else if (speed <= 7) {
      return { price: "1,500 KES", usage: "HD YouTube Streaming & Assignments", deviceCount: "2-3 Devices" };
    } else if (speed <= 10) {
      return { price: "2,000 KES", usage: "Live Zoom Classes, Heavy Netflix & Teams", deviceCount: "4-5 Devices" };
    } else {
      return { price: "3,000 KES", usage: "Lag-free Online Gaming & Thick Downloads", deviceCount: "6+ Devices" };
    }
  };

  const speedDetails = getSpeedDetails(interactiveSpeed);

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 85,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative pt-32 pb-24 md:pt-40 md:pb-36 flex flex-col items-center justify-center overflow-hidden bg-[#05070A]"
    >
      {/* Dynamic Glowing backgrounds in absolute canvas */}
      <div 
        id="bg-radial-purple"
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" 
      />
      <div 
        id="bg-radial-cyan"
        className="absolute bottom-10 left-1/4 w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" 
      />

      {/* Cyber Network Lines Simulation Overlay (Subtle CSS mesh) */}
      <div 
        id="cyber-grid"
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-center">
          
          {/* Hero Left Content Column */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Hot Flash badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-1.8 rounded-full bg-purple-950/50 border border-purple-500/30 text-xs font-mono font-bold tracking-wide text-purple-300 shadow-md shadow-purple-900/10 justify-center">
              <span className="animate-pulse text-pink-500">🔥</span>
              <span>NOW AVAILABLE NEAR CAMPUS</span>
            </div>

            {/* Giant Title */}
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-none text-white">
              AFFORDABLE{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent block sm:inline glow-text-cyan">
                INTERNET
              </span>{" "}
              FOR STUDENTS
            </h1>

            {/* Subheading */}
            <p className="max-w-xl mx-auto lg:mx-0 text-slate-300 text-base md:text-lg font-light leading-relaxed">
              Fast, reliable, and student-friendly WiFi near your university or college.
              <span className="text-cyan-400 font-medium"> No registration needed</span> — just connect, choose your custom plan, and connect instantly!
            </p>

            {/* Feature badging row */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3.5 pt-2">
              <div className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-cyan-500/30 transition-all font-mono text-xs text-slate-300">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span>Fast & Reliable</span>
              </div>
              <div className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-purple-500/30 transition-all font-mono text-xs text-slate-300">
                <ShieldCheck className="w-4 h-4 text-purple-400" />
                <span>Free Installation</span>
              </div>
              <div className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-slate-900/40 border border-slate-800/80 hover:border-pink-500/30 transition-all font-mono text-xs text-slate-300">
                <HelpCircle className="w-4 h-4 text-pink-400" />
                <span>100% Support</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-4">
              <button
                id="hero-view-packages-btn"
                onClick={() => handleScrollToSection("plans")}
                className="px-8 py-4 rounded-xl font-bold tracking-wide transition-all cursor-pointer btn-neon-cyan flex items-center justify-center space-x-2 group text-sm"
              >
                <span>View Plans & Packages</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>
              
              <button
                id="hero-contact-us-btn"
                onClick={() => handleScrollToSection("contact")}
                className="px-8 py-4 rounded-xl font-bold tracking-wide cursor-pointer text-sm text-slate-300 bg-slate-900/50 border border-slate-800 hover:border-slate-700 hover:text-white hover:bg-slate-800 transition-all text-center"
              >
                Contact Campus Support
              </button>
            </div>

            {/* Quick stats tags */}
            <p className="text-xs font-mono text-slate-500 text-center lg:text-left">
              * Dedicated speeds. Perfect for Kenyatta University, JKUAT, UON, MKU, KCA & surrounding campus residency hostels.
            </p>
          </div>

          {/* Hero Right Interactive Speed/Budget Slider Widget */}
          <div className="lg:col-span-5 w-full max-w-md mx-auto relative animate-float-slow">
            
            {/* Glowing borders ornament */}
            <div className="absolute -inset-1.5 bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-400 rounded-3xl blur-md opacity-25" />
            
            {/* Main Interactive Widget */}
            <div className="relative glassmorphism rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl shadow-indigo-950/10">
              
              <div className="flex justify-between items-center pb-4 border-b border-slate-800/60">
                <div>
                  <h3 className="font-display font-bold text-lg text-white">Interactive Speed Planner</h3>
                  <p className="text-xs text-slate-400">Match your college workload & budget</p>
                </div>
                <div className="px-2.5 py-1 rounded bg-cyan-950/40 border border-cyan-500/20 text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest">
                  Live Estimator
                </div>
              </div>

              {/* speed visual loop */}
              <div className="space-y-4 text-center py-2 bg-slate-900/30 rounded-2xl p-4 border border-slate-800/40 relative overflow-hidden">
                <div className="absolute top-1 right-2 flex space-x-1 justify-center items-center opacity-60">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
                  <span className="text-[8px] font-mono text-slate-400">JENNIK NETWORK TILL</span>
                </div>
                
                <div className="text-5xl font-mono font-black text-cyan-400 tracking-tight glow-text-cyan flex items-baseline justify-center">
                  <span>{interactiveSpeed}</span>
                  <span className="text-xs font-bold text-slate-400 ml-1">MBPS</span>
                </div>

                <div className="flex justify-around items-center pt-2">
                  <div className="text-center">
                    <span className="block text-[10px] uppercase tracking-wider font-mono text-slate-500 font-bold">Plan Price</span>
                    <span className="font-display font-extrabold text-lg text-purple-300">{speedDetails.price} / Mo</span>
                  </div>
                  <div className="h-6 w-[14px] border-r border-slate-800" />
                  <div className="text-center">
                    <span className="block text-[10px] uppercase tracking-wider font-mono text-slate-500 font-bold">Installation</span>
                    <span className="font-display font-bold text-sm text-emerald-400 tracking-wide uppercase">FREE (0 KES)</span>
                  </div>
                </div>
              </div>

              {/* Slider Input */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono font-medium text-slate-400">
                  <span>5 Mbps (Basic)</span>
                  <span>15 Mbps (Maximum)</span>
                </div>
                
                <input
                  type="range"
                  min="5"
                  max="15"
                  step="1"
                  value={interactiveSpeed}
                  onChange={(e) => setInteractiveSpeed(parseInt(e.target.value))}
                  className="w-full h-2 rounded-lg bg-slate-900 appearance-none cursor-pointer focus:outline-none accent-cyan-400 border border-slate-800"
                />
              </div>

              {/* usage profile feedback */}
              <div className="space-y-3.5 pt-2">
                <div className="flex items-start space-x-3 text-sm">
                  <div className="mt-0.5 p-1 rounded-md bg-purple-950/60 border border-purple-500/20 text-purple-400 shrink-0">
                    <Monitor className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-slate-400">Speed Coverage Recommedation</span>
                    <span className="font-semibold text-slate-200">{speedDetails.usage}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3 text-sm">
                  <div className="mt-0.5 p-1 rounded-md bg-cyan-950/60 border border-cyan-500/20 text-cyan-400 shrink-0">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-slate-400">Recommended Rooms / Flat occupancy</span>
                    <span className="font-semibold text-slate-200">{speedDetails.deviceCount}</span>
                  </div>
                </div>
              </div>

              {/* Order Package trigger */}
              <button
                id="hero-order-plan-slug"
                onClick={() => handleScrollToSection("plans")}
                className="w-full py-3.5 rounded-xl font-bold tracking-wider text-xs uppercase cursor-pointer text-center bg-indigo-500 hover:bg-indigo-400 text-white shadow-lg shadow-indigo-500/10 hover:shadow-cyan-400/20 transition-all flex items-center justify-center space-x-2 group-hover:scale-[1.02]"
              >
                <span>Select Plan & Order Router</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
