import React, { useState } from "react";
import { PLANS } from "../data";
import { Check, Sparkles, X, Smartphone, MapPin, Calendar, Clock, Smile } from "lucide-react";

export default function InternetPlans() {
  const [billingPeriod, setBillingPeriod] = useState<"Monthly" | "Weekly">("Monthly");
  
  // Modal ordering form state
  const [selectedPlan, setSelectedPlan] = useState<any | null>(null);
  const [orderName, setOrderName] = useState("");
  const [orderPhone, setOrderPhone] = useState("");
  const [orderHostel, setOrderHostel] = useState("");
  const [orderDate, setOrderDate] = useState("");
  const [isBookingLoading, setIsBookingLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [ticketId, setTicketId] = useState("");

  // Calculate pricing adjustments for weekly billing conversion
  const getPlanPrice = (baseMonthlyPrice: number) => {
    if (billingPeriod === "Weekly") {
      // 7mbps -> 500 KES, 10mbps -> 700 KES, 15mbps -> 950 KES
      if (baseMonthlyPrice === 1500) return 500;
      if (baseMonthlyPrice === 2000) return 700;
      return 950;
    }
    return baseMonthlyPrice;
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderName || !orderPhone || !orderHostel) return;

    // Direct phone validation
    const phoneRegex = /^(?:254|\+254|0)?(7|1)[0-9]{8}$/;
    if (!phoneRegex.test(orderPhone)) {
      alert("Please enter a valid Safaricom contact number (e.g., 0712345678)");
      return;
    }

    setIsBookingLoading(true);

    setTimeout(() => {
      // Create mock ticket ID
      const randomTicketNum = Math.floor(100000 + Math.random() * 90000);
      setTicketId(`JNK-TKT-${randomTicketNum}`);
      setIsBookingLoading(false);
      setBookingSuccess(true);
    }, 1800);
  };

  const closeBookingModal = () => {
    setSelectedPlan(null);
    setBookingSuccess(false);
    setOrderName("");
    setOrderPhone("");
    setOrderHostel("");
    setOrderDate("");
  };

  return (
    <section id="plans" className="py-24 relative bg-[#05070A]">
      {/* Absolute floating lights */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Headline */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/20 text-[10px] font-mono font-bold tracking-widest text-purple-300 uppercase">
            <span>UNLIMITED SELECTION</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-white animate-pulse-glow">
            CHOOSE YOUR INTERNET TIER
          </h2>
          <p className="text-slate-400 font-light text-sm sm:text-base">
            No limits, no data limits, zero capping, and zero throttles. Pick a monthly speed plan modeled specifically around your workload.
          </p>

          {/* Billing Toggle (Monthly / Weekly) */}
          <div className="pt-2 flex justify-center">
            <div className="inline-flex p-1 rounded-2xl bg-black border border-slate-800">
              <button
                onClick={() => setBillingPeriod("Monthly")}
                className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                  billingPeriod === "Monthly"
                    ? "bg-purple-600 text-white shadow-lg shadow-purple-500/10"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Monthly Packages
              </button>
              <button
                onClick={() => setBillingPeriod("Weekly")}
                className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                  billingPeriod === "Weekly"
                    ? "bg-purple-600 text-white shadow-lg shadow-purple-500/10"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Weekly Bundles
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {PLANS.map((plan) => {
            const currentPrice = getPlanPrice(plan.cost);
            return (
              <div
                key={plan.id}
                className={`group flex flex-col justify-between rounded-3xl p-8 transition-all duration-300 transform hover:-translate-y-2 relative ${
                  plan.popular
                    ? "bg-gradient-to-b from-cyan-500/10 to-transparent border border-cyan-500/40 shadow-2xl shadow-cyan-950/20"
                    : plan.id === "plan-1"
                    ? "bg-white/5 border border-white/10 hover:border-cyan-500/50"
                    : "bg-white/5 border border-white/10 hover:border-purple-500/50"
                }`}
              >
                {/* Popularity Badge floating */}
                {plan.popular && (
                  <div className="absolute -top-3.5 right-0 bg-cyan-500 text-black text-[10px] font-black px-3 py-1 rounded-bl-xl uppercase tracking-widest flex items-center space-x-1 shadow-lg shadow-cyan-500/10">
                    <Sparkles className="w-3 h-3 text-black shrink-0" />
                    <span>Popular</span>
                  </div>
                )}

                <div className="space-y-6">
                  {/* Title & Tagline */}
                  <div className="space-y-1 text-center md:text-left">
                    <span className="text-[10px] font-mono text-slate-500 tracking-widest uppercase block">
                      {plan.name}
                    </span>
                    <h3 className="font-display font-extrabold text-2xl text-white">
                      {plan.speed}
                    </h3>
                    <p className="text-xs text-slate-400 italic">{plan.tagline}</p>
                  </div>

                  {/* Pricing Display */}
                  <div className="text-center py-4 bg-black/40 rounded-2xl border border-slate-900 flex flex-col justify-center">
                    <span className="block text-[10px] uppercase font-mono tracking-widest text-slate-500">Subscription Price</span>
                    <div className="text-3xl font-mono font-black text-white mt-1">
                      <span className="text-xs font-semibold text-slate-400 mr-1">KES</span>
                      <span className={plan.popular ? "text-purple-300" : "text-cyan-400"}>
                        {currentPrice.toLocaleString()}
                      </span>
                      <span className="text-xs font-bold text-slate-400 ml-1">
                        / {billingPeriod === "Monthly" ? "Month" : "Week"}
                      </span>
                    </div>
                  </div>

                  {/* Features listing */}
                  <div className="space-y-3.5 pt-2">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start space-x-3 text-slate-300 text-sm">
                        <div className={`mt-0.5 w-4 h-4 rounded px-0.5 border flex items-center justify-center shrink-0 ${
                          plan.popular 
                            ? "bg-purple-950/60 border-purple-500/30 text-purple-400"
                            : "bg-cyan-950/60 border-cyan-500/30 text-cyan-400"
                        }`}>
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-xs sm:text-sm tracking-wide leading-tight">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Get started link trigger */}
                <div className="pt-8">
                  <button
                    id={`plans-order-trigger-${plan.id}`}
                    onClick={() => setSelectedPlan({ ...plan, price: currentPrice })}
                    className={`w-full py-3.5 rounded-2xl font-bold uppercase tracking-wider text-xs transition-all cursor-pointer text-center ${
                      plan.popular
                        ? "btn-neon-purple shadow-lg shadow-purple-500/20"
                        : "bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800 text-slate-200 hover:text-white"
                    }`}
                  >
                    Get Started & Setup
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Booking Portal Overlay Modal */}
        {selectedPlan && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="relative w-full max-w-xl glassmorphism-heavy rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl border border-purple-500/20 max-h-[90vh] overflow-y-auto">
              
              {/* Close Button */}
              <button
                id="modal-close-times"
                onClick={closeBookingModal}
                className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/40 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="text-center pb-2 border-b border-slate-800/60">
                <span className="text-[10px] font-mono font-bold uppercase px-3 py-1 rounded bg-purple-950/50 border border-purple-500/20 text-purple-400">
                  Technician Installation Booking
                </span>
                <h4 className="font-display font-black text-xl text-white mt-3">
                  Activate Jennik {selectedPlan.speed} plan
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Secure your 0 KES Router configuration setup slot today!
                </p>
              </div>

              {bookingSuccess ? (
                /* Success feedback component */
                <div className="py-8 text-center space-y-6 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-400 flex items-center justify-center text-emerald-400 animate-bounce">
                    <Smile className="w-8 h-8" />
                  </div>
                  
                  <div className="space-y-2 max-w-md">
                    <h5 className="font-display font-black text-lg text-white">ORDER SUBMITTED SUCCESSFULLY!</h5>
                    <p className="text-xs text-slate-300">
                      Hi <span className="text-cyan-400 font-bold">{orderName}</span>, your subscription is queued. An install technician will Call you at <span className="text-cyan-400 font-bold">{orderPhone}</span> shortly.
                    </p>
                  </div>

                  {/* Booking Receipt info */}
                  <div className="w-full text-left bg-slate-950/60 rounded-2xl p-5 border border-slate-900 space-y-3 font-mono text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Service Ticket:</span>
                      <span className="text-cyan-400 font-bold">{ticketId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Chosen Plan:</span>
                      <span className="text-slate-300">{selectedPlan.speed} ({billingPeriod})</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Hostel location:</span>
                      <span className="text-slate-300 truncate max-w-[200px]">{orderHostel}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Tariff Code:</span>
                      <span className="text-purple-300">KES {selectedPlan.price.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Setup Installation:</span>
                      <span className="text-emerald-400 font-bold">FREE (0 KES)</span>
                    </div>
                  </div>

                  <button
                    id="booking-dismiss"
                    onClick={closeBookingModal}
                    className="w-full py-3.5 rounded-2xl font-bold uppercase text-xs btn-neon-purple cursor-pointer text-center"
                  >
                    Great, Done
                  </button>
                </div>
              ) : (
                /* Submission Checkout Order form details */
                <form onSubmit={handleOrderSubmit} className="space-y-4">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="order-name" className="block text-[10px] font-mono text-slate-400 uppercase font-bold">Your Official Name</label>
                      <input
                        id="order-name"
                        type="text"
                        required
                        placeholder="e.g. Kelvin Kiptum"
                        value={orderName}
                        onChange={(e) => setOrderName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-black border border-slate-800 text-sm text-white focus:outline-none focus:border-purple-500"
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label htmlFor="order-phone" className="block text-[10px] font-mono text-slate-400 uppercase font-bold">Safaricom Booking Phone</label>
                      <div className="relative">
                        <Smartphone className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="order-phone"
                          type="tel"
                          required
                          placeholder="e.g. 0713878616"
                          value={orderPhone}
                          onChange={(e) => setOrderPhone(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-black border border-slate-800 text-sm text-white focus:outline-none focus:border-purple-500 font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Hostel Location */}
                    <div className="space-y-1.5">
                      <label htmlFor="order-hostel" className="block text-[10px] font-mono text-slate-400 uppercase font-bold">Full Hostel / Room Address</label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="order-hostel"
                          type="text"
                          required
                          placeholder="Hostel, Floor, Room No."
                          value={orderHostel}
                          onChange={(e) => setOrderHostel(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-black border border-slate-800 text-sm text-white focus:outline-none focus:border-purple-500"
                        />
                      </div>
                    </div>

                    {/* Preferred Date */}
                    <div className="space-y-1.5">
                      <label htmlFor="order-date" className="block text-[10px] font-mono text-slate-400 uppercase font-bold">Appointment Date</label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="order-date"
                          type="date"
                          required
                          value={orderDate}
                          onChange={(e) => setOrderDate(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-black border border-slate-800 text-sm text-white focus:outline-none focus:border-purple-500 font-mono text-slate-400"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Summary Box */}
                  <div className="bg-slate-950/80 rounded-2xl p-4 border border-slate-900 space-y-2 text-xs font-mono">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Selected package:</span>
                      <span className="text-white font-bold">{selectedPlan.speed} ({billingPeriod})</span>
                    </div>
                    <div className="flex justify-between font-bold">
                      <span className="text-cyan-400">Total tariff to pay:</span>
                      <span className="text-pink-400">KES {selectedPlan.price.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    id="booking-submit-pass"
                    type="submit"
                    disabled={isBookingLoading}
                    className="w-full py-4 rounded-2xl font-bold uppercase text-xs tracking-wider btn-neon-purple cursor-pointer text-center flex items-center justify-center space-x-2"
                  >
                    {isBookingLoading ? (
                      <>
                        <Clock className="w-4 h-4 animate-spin" />
                        <span>Verifying Free Setup Availability...</span>
                      </>
                    ) : (
                      <span>Book Free Setup Today</span>
                    )}
                  </button>

                  <p className="text-[10px] text-slate-500 font-mono text-center">
                    * Booking a setup slot is completely free. Payment is only due after successful device installation.
                  </p>
                </form>
              )}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
