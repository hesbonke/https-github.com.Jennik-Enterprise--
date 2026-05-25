import { InternetPlan, FeatureChoose, CampusCoverage, Testimonial, FAQItem } from "./types";

export const PLANS: InternetPlan[] = [
  {
    id: "plan-7mbps",
    name: "Standard Campus Plan",
    speed: "7 MBPS",
    cost: 1500,
    period: "Monthly",
    tagline: "Ideal for Browsing & Social",
    features: [
      "Up to 7 Mbps Speed",
      "Ideal for Browsing & Social",
      "Stream HD Videos",
      "Free Installation & Device Setup",
      "No Registration Needed",
      "24/7 Customer Support Access"
    ],
    popular: false
  },
  {
    id: "plan-10mbps",
    name: "Premium Student Bundle",
    speed: "10 MBPS",
    cost: 2000,
    period: "Monthly",
    tagline: "Stream, Gamers & Video Calls",
    features: [
      "Up to 10 Mbps Dedicated Speed",
      "Smooth HD Video Calls & Lectures",
      "Perfect for Online Zoom Classes",
      "Free Router & Premium Setup Included",
      "Multi-device Connectivity for Roommates",
      "Priority 24/7 Tech Support"
    ],
    popular: true
  },
  {
    id: "plan-15mbps",
    name: "Ultimate Gamer Elite",
    speed: "15 MBPS",
    cost: 3000,
    period: "Monthly",
    tagline: "Heavy Downloads & Elite Gaming",
    features: [
      "Up to 15 Mbps Maximum Dedicated Speed",
      "Heavy Digital Book Downloads & Files",
      "Low Ping Casual & Esports Gaming",
      "Support for Multiple Smart/Studio Devices",
      "Free Enterprise-Grade Installation",
      "Direct VIP Technician Support Line"
    ],
    popular: false
  }
];

export const FEATURES: FeatureChoose[] = [
  {
    id: "feat-speed",
    iconName: "Zap",
    title: "Lightning Fast Speeds",
    desc: "Dedicated connections of up to 15 Mbps. Download thick academic papers, stream tutorials, and video conference without breaking a sweat."
  },
  {
    id: "feat-noreg",
    iconName: "ShieldAlert",
    title: "No Registration Required",
    desc: "Ditch the complex contracts and tedious signups. Just look for our hot campus WiFi coverage nodes, connect instantly, and get rolling!"
  },
  {
    id: "feat-price",
    iconName: "Coins",
    title: "Student-Friendly Pricing",
    desc: "Pocket-safe internet subscription packages starting as low as 10 KES, meticulously designed around standard university budgets."
  },
  {
    id: "feat-install",
    iconName: "Wrench",
    title: "Free Professional Installation",
    desc: "Our friendly technicians will visit your hostel, apartment, or studio flat to install the optimal router at absolute zero cost."
  },
  {
    id: "feat-support",
    iconName: "PhoneCall",
    title: "100% Reliable Customer Support",
    desc: "Stuck late studying for a CAT? Our active campus support Desk is online 24/7 via Call, SMS, or WhatsApp at 0713 878 616 to fix any issues."
  },
  {
    id: "feat-campus",
    iconName: "MapPin",
    title: "Near Campus Coverage Areas",
    desc: "Strong, persistent, and highly dense network signals coverage across main university residential zones and halls."
  }
];

export const CAMPUSES: CampusCoverage[] = [
  {
    id: "camp-ku",
    name: "Kenyatta University",
    abbreviation: "KU",
    location: "Kahawa / Ruiru Residential Hubs",
    signalStrength: "Excellent",
    avgSpeed: "14.8 Mbps",
    status: "Active"
  },
  {
    id: "camp-jkuat",
    name: "Jomo Kenyatta University of Agriculture and Technology",
    abbreviation: "JKUAT",
    location: "Juja Campus Surroundings & Gate A/B/C",
    signalStrength: "Excellent",
    avgSpeed: "15.0 Mbps",
    status: "Active"
  },
  {
    id: "camp-uon",
    name: "University of Nairobi",
    abbreviation: "UoN",
    location: "Main Campus, Kikuyu Hostels & Upper Kabete",
    signalStrength: "Strong",
    avgSpeed: "13.5 Mbps",
    status: "Active"
  },
  {
    id: "camp-mku",
    name: "Mount Kenya University",
    abbreviation: "MKU",
    location: "Thika Main Town & General Student Residences",
    signalStrength: "Excellent",
    avgSpeed: "14.2 Mbps",
    status: "Active"
  },
  {
    id: "camp-kca",
    name: "KCA University",
    abbreviation: "KCA",
    location: "Ruaraka surroundings & Thika Road blocks",
    signalStrength: "Strong",
    avgSpeed: "12.8 Mbps",
    status: "Active"
  },
  {
    id: "camp-mku-nbi",
    name: "Technical University of Kenya",
    abbreviation: "TUK",
    location: "Nairobi CBD, Ngara & South B Halls",
    signalStrength: "Good",
    avgSpeed: "11.5 Mbps",
    status: "Active"
  },
  {
    id: "camp-egerton",
    name: "Egerton University",
    abbreviation: "EU",
    location: "Njoro Campus & Surrounding Hostel Blocks",
    signalStrength: "Strong",
    avgSpeed: "13.0 Mbps",
    status: "Expanding"
  },
  {
    id: "camp-coop",
    name: "Cooperative University",
    abbreviation: "CUK",
    location: "Karen Campus Residencies & Gadamis",
    signalStrength: "Good",
    avgSpeed: "12.0 Mbps",
    status: "Active"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Do I need to sign physical contracts or register to use JENNIK ENTERPRISE?",
    answer: "Absolutely not! We believe in keeping things simple for university and college students. For our hotspots, look for our WiFi signal near your campus, connect, select a micro-plan (e.g. 5 Hours for 10 KSH), make a fast M-PESA payment, and launch immediately. For dedicated stable connections in your apartment or hostel, we'll configure a router within hours with zero paperwork!"
  },
  {
    id: "faq-2",
    question: "Is installation really free for hostels and apartments?",
    answer: "Yes, 100% free! When you subscribe to any of our 3 monthly packages (7 Mbps, 10 Mbps, or 15 Mbps), JENNIK ENTERPRISE technicians come directly to your room, install the fiber/wireless equipment, configure your secure router, and test the speeds. You only pay for the internet plan!"
  },
  {
    id: "faq-3",
    question: "Can my roommates and I share a single monthly subscription?",
    answer: "Yes, definitely! Our Monthly plans (especially the 10 Mbps and 15 Mbps plans) are completely unlimited with no data caps and are perfect for roommates sharing study tables, video calling parents, streaming Netflix, and playing FIFA or Call of Duty together. You can split the cost among yourselves and save on bills."
  },
  {
    id: "faq-4",
    question: "How do I make payments, and is there M-PESA support?",
    answer: "All payments are completed instantly and securely via M-PESA. We use simple M-PESA Buy Goods Till numbers or STK Push requests. Your internet switches on immediately after payment clears."
  },
  {
    id: "faq-5",
    question: "What happens if the internet goes down while I have a deadline?",
    answer: "We understand that university schedules are ultra-demanding. JENNIK ENTERPRISE maintains a stellar 99.9% uptime. In the ultra-rare event that there's a signal lag, our student support technicians are active 24/7 on WhatsApp, call, or SMS at 0713 878 616 to restore your connection in minutes."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    quote: "Jennik Enterprise literally saved my final semester. UON dorm WiFi can be incredibly crowded, but Jennik's 10 Mbps plan inside my Ngara hostel is dedicated and super fast. Best 2,000 KES spent monthly!",
    author: "Mercy Mwangi",
    college: "University of Nairobi (UoN)",
    year: "4th Year Economics Student",
    rating: 5
  },
  {
    id: "t-2",
    quote: "The 10 KSH for 5 hours deal is absolute wizardry! Perfect for downloading online lectures and uploading GitHub assignments when I am low on monthly budget. Zero issues, instant Mpesa activation.",
    author: "Evans Kipchirchir",
    college: "JKUAT Juja Campus",
    year: "2nd Year Computer Science Student",
    rating: 5
  },
  {
    id: "t-3",
    quote: " Jennik technicians arrived at my Kahawa student apartment within 4 hours. No setup fee, no hidden costs. The 15 Mbps plan allows my 3 roommates and I to stream, study, and play multiplayer games simultaneously.",
    author: "Brian Ochieng",
    college: "Kenyatta University (KU)",
    year: "3rd Year Architecture Student",
    rating: 5
  },
  {
    id: "t-4",
    quote: "Super reliable customer support! I had a router configuration issue at 2 AM on a Sunday before an exam. Called 0713 878 616 and a technician resolved it in 10 minutes. I highly recommend Jennik!",
    author: "Amina Yusuf",
    college: "Mount Kenya University",
    year: "4th Year Medicine Student",
    rating: 5
  }
];
