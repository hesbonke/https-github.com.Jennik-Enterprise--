import { useState } from "react";
import { CAMPUSES } from "../data";
import { MapPin, Search, Wifi, CheckCircle2, AlertTriangle, Radio } from "lucide-react";

export default function CoverageMap() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCampus, setSelectedCampus] = useState(CAMPUSES[0]);

  // Filter campuses by search matching
  const filteredCampuses = CAMPUSES.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.abbreviation.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="coverage" className="py-24 relative bg-[#05070A]">
      {/* Background visual graphics */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-1/2 bg-purple-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/20 text-[10px] font-mono font-bold tracking-widest text-purple-300 uppercase">
            <span>Coverage Mapping</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-white mb-3">
            📍 NEAR CAMPUS COVERAGE AREAS
          </h2>
          <p className="text-slate-400 font-light text-sm sm:text-base leading-relaxed">
            Jennik operates dense fiber trunk node gates targeting prominent Kenyan university circles. Select your campus residential region below to confirm coverage.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">
          
          {/* Diagnostic select & search left Column */}
          <div className="lg:col-span-4 space-y-4 flex flex-col justify-between">
            
            <div className="glassmorphism rounded-3xl p-5 border border-slate-800 space-y-4 shadow-xl">
              <span className="block text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
                Search & Select Campus
              </span>
              
              {/* Search bar */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="e.g. JKUAT, KU, Nairobi..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black border border-slate-800 text-xs text-white focus:outline-none focus:border-purple-500 placeholder-slate-600 font-mono"
                />
              </div>

              {/* Campus Selector Buttons list */}
              <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                {filteredCampuses.length > 0 ? (
                  filteredCampuses.map((campus) => (
                    <button
                      key={campus.id}
                      onClick={() => setSelectedCampus(campus)}
                      className={`w-full text-left p-3 rounded-xl text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                        selectedCampus.id === campus.id
                          ? "bg-purple-950/50 border border-purple-500/30 text-purple-300 shadow-inner"
                          : "bg-slate-900/40 border border-slate-800/60 text-slate-300 hover:text-white hover:bg-slate-800/40"
                      }`}
                    >
                      <span className="truncate pr-2">{campus.name}</span>
                      <span className="px-2 py-0.5 rounded bg-black/60 font-mono text-[9px] text-cyan-400 border border-cyan-500/10 shrink-0">
                        {campus.abbreviation}
                      </span>
                    </button>
                  ))
                ) : (
                  <div className="text-center py-4 text-xs font-mono text-slate-600">
                    No covered campuses found.
                  </div>
                )}
              </div>
            </div>

            {/* Support helpline indicator */}
            <div className="p-5 rounded-3xl bg-slate-950/40 border border-slate-900 flex items-center justify-between font-mono text-[10px] text-slate-400">
              <div>
                <span>Don't see your hostel?</span>
                <span className="block font-bold text-slate-300 mt-0.5">Call 0713 878 616</span>
              </div>
              <Radio className="w-5 h-5 text-pink-500 animate-ping shrink-0" />
            </div>

          </div>

          {/* Interactive coverage and diagnostic reports */}
          <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
            
            {/* Simulated Live status card */}
            <div className="glassmorphism p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-purple-950/40 px-4 py-2 rounded-bl-xl font-mono text-[9px] font-bold text-cyan-400 border-l border-b border-purple-500/20">
                ACTIVE GATEWAY DIAGNOSTIC REPORT
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-2 gap-4">
                <div>
                  <h4 className="font-display font-black text-xl text-white tracking-wide">
                    {selectedCampus.name}
                  </h4>
                  <p className="text-xs text-slate-400 flex items-center mt-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-500 mr-1.5 shrink-0" />
                    <span>{selectedCampus.location}</span>
                  </p>
                </div>

                <div className="flex items-center space-x-2 bg-emerald-950/60 border border-emerald-500/20 px-3.5 py-1.5 rounded-full text-[10px] font-mono text-emerald-400 font-extrabold uppercase shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Network Signal Online</span>
                </div>
              </div>

              {/* Specs parameters grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                
                {/* Latency Ping speed */}
                <div className="p-4 rounded-2xl bg-black/40 border border-slate-900/60 text-center">
                  <span className="block text-[9px] font-mono text-slate-500 uppercase font-bold tracking-widest">Signal Strength</span>
                  <span className="text-sm font-bold text-cyan-400 font-mono mt-1 block flex items-center justify-center space-x-1">
                    <Wifi className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{selectedCampus.signalStrength}</span>
                  </span>
                </div>

                {/* Avg speed */}
                <div className="p-4 rounded-2xl bg-black/40 border border-slate-900/60 text-center">
                  <span className="block text-[9px] font-mono text-slate-500 uppercase font-bold tracking-widest">Avg Gateway Speed</span>
                  <span className="text-sm font-extrabold text-purple-300 font-mono mt-1 block">
                    {selectedCampus.avgSpeed}
                  </span>
                </div>

                {/* Deployment Status */}
                <div className="p-4 rounded-2xl bg-black/40 border border-slate-900/60 text-center col-span-2 sm:col-span-1">
                  <span className="block text-[9px] font-mono text-slate-500 uppercase font-bold tracking-widest">Deployment Status</span>
                  <span className="text-sm font-bold text-slate-200 mt-1 block">
                    {selectedCampus.status}
                  </span>
                </div>

              </div>

              {/* Google Maps mock placeholder box with futuristic fiber blueprint representation */}
              <div className="relative h-44 rounded-2xl bg-black overflow-hidden border border-slate-900/80 shadow-inner flex items-center justify-center">
                
                {/* Cyber network map drawing vector layers */}
                <div className="absolute inset-0 bg-radial-gradient-purple opacity-40" />
                
                {/* Graphic layout gridlines representing network nodes */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(6,182,212,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(6,182,212,0.04)_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
                
                {/* Floating fiber nodes lines connecting of different points */}
                <svg className="absolute inset-0 w-full h-full opacity-35" xmlns="http://www.w3.org/2000/svg">
                  <path d="M50 120 Q 200 40 380 140 T 700 80" fill="none" stroke="rgba(168, 85, 247, 0.6)" strokeWidth="2" strokeDasharray="5,5" />
                  <path d="M100 60 Q 300 160 500 40 T 750 120" fill="none" stroke="rgba(6, 182, 212, 0.6)" strokeWidth="1" strokeDasharray="3,3" />
                </svg>

                {/* Floating point labels representing simulated transmitters */}
                <div className="absolute top-[40%] left-[30%] flex flex-col items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping absolute" />
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                  <span className="px-2 py-0.5 rounded bg-black/90 text-[8px] font-mono text-cyan-300 mt-1.5 border border-cyan-400/20">
                    Transmitter JNK-01 ({selectedCampus.abbreviation})
                  </span>
                </div>

                <div className="absolute bottom-[25%] right-[25%] flex flex-col items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-500 animate-ping absolute" />
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
                  <span className="px-2 py-0.5 rounded bg-black/90 text-[8px] font-mono text-purple-300 mt-1.5 border border-purple-400/20">
                    Fiber Core Node-8
                  </span>
                </div>

                {/* Maps placeholder label overlay */}
                <div className="absolute bottom-3 left-4 bg-black/85 px-3 py-1.5 rounded-lg border border-slate-800 text-[10px] font-mono text-slate-400 flex items-center space-x-2">
                  <MapPin className="w-3.5 h-3.5 text-pink-500 shrink-0" />
                  <span>Google Maps Coverage Blueprint Placeholder</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
