/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ActiveDeal from "./components/ActiveDeal";
import WhyChooseUs from "./components/WhyChooseUs";
import InternetPlans from "./components/InternetPlans";
import SpeedTest from "./components/SpeedTest";
import CoverageMap from "./components/CoverageMap";
import FAQAndTestimonials from "./components/FAQAndTestimonials";
import ContactAndFooter from "./components/ContactAndFooter";
import ChatWidget from "./components/ChatWidget";

export default function App() {
  return (
    <div id="jennik-enterprise-app" className="min-h-screen flex flex-col justify-between bg-[#030014]">
      {/* Dynamic Background Noise/Filter lines */}
      <div className="fixed inset-0 pointer-events-none z-50 bg-[radial-gradient(circle_at_top,transparent_60%,#030014_100%)] mix-blend-multiply opacity-40" />
      
      {/* Floating interactive support widgets */}
      <ChatWidget />

      {/* Main Structural Layout sections */}
      <header>
        <Navbar />
      </header>

      <main className="flex-grow">
        <Hero />
        <ActiveDeal />
        <WhyChooseUs />
        <InternetPlans />
        <SpeedTest />
        <CoverageMap />
        <FAQAndTestimonials />
      </main>

      <ContactAndFooter />
    </div>
  );
}
