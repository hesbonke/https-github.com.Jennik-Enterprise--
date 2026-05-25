import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with User-Agent required by AI Studio Build telemetry
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Mock knowledge base for Jennik Enterprise to feed into Gemini system instruction
const SYSTEM_INSTRUCTION = `
You are JenAI, the friendly and supportive virtual assistant of JENNIK ENTERPRISE, an internet service provider specializing in providing fast, affordable, and incredibly reliable campus WiFi for university and college students.

COMPANY INFO:
Name: JENNIK ENTERPRISE
Phone/Contact: 0713 878 616
Primary Target: University and College students
Tagline: "Affordable Internet For Students"

CORE ADVANTAGES:
1. No complex registration/contracts needed — just select the WiFi signal near campus, connect, get instantly redirected to the login/landing portal, and start browsing!
2. Free setup & installation by campus technicians.
3. Dedicated speeds up to 15 Mbps.
4. Available 24/7 near university/college halls and campus residences.

PRICING PLANS & PACKAGES:
- LIMITED TIME STUDENT DEAL: 5 Hours of completely unlimited high-speed internet for just 10 KSH! Highly popular for quick research, streaming a class, or down time.
- PLAN 1: 7 MBPS (Monthly) - 1,500 KES. Ideal of light browsing, reading assignments, social media, and HD video streaming on a single device.
- PLAN 2 (Most Popular): 10 MBPS (Monthly) - 2,000 KES. Smooth streaming, video calls, active participation in online Zoom/Teams university lectures, and multi-device connection for study groups.
- PLAN 3: 15 MBPS (Monthly) - 3,000 KES. Fast gaming, downloading thick digital textbooks, streaming 4K tutorials, or handling multiple student phones/laptops without lag.

REPLY GUIDELINES:
- Keep your tone youth-friendly, encouraging, and informative. Use Kenyan campus context where natural (e.g. referencing Kenyan university students buying packages via M-PESA, using terms like "KES", "KSH", "plans").
- Keep responses compact, friendly, and structured. Avoid huge walls of text. Use bullet points for clear listing.
- Be upfront that they can connect instantly to the Jennik Wifi loop, and if they have questions or need a dedicated installation at their apartment/hostel, they should call or text 0713 878 616.
`;

// API endpoint for Gemini Chat Bot
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Messages array is required." });
    }

    // Convert messages to Gemini SDK expected structure.
    // The format is an array of content parts or strings, or we can use chat api
    const userMessage = messages[messages.length - 1]?.text || "";

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    const reply = response.text || "I'm here to help you get connected with JENNIK ENTERPRISE! Please ask me any questions about our packages or coverage.";
    return res.json({ reply });
  } catch (error: any) {
    console.error("Gemini API Error in backend:", error);
    return res.status(500).json({ 
      error: "Could not fetch a response from the AI assistant at this time. Please try contacting Support at 0713 878 616." 
    });
  }
});

// Configure Vite middleware or serve static production bundle
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`JENNIK ENTERPRISE server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
