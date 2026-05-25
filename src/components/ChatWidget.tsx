import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Cpu, Calendar, Smartphone, Wifi, Loader2 } from "lucide-react";
import { Message } from "../types";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome-msg",
      sender: "bot",
      text: "Habari! 👋 I am JenAI, your Jennik Enterprise campus support virtual dispatcher. Ask me anything about our monthly packages (7/10/15 Mbps), the 10 KSH Unlimited Deal, Mpesa setup, or hostel installation schedules near your campus!",
      timestamp: new Date(),
    },
  ]);
  
  const bottomRef = useRef<HTMLDivElement>(null);

  // Automatically scroll bottom-wards on new entries
  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, isTyping]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();
    setInput("");
    
    // 1. Add User message
    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: userText,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    try {
      // 2. Fetch from Express server-side Gemini wrapper
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.sender === "user" ? "user" : "model",
            text: m.text,
          })),
        }),
      });

      const data = await response.json();
      setIsTyping(false);

      // 3. Add Model response
      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: data.reply || "I didn't quite get that. Could you please check with our campus dispatchers at 0713 878 616?",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error("Failed to query API chatbot:", err);
      setIsTyping(false);
      
      const errorMsg: Message = {
        id: `bot-err-${Date.now()}`,
        sender: "bot",
        text: "Apologies! I am currently experiencing connection lag. For immediate billing, M-PESA setup, or free router installation slots, please call or WhatsApp our human dispatcher directly at 0713 878 616.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    }
  };

  return (
    <div id="ai-chat-widget-portal" className="fixed bottom-6 right-6 z-40 font-sans">
      
      {/* Expanded chat drawer */}
      {isOpen && (
        <div className="w-[320px] sm:w-[360px] h-[480px] rounded-3xl glassmorphism-heavy border border-purple-500/35 shadow-2xl flex flex-col justify-between overflow-hidden mb-4 animate-scale-up grow shadow-black">
          
          {/* Active drawer Header */}
          <div className="p-4 bg-gradient-to-r from-[#0d072f] to-[#040113] border-b border-purple-500/25 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-purple-600/15 border border-purple-500 flex items-center justify-center text-purple-400">
                <Cpu className="w-4 h-4 animate-pulse text-purple-400" />
              </div>
              <div className="text-left">
                <span className="block font-display font-black text-white text-xs tracking-wider">JenAI Assistant</span>
                <span className="text-[8px] font-mono text-cyan-400 font-bold tracking-widest uppercase flex items-center">
                  <Wifi className="w-2.5 h-2.5 text-cyan-400 mr-1 animate-ping" />
                  Jennik Support Node
                </span>
              </div>
            </div>

            <button
              id="ai-widget-hide"
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages list scroller */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-black/30 scroll-smooth">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed ${
                    m.sender === "user"
                      ? "bg-purple-600 border border-purple-500 text-white font-medium rounded-tr-none text-right"
                      : "bg-[#0c0825] border border-slate-800 text-slate-100 rounded-tl-none text-left"
                  }`}
                >
                  {m.text}
                </div>
                <span className="text-[8px] font-mono text-slate-500 tracking-wider mt-1 px-1">
                  {m.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </span>
              </div>
            ))}

            {isTyping && (
              <div className="flex flex-col items-start select-none">
                <div className="bg-[#0c0825] rounded-2xl rounded-tl-none p-3 border border-slate-800 text-slate-500 flex items-center space-x-2">
                  <Loader2 className="w-3.5 h-3.5 text-purple-400 animate-spin" />
                  <span className="text-[10px] font-mono whitespace-nowrap">JenAI is thinking...</span>
                </div>
              </div>
            )}
            
            <div ref={bottomRef} />
          </div>

          {/* Message Input submission form */}
          <form onSubmit={handleSendMessage} className="p-3 bg-black/60 border-t border-slate-800/80 flex items-center space-x-2">
            <input
              type="text"
              placeholder="Type message here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-850 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-purple-500"
            />
            <button
              id="ai-widget-send-btn"
              type="submit"
              className="p-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 font-bold cursor-pointer text-white shadow shadow-purple-900/40 transition-all shrink-0 flex items-center justify-center"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>
      )}

      {/* Floating launch bubble bubble */}
      {!isOpen && (
        <button
          id="ai-chat-circular"
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 flex items-center justify-center text-white shadow-xl hover:shadow-cyan-400/30 font-bold transition-all hover:scale-105 cursor-pointer border border-white/10 group animate-bounce"
        >
          <MessageSquare className="w-6 h-6 text-white group-hover:rotate-6 transition-transform" />
        </button>
      )}

    </div>
  );
}
