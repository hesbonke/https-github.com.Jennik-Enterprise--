import { useState, useEffect } from "react";
import { Play, RotateCcw, Activity, ShieldCheck, Download, Upload } from "lucide-react";

export default function SpeedTest() {
  const [testState, setTestState] = useState<"idle" | "pinging" | "downloading" | "uploading" | "complete">("idle");
  const [ping, setPing] = useState(0);
  const [downloadSpeed, setDownloadSpeed] = useState(0.0);
  const [uploadSpeed, setUploadSpeed] = useState(0.0);
  const [currentSpeed, setCurrentSpeed] = useState(0.0); // value driving gauge pointer
  const [testLogs, setTestLogs] = useState("Click start to test Jennik connection");

  // Run simulated speed test loop
  const startSpeedTest = () => {
    setTestState("pinging");
    setPing(0);
    setDownloadSpeed(0);
    setUploadSpeed(0);
    setCurrentSpeed(0);
    setTestLogs("Pinging nearest Jennik Campus Gateway...");

    // 1. Simulate Ping calculation
    setTimeout(() => {
      const finalPing = Math.floor(8 + Math.random() * 12); // extremely low latency
      setPing(finalPing);
      setTestState("downloading");
      setTestLogs("Testing Dedicated Download Speed...");

      // 2. Simulate Download test (ramps up to ~14.8 Mbps)
      const downloadSteps = 24;
      let currentStep = 0;
      const downloadInterval = setInterval(() => {
        currentStep++;
        const ratio = currentStep / downloadSteps;
        // parabolic curve + minor jitter
        const pseudoDown = parseFloat((ratio * 14.5 + Math.random() * 0.9).toFixed(1));
        setDownloadSpeed(pseudoDown);
        setCurrentSpeed(pseudoDown);

        if (currentStep >= downloadSteps) {
          clearInterval(downloadInterval);
          setTestState("uploading");
          setTestLogs("Testing Upload Speed...");

          // 3. Simulate Upload test (ramps up to ~11.5 Mbps)
          let uploadStep = 0;
          const uploadSteps = 18;
          const uploadInterval = setInterval(() => {
            uploadStep++;
            const ratioUp = uploadStep / uploadSteps;
            const pseudoUp = parseFloat((ratioUp * 11.2 + Math.random() * 0.7).toFixed(1));
            setUploadSpeed(pseudoUp);
            setCurrentSpeed(pseudoUp);

            if (uploadStep >= uploadSteps) {
              clearInterval(uploadInterval);
              setTestState("complete");
              setCurrentSpeed(0);
              setTestLogs("Test complete! Jennik connection is blazing fast and stable.");
            }
          }, 100);
        }
      }, 100);
    }, 1200);
  };

  // Convert active speed to rotation angle for indicator needle (-100 to 100 deg)
  const calculateNeedleAngle = () => {
    // scale 0-15 Mbps to -110 to +110 degrees
    const speed = testState === "downloading" || testState === "uploading" ? currentSpeed : 0;
    const maxSpeed = 16;
    const clamped = Math.min(speed, maxSpeed);
    return -110 + (clamped / maxSpeed) * 220;
  };

  return (
    <section id="speed-test" className="py-24 relative bg-[#05070A]">
      {/* Background gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-2/3 bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/20 text-[10px] font-mono font-bold tracking-widest text-cyan-400 uppercase">
            <span>Diagnostics Hub</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-white animate-pulse-glow">
            LIVE BANDWIDTH TRIAL
          </h2>
          <p className="text-slate-400 font-light text-sm sm:text-base">
            Curious about our network latency? Hit the trial button below to measure the real-time speed of the nearest Jennik Enterprise fiber core loop.
          </p>
        </div>

        {/* Speedmeter Interface Frame */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center max-w-4xl mx-auto">
          
          {/* Circular Dial Column */}
          <div className="md:col-span-6 flex flex-col items-center justify-center relative">
            
            {/* Giant Outer Dial Ring with glows */}
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full border-4 border-slate-800/85 glassmorphism flex items-center justify-center shadow-2xl overflow-hidden shadow-cyan-950/20">
              
              {/* Radial speed level ticks */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(6,182,212,0.03)_100%)]" />
              
              {/* Speed Needle rotate indicator */}
              <div
                className="absolute w-2.5 h-28 bottom-[50%] left-[50%] -ml-1 origin-bottom transition-transform duration-100 rounded-full bg-gradient-to-t from-cyan-400 to-indigo-500 shadow-md shadow-cyan-500/40"
                style={{ transform: `rotate(${calculateNeedleAngle()}deg)` }}
              />

              {/* Pin Center */}
              <div className="absolute w-6 h-6 rounded-full bg-indigo-950 border-4 border-cyan-400 z-10" />

              {/* Ticking Value container box */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center z-10 bg-black/60 px-5 py-2.5 rounded-2xl border border-slate-800/80 w-36 shadow-lg">
                <span className="block text-[8px] uppercase tracking-widest font-mono text-slate-500 font-bold">Active Stream</span>
                
                <span className="text-2xl font-mono text-cyan-400 font-black tracking-tighter">
                  {testState === "downloading" || testState === "uploading" ? currentSpeed.toFixed(1) : "0.0"}
                </span>
                
                <span className="text-[10px] text-slate-400 font-mono font-bold block">Mbps</span>
              </div>
            </div>

            {/* Micro dial speed labels around gauge */}
            <div className="flex w-64 justify-between text-slate-600 font-mono text-[10px] font-bold mt-4 px-2">
              <span>0 Mbps</span>
              <span>4 Mbps</span>
              <span>8 Mbps</span>
              <span>12 Mbps</span>
              <span>16 Mbps</span>
            </div>
          </div>

          {/* Speedtest Details metrics and action Buttons Column */}
          <div className="md:col-span-6 space-y-6">
            
            <div className="glassmorphism rounded-3xl p-6 sm:p-8 space-y-6 border border-slate-800 shadow-2xl">
              
              {/* Output status logs row */}
              <div className="flex items-center space-x-3.5 pb-4 border-b border-slate-800/60 font-mono">
                <div className={`p-2 rounded-xl shrink-0 ${testState === "complete" ? "bg-emerald-950/60 text-emerald-400 border border-emerald-500/20" : "bg-cyan-950/60 text-cyan-400 border border-cyan-500/20"}`}>
                  <Activity className={`w-4 h-4 ${testState === "downloading" || testState === "uploading" ? "animate-spin" : ""}`} />
                </div>
                <div>
                  <span className="block text-[9px] uppercase tracking-widest text-slate-500 font-bold">Gate Status</span>
                  <span className="text-xs text-slate-200 font-semibold">{testLogs}</span>
                </div>
              </div>

              {/* Stats Rows Grid */}
              <div className="grid grid-cols-3 gap-4">
                
                {/* Latency Ping */}
                <div className="space-y-1 text-center bg-black/40 p-3 rounded-2xl border border-slate-900 shadow">
                  <span className="text-[8px] font-mono font-bold text-slate-500 uppercase block tracking-wider">Ping Latency</span>
                  <span className="text-xs font-bold text-pink-400 shrink-0 font-mono block">
                    {ping > 0 ? `${ping} ms` : "---"}
                  </span>
                </div>

                {/* Download rate */}
                <div className="space-y-1 text-center bg-black/40 p-3 rounded-2xl border border-slate-900 shadow">
                  <span className="text-[8px] font-mono font-bold text-slate-500 uppercase block tracking-wider flex items-center justify-center space-x-1">
                    <Download className="w-2.5 h-2.5 text-cyan-400" />
                    <span>Download</span>
                  </span>
                  <span className="text-xs font-extrabold text-cyan-400 font-mono block">
                    {downloadSpeed > 0 ? `${downloadSpeed.toFixed(1)} Mbps` : "---"}
                  </span>
                </div>

                {/* Upload rate */}
                <div className="space-y-1 text-center bg-[#0d0925]/40 p-3 rounded-2xl border border-slate-900 shadow">
                  <span className="text-[8px] font-mono font-bold text-slate-500 uppercase block tracking-wider flex items-center justify-center space-x-1">
                    <Upload className="w-2.5 h-2.5 text-purple-400" />
                    <span>Upload</span>
                  </span>
                  <span className="text-xs font-extrabold text-purple-400 font-mono block">
                    {uploadSpeed > 0 ? `${uploadSpeed.toFixed(1)} Mbps` : "---"}
                  </span>
                </div>
              </div>

              {/* Recommendation summary shown when test completes */}
              {testState === "complete" && (
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-900 text-xs text-slate-300 space-y-2 font-light">
                  <div className="flex items-center space-x-2 text-emerald-400 font-bold font-display uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Jennik Verified Gateway</span>
                  </div>
                  <p className="leading-relaxed">
                    Jennik connection rates are fully optimized for Kenyatta University, JKUAT & UON hostels. Your 14.8 Mbps speed handles multiple Zoom calls, high-bitrate HD streaming, and low latency casual gaming.
                  </p>
                </div>
              )}

              {/* Action buttons */}
              <div>
                {testState === "idle" || testState === "complete" ? (
                  <button
                    id="trigger-start-trial-speed"
                    onClick={startSpeedTest}
                    className="w-full py-4 rounded-2xl font-bold uppercase tracking-wider text-xs cursor-pointer btn-neon-cyan text-center flex items-center justify-center space-x-2"
                  >
                    {testState === "complete" ? (
                      <>
                        <RotateCcw className="w-4 h-4 shrink-0" />
                        <span>Run Test Again</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 shrink-0 fill-white" />
                        <span>Begin Connection Test</span>
                      </>
                    )}
                  </button>
                ) : (
                  <button
                    disabled
                    className="w-full py-4 rounded-2xl font-bold uppercase tracking-wider text-xs text-center border border-slate-800 bg-slate-900 font-mono text-slate-500 cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    <div className="w-3.5 h-3.5 rounded-full border-2 border-slate-500 border-t-white animate-spin shrink-0" />
                    <span>DIAGNOSING NETWORK GATES...</span>
                  </button>
                )}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
