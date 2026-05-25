import { useState, useEffect } from "react";
import { Menu, X, Wifi, Phone } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState("hero");

  // Handle scroll detection for glass background and active section monitoring
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active link checking
      const sections = ["hero", "deal", "why-choose-us", "plans", "speed-test", "coverage", "faqs", "contact"];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveTab(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", id: "hero" },
    { label: "Promo Deal", id: "deal" },
    { label: "Why Us", id: "why-choose-us" },
    { label: "Internet Plans", id: "plans" },
    { label: "Speed Test", id: "speed-test" },
    { label: "Campus Signal", id: "coverage" },
    { label: "FAQs", id: "faqs" },
    { label: "Contact", id: "contact" },
  ];

  const handleScrollToSegment = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 85,
        behavior: "smooth",
      });
      setActiveTab(id);
    }
  };

  return (
    <nav
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "py-3 glassmorphism-heavy shadow-2xl shadow-indigo-950/20"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <div 
            id="brand-logo"
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => handleScrollToSegment("hero")}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:shadow-cyan-400/40 transition-all duration-300">
              <Wifi className="w-5 h-5 text-white animate-pulse" />
            </div>
            <div>
              <span className="font-display font-black text-xl tracking-wider bg-gradient-to-r from-white via-slate-100 to-purple-400 bg-clip-text text-transparent group-hover:from-cyan-400 group-hover:to-purple-400 transition-all duration-300">
                JENNIK
              </span>
              <span className="block text-[9px] tracking-[4px] font-mono text-cyan-400 font-bold leading-none">
                ENTERPRISE
              </span>
            </div>
          </div>

          {/* Desktop Links */}
          <div id="desktop-menu" className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleScrollToSegment(item.id)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium tracking-wide transition-all duration-200 cursor-pointer ${
                  activeTab === item.id
                    ? "text-cyan-400 bg-cyan-950/30 font-semibold shadow-inner shadow-cyan-500/10 border border-cyan-500/20"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/40"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* CTA Phone & Mobile Menu Toggle */}
          <div className="flex items-center space-x-3">
            <a
              href="tel:0713878616"
              id="nav-hotline-btn"
              className="hidden sm:flex items-center space-x-2 px-3.5 py-1.5 rounded-lg bg-indigo-950/40 border border-indigo-500/20 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/30 transition-all text-xs font-mono font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-cyan-400 animate-bounce" />
              <span>0713 878 616</span>
            </a>

            <button
              id="cta-connect-link"
              onClick={() => handleScrollToSegment("plans")}
              className="px-4 py-2 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer btn-neon-purple shrink-0"
            >
              Get Connected
            </button>

            {/* Mobile menu button */}
            <button
              id="mobile-menu-burger"
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/40 focus:outline-none transition-all cursor-pointer"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        id="mobile-drawer-portal"
        className={`lg:hidden fixed inset-y-0 right-0 w-72 max-w-sm glassmorphism-heavy z-50 p-6 flex flex-col justify-between shadow-2xl shadow-black/80 border-l border-slate-800 transition-all duration-300 transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center text-white font-bold">
                <Wifi className="w-4 h-4" />
              </div>
              <span className="font-display font-bold text-lg text-white">JENNIK</span>
            </div>
            <button
              id="drawer-close"
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div id="drawer-links" className="space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleScrollToSegment(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl block text-sm font-medium transition-all ${
                  activeTab === item.id
                    ? "text-cyan-400 bg-cyan-950/40 border border-cyan-500/20"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/20"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4 pt-6 border-t border-slate-800/60">
          <div className="text-center font-mono text-xs text-slate-400">
            Need fast support?
          </div>
          <a
            href="tel:0713878616"
            className="flex items-center justify-center space-x-2 w-full py-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800 transition-all"
          >
            <Phone className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-bold text-white">0713 878 616</span>
          </a>
        </div>
      </div>

      {/* Backdrop for mobile drawer */}
      {isOpen && (
        <div
          id="drawer-backdrop"
          onClick={() => setIsOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300"
        />
      )}
    </nav>
  );
}
