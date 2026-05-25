import React, { useState, useEffect } from "react";
import { Timer, Sparkles, Check, Smartphone, Circle, Wifi, Play, Heart, ShieldQuestion } from "lucide-react";

export default function ActiveDeal() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [statusStep, setStatusStep] = useState("");
  const [isActivated, setIsActivated] = useState(false);
  
  // Timer for limited offer ticking countdown
  const [offerTimeLeft, setOfferTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });
  // Timer for activated mock session (5 Hours = 18000 seconds)
  const [sessionTimeLeft, setSessionTimeLeft] = useState(18000); 
  const [sessionBytes, setSessionBytes] = useState(0.0);

  // Countdown timer for general offer limit
  useEffect(() => {
    const timer = setInterval(() => {
      setOfferTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 23, minutes: 59, seconds: 59 }; // reset
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Timer for active internet session counter
  useEffect(() => {
    let timer: any;
    if (isActivated && sessionTimeLeft > 0) {
      timer = setInterval(() => {
        setSessionTimeLeft((prev) => prev - 1);
        // Randomly simulate bytes downloaded (e.g., 1.5 MB to 7.8 MB per sec)
        setSessionBytes((prev) => prev + (Math.random() * 6.2 + 1.2) / 1024);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isActivated, sessionTimeLeft]);

  // Handle Mock Mpesa Checkout Stimulation
  const handleActivateDeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber) return;
    
    // Safaricom phone verification (Kenya)
    const phoneRegex = /^(?:254|\+254|0)?(7|1)[0-9]{8}$/;
    if (!phoneRegex.test(phoneNumber)) {
      alert("Please enter a valid M-PESA phone number (e.g., 0712345678 or 0112345678)");
      return;
    }

    setIsLoading(true);
    setStatusStep("Sending M-PESA STK Push notification to " + phoneNumber + "...");
    
    setTimeout(() => {
      setStatusStep("STK Prompt popped up! Please check your phone & enter your Safaricom PIN to clear 10 KSH.");
      
      setTimeout(() => {
        setStatusStep("M-PESA transaction acknowledged. Authenticating ticket ID (TXN: TXK9U8W1O)...");
        
        setTimeout(() => {
          setStatusStep("Payment fully cleared! Gateway gates open. Instant internet activated!");
          
          setTimeout(() => {
            setIsLoading(false);
            setIsActivated(true);
            setSessionTimeLeft(18000); // 5 Hours exact
            setSessionBytes(0.0);
          }, 1200);
        }, 1500);
      }, 3000);
    }, 2000);
  };

  // Turn seconds to readable hh:mm:ss format
  const formatTime = (totalSeconds: number) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <section id="deal" className="py-20 relative bg-[#05070A]">
      {/* Background neon lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-1/2 bg-cyan-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-white mb-3">
            LIMITED TIME PROMO
          </h2>
          <p className="text-slate-400 font-light text-sm sm:text-base">
            Are you short on your monthly subscription? Get high-speed micro connectivity loops and surf unlimited for custom study slots.
          </p>
        </div>

        {/* Promo Grid Card */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">
          
          {/* Offer Details Panel */}
          <div className="md:col-span-7 flex flex-col justify-between p-8 sm:p-12 rounded-3xl relative overflow-hidden glassmorphism-heavy border-l-4 border-l-pink-500 shadow-2xl glow-border-pink">
            
            {/* Countdown Banner */}
            <div className="absolute top-0 right-0 bg-pink-600 font-mono text-[10px] sm:text-xs font-bold text-white px-5 py-2 rounded-bl-2xl shadow flex items-center space-x-2">
              <Timer className="w-4 h-4 text-white shrink-0 animate-spin" />
              <span>OFFER EXPIRES IN: {offerTimeLeft.hours}h {offerTimeLeft.minutes}m {offerTimeLeft.seconds}s</span>
            </div>

            <div className="space-y-6 pt-4">
              <span className="inline-flex items-center space-x-2 text-pink-400 text-xs font-mono font-bold tracking-widest uppercase">
                <Sparkles className="w-4 h-4 text-pink-400 shrink-0" />
                <span>🎉 LIMITED TIME STUDENT DEAL</span>
              </span>

              <h3 className="font-display font-black text-3xl sm:text-4xl text-white leading-tight">
                Get 5 Hours of <br />
                <span className="bg-gradient-to-r from-pink-500 to-purple-400 bg-clip-text text-transparent glow-text-pink">
                  Unlimited Internet
                </span>{" "}
                <br />
                For Just <span className="text-cyan-400">10 KSH!</span>
              </h3>

              {/* Benefits checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  "No registration required",
                  "Connect instantly & browse",
                  "Available 24/7 near hostels",
                  "Blazing fast dedicated speeds",
                ].map((benefit, idx) => (
                  <div key={idx} className="flex items-center space-x-3 text-slate-300">
                    <div className="w-5 h-5 rounded-full bg-pink-950/50 border border-pink-500/30 flex items-center justify-center text-pink-400 shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm tracking-wide">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Micro details */}
            <div className="pt-8 border-t border-slate-800/60 mt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="block text-xs font-mono text-slate-500">Service Coverage Name</span>
                <span className="text-xs text-slate-300 font-medium font-mono uppercase">📡 Jennik Student_Free Wifi</span>
              </div>
              <div className="px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-400">
                1 Session = 1 MAC Device Address
              </div>
            </div>
          </div>

          {/* Interactive Payment checkout simulator */}
          <div className="md:col-span-5 flex flex-col justify-center">
            
            {/* If NOT Activated yet - show Checkout Panel */}
            {!isActivated ? (
              <div className="glassmorphism rounded-3xl p-6 sm:p-8 space-y-5 border border-slate-800 relative shadow-2xl">
                
                <div className="text-center pb-2">
                  <h4 className="font-display font-extrabold text-lg text-white">Instant Access Pass</h4>
                  <p className="text-xs text-slate-400">Secure automated billing via Safaricom M-PESA</p>
                </div>

                {isLoading ? (
                  /* Loading transaction feedback steps */
                  <div className="py-10 space-y-6 text-center flex flex-col items-center justify-center">
                    <div className="relative">
                      <div className="w-14 h-14 rounded-full border-4 border-slate-800 border-t-pink-500 animate-spin" />
                      <Wifi className="w-6 h-6 text-pink-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-bounce" />
                    </div>
                    
                    <div className="space-y-2 bg-slate-950/60 rounded-2xl p-4 border border-slate-900">
                      <span className="inline-block text-[10px] font-mono font-bold uppercase py-1 px-3.5 rounded bg-pink-950/40 border border-pink-500/20 text-pink-400">
                        Secure Network Connection
                      </span>
                      <p className="text-xs text-slate-300 font-mono tracking-wide leading-relaxed">
                        {statusStep}
                      </p>
                    </div>
                    
                    <span className="text-[10px] font-mono text-slate-500">
                      Please do not close this window or refresh your browser.
                    </span>
                  </div>
                ) : (
                  /* Standard Checkout Form */
                  <form onSubmit={handleActivateDeal} className="space-y-4">
                    
                    <div className="space-y-2">
                      <label htmlFor="checkout-phone" className="block text-xs font-mono font-bold tracking-wide text-slate-400 uppercase">
                        Safaricom Phone Number
                      </label>
                      <div className="relative">
                        <Smartphone className="w-5 h-5 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
                        <input
                          id="checkout-phone"
                          type="tel"
                          placeholder="0712345678"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          required
                          className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-black border border-slate-800 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-pink-500 text-center font-mono tracking-widest"
                        />
                      </div>
                      <span className="block text-[10px] text-slate-500 font-mono text-center">
                        Formats: 07xxxxxxxx, 01xxxxxxxx, 2547xxxxxxxx 
                      </span>
                    </div>

                    <div className="bg-slate-950/50 rounded-2xl p-4 space-y-2 border border-slate-900">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-slate-500">Access Ticket Volume:</span>
                        <span className="text-slate-300">5 Unlimited Hours</span>
                      </div>
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-slate-500">Account Tariff:</span>
                        <span className="text-slate-300">KSH 10.00 Flat rate</span>
                      </div>
                      <hr className="border-slate-900" />
                      <div className="flex justify-between text-sm font-mono font-bold">
                        <span className="text-cyan-400">Total Deduction:</span>
                        <span className="text-pink-400">KES 10.00</span>
                      </div>
                    </div>

                    <button
                      id="checkout-submit"
                      type="submit"
                      className="w-full py-4 rounded-2xl font-bold uppercase text-xs tracking-wider cursor-pointer btn-neon-cyan text-center"
                    >
                      Pay & Connect Instantly
                    </button>

                    <p className="text-[9px] font-mono text-slate-500 text-center leading-relaxed">
                      * Secured encrypted checkout processing. Transaction fees are 100% paid by Jennik Enterprise.
                    </p>
                  </form>
                )}
              </div>
            ) : (
              /* If Session IS ACTIVE - show countdown stopwatch */
              <div className="glassmorphism rounded-3xl p-6 sm:p-8 space-y-5 border border-pink-500/30 relative shadow-2xl shadow-pink-950/20 text-center animate-pulse-glow">
                
                <div className="absolute top-2.5 right-2 flex space-x-1.5 items-center">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-[9px] font-mono text-emerald-400 font-bold uppercase tracking-wider">Connected</span>
                </div>

                <div className="space-y-1">
                  <h4 className="font-display font-extrabold text-base text-pink-400">ACTIVE STUDENT LOOP</h4>
                  <p className="text-[10px] font-mono text-slate-400">Hardware Session Limit: Connected via MAC Node</p>
                </div>

                {/* Clock ticker */}
                <div className="py-5 bg-black/60 rounded-2xl border border-slate-900/60 p-4 space-y-1">
                  <span className="text-3xl font-mono text-white tracking-widest font-black leading-none bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                    {formatTime(sessionTimeLeft)}
                  </span>
                  <span className="block text-[9px] uppercase tracking-widest font-mono text-slate-500 font-bold">Time remaining</span>
                </div>

                {/* Simulated Gigabytes metric */}
                <div className="grid grid-cols-2 gap-3.5 pt-1">
                  <div className="text-center p-3 rounded-xl bg-slate-950/40 border border-slate-900">
                    <span className="block text-[8px] uppercase tracking-wider font-mono text-slate-500">Loop Speed</span>
                    <span className="text-sm font-bold font-mono text-cyan-400">15.0 Mbps</span>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-slate-950/40 border border-slate-900">
                    <span className="block text-[8px] uppercase tracking-wider font-mono text-slate-500">Downloaded</span>
                    <span className="text-sm font-bold font-mono text-purple-300">{sessionBytes.toFixed(2)} GB</span>
                  </div>
                </div>

                <div className="bg-slate-900/40 rounded-xl p-3 text-[10px] font-mono text-slate-300 flex items-center justify-center space-x-2 border border-slate-800/40">
                  <Heart className="w-3.5 h-3.5 text-pink-500 animate-pulse" />
                  <span>Internet will disconnect after exactly 5 Hours.</span>
                </div>

                <button
                  id="checkout-disconnect"
                  onClick={() => {
                    if (confirm("Are you sure you want to stop this loop? You will lose remaining hours.")) {
                      setIsActivated(false);
                      setPhoneNumber("");
                    }
                  }}
                  className="w-full py-2.5 rounded-xl font-mono text-[10px] font-bold uppercase cursor-pointer text-slate-500 hover:text-pink-500 hover:bg-pink-950/20 transition-all border border-slate-800 hover:border-pink-900/30"
                >
                  Terminate Connection Code
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
