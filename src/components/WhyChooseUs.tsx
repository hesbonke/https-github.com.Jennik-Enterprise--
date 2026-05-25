import { FEATURES } from "../data";
import { Zap, ShieldAlert, Coins, Wrench, PhoneCall, MapPin } from "lucide-react";

export default function WhyChooseUs() {
  
  // Custom resolver to map static JSON string back to live Lucide Icons
  const resolveIcon = (name: string, colorClass: string) => {
    switch (name) {
      case "Zap":
        return <Zap className={`w-6 h-6 ${colorClass}`} />;
      case "ShieldAlert":
        return <ShieldAlert className={`w-6 h-6 ${colorClass}`} />;
      case "Coins":
        return <Coins className={`w-6 h-6 ${colorClass}`} />;
      case "Wrench":
        return <Wrench className={`w-6 h-6 ${colorClass}`} />;
      case "PhoneCall":
        return <PhoneCall className={`w-6 h-6 ${colorClass}`} />;
      case "MapPin":
        return <MapPin className={`w-6 h-6 ${colorClass}`} />;
      default:
        return <Zap className={`w-6 h-6 ${colorClass}`} />;
    }
  };

  // Give each key index its own custom glowing styling theme (cyan, purple, pink, etc.)
  const getThemeClass = (idx: number) => {
    const themes = [
      { border: "hover:border-cyan-500/40 hover:shadow-cyan-500/5", glow: "text-cyan-400 bg-cyan-950/40 border border-cyan-500/20" },
      { border: "hover:border-purple-500/40 hover:shadow-purple-500/5", glow: "text-purple-400 bg-purple-950/40 border border-purple-500/20" },
      { border: "hover:border-pink-500/40 hover:shadow-pink-500/5", glow: "text-pink-400 bg-pink-950/40 border border-pink-500/20" },
      { border: "hover:border-cyan-500/40 hover:shadow-cyan-500/5", glow: "text-cyan-400 bg-cyan-950/40 border border-cyan-500/20" },
      { border: "hover:border-purple-500/40 hover:shadow-purple-500/5", glow: "text-purple-400 bg-purple-950/40 border border-purple-500/20" },
      { border: "hover:border-pink-500/40 hover:shadow-pink-500/5", glow: "text-pink-400 bg-pink-950/40 border border-pink-500/20" },
    ];
    return themes[idx % themes.length];
  };

  return (
    <section id="why-choose-us" className="py-24 relative bg-[#05070A]">
      {/* Absolute backgrounds decoration */}
      <div className="absolute top-1/3 left-10 w-[300px] h-[300px] bg-purple-600/5 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-[300px] h-[300px] bg-cyan-600/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/20 text-[10px] font-mono font-bold tracking-widest text-cyan-400 uppercase">
            <span>Core Advantages</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-white">
            WHY UNIVERSITY STUDENTS CHOOSE US
          </h2>
          <p className="text-slate-400 font-light text-sm sm:text-base leading-relaxed">
            Standard ISP contracts are built for massive homes and corporate boards. We build internet loops around the rapid work-study-life semesters of modern college students.
          </p>
        </div>

        {/* Features Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {FEATURES.map((feat, i) => {
            const theme = getThemeClass(i);
            return (
              <div
                key={feat.id}
                className={`group p-6 sm:p-8 rounded-3xl glassmorphism transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between ${theme.border} hover:shadow-xl`}
              >
                <div className="space-y-5">
                  {/* Floating Icon Frame with specific glows */}
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110 ${theme.glow}`}>
                    {resolveIcon(feat.iconName, "")}
                  </div>

                  {/* Feature Content */}
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-lg text-white group-hover:text-cyan-400 transition-colors">
                      {feat.title}
                    </h3>
                    <p className="text-slate-400 text-sm font-light leading-relaxed group-hover:text-slate-300 transition-colors">
                      {feat.desc}
                    </p>
                  </div>
                </div>

                {/* Sub-indicator */}
                <div className="mt-6 pt-4 border-t border-slate-900 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-[10px] font-mono text-cyan-500 uppercase font-bold tracking-widest">
                    Coverage Ready
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
