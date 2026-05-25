export interface InternetPlan {
  id: string;
  name: string; // "PLAN 1", "PLAN 2 (Most Popular)", "PLAN 3"
  speed: string; // "7 MBPS", "10 MBPS", "15 MBPS"
  cost: number; // 1500, 2000, 3000
  period: "Monthly" | "Weekly";
  tagline: string; // "Ideal for Browsing & Social", "Stream & Video Calls"
  features: string[];
  popular: boolean;
}

export interface FeatureChoose {
  id: string;
  iconName: "Zap" | "ShieldAlert" | "Coins" | "Wrench" | "PhoneCall" | "MapPin";
  title: string;
  desc: string;
}

export interface CampusCoverage {
  id: string;
  name: string;
  abbreviation: string;
  location: string;
  signalStrength: "Excellent" | "Strong" | "Good";
  avgSpeed: string;
  status: "Active" | "Expanding" | "Maintenance";
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  college: string;
  year: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: Date;
}
