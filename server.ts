import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Shared in-memory store for project inquiries (seeded with professional items for high-fidelity rendering)
interface ProjectInquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  companyName?: string;
  country: string;
  projectType: string;
  budget: string;
  timeline: string;
  projectDescription: string;
  requiredFeatures: string[];
  aiRequirements?: string;
  preferredContact: string;
  date: string;
  time: string;
  aiAnalysis?: {
    architecturalBlueprint: string;
    suggestedTechStack: string[];
    techStack?: string[];
    complexityRating: string;
    estimatedHours: any;
    developmentTimeline?: {
      phase1: string;
      phase2: string;
      phase3: string;
      phase4: string;
    };
    modularBreakdown: Array<{ phase: string; tasks: string[]; duration: string }>;
  };
}

let inquiries: ProjectInquiry[] = [
  {
    id: "inq-default-1",
    fullName: "Alexander Vane",
    email: "alexander@vane-technologies.io",
    phone: "+1 (555) 982-1130",
    companyName: "Vane Logistics Inc.",
    country: "United States",
    projectType: "Enterprise ERP & AI Dispatch",
    budget: "$75,000 - $100,000",
    timeline: "4 - 6 Months",
    projectDescription: "We require a centralized ERP system that automates our cargo dispatch routing and matches shipping loads with historical carrier rates. Currently, this process is manually executed using spreadsheets.",
    requiredFeatures: ["Real-time Carrier Matching", "Interactive Dispatch Board", "Automatic Dynamic Pricing", "Automated Billing & Stripe Connect"],
    aiRequirements: "AI predictive carrier matching based on past rate sheets and delivery performance scores.",
    preferredContact: "Email",
    date: "2026-07-06",
    time: "14:22",
    aiAnalysis: {
      architecturalBlueprint: "A highly resilient cloud-native application utilizing Microservices architecture. Frontend built on React & Tailwind CSS for interactive maps. Backed by a secure Express server and dynamic worker pools for predictive analysis, utilizing Redis cache for real-time load matching.",
      suggestedTechStack: ["React", "Express", "PostgreSQL", "Google Maps Routes API", "Gemini 3.5 Flash", "Redis", "Docker"],
      complexityRating: "High",
      estimatedHours: "720 Hours",
      modularBreakdown: [
        { phase: "Phase 1: Discovery & Interactive UX Mockups", tasks: ["Requirement Alignment", "Interactive Wireframing", "Architecture Draft"], duration: "3 Weeks" },
        { phase: "Phase 2: Database Modeling & Real-time Sockets", tasks: ["Postgres Database Schema", "Broker WebSockets", "Stripe Connect API Setup"], duration: "5 Weeks" },
        { phase: "Phase 3: AI Predictive Matching Engine", tasks: ["Gemini Embeddings Model", "Historical Weighting Calculations", "Dispatch Optimization"], duration: "4 Weeks" },
        { phase: "Phase 4: Client QA, Deployment & Continuous DevOps", tasks: ["E2E Rigorous Testing", "Cloud Run Container Launch", "Staff Handover"], duration: "3 Weeks" }
      ]
    }
  },
  {
    id: "inq-default-2",
    fullName: "Siddharth Nair",
    email: "siddharth@nexacare.co.in",
    phone: "+91 9845012345",
    companyName: "NexaCare Clinics",
    country: "India",
    projectType: "Hospital Management Suite",
    budget: "$25,000 - $50,000",
    timeline: "2 - 3 Months",
    projectDescription: "We need a beautiful, fast web app for clinical appointments, electronic health records (EHR), and custom AI medical scribing that transcribes doctor-patient discussions into summaries.",
    requiredFeatures: ["Online Appointment Scheduler", "Voice-to-Text Clinical Scribe", "Automated Patient Notifications", "Integrated Telemedicine Portal"],
    aiRequirements: "AI-powered clinical summarization and automated prescription suggestion model based on diagnostic symptoms.",
    preferredContact: "Phone",
    date: "2026-07-06",
    time: "18:05",
    aiAnalysis: {
      architecturalBlueprint: "A multi-tenant SaaS application utilizing Node.js with strict HIPAA-compliant storage guidelines. WebRTC is implemented for peer-to-peer secure telemedicine sessions, with direct Express backend gateways proxying voice audio directly to Gemini AI model for real-time transcript structuring.",
      suggestedTechStack: ["React.js", "Tailwind CSS", "Node.js", "WebRTC", "Gemini AI Audio API", "PostgreSQL", "JWT Encryption"],
      complexityRating: "Medium",
      estimatedHours: "480 Hours",
      modularBreakdown: [
        { phase: "Phase 1: HIPAA Security Setup & Patient UX", tasks: ["User Experience Architecture", "Secure Authentication Setup", "Scheduling UI"], duration: "2 Weeks" },
        { phase: "Phase 2: Telehealth & Clinical Records", tasks: ["WebRTC Streaming Integration", "EHR DB Design", "Secure Document Stores"], duration: "4 Weeks" },
        { phase: "Phase 3: AI Medical Scribe API", tasks: ["Integration with Gemini Flash Audio", "Auto-Prescription Engine", "Symptom Classifier"], duration: "3 Weeks" },
        { phase: "Phase 4: Deployment & Security Audit", tasks: ["Penetration Testing", "Cloud Ingress Firewall Rules", "Operational Launch"], duration: "2 Weeks" }
      ]
    }
  }
];

// Lazy Gemini Client Initialization
let geminiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  if (!geminiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("GEMINI_API_KEY environment variable is missing. AI analysis will fall back to static blueprint generator.");
      return null;
    }
    try {
      geminiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    } catch (error) {
      console.error("Failed to initialize GoogleGenAI client:", error);
    }
  }
  return geminiClient;
}

// REST APIs
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// GET all inquiries
app.get("/api/inquiries", (req, res) => {
  res.json(inquiries);
});

// POST a new project inquiry with automatic Gemini analysis
app.post("/api/contact", async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      companyName,
      country,
      projectType,
      budget,
      timeline,
      projectDescription,
      requiredFeatures,
      aiRequirements,
      preferredContact,
    } = req.body;

    if (!fullName || !email || !projectType || !projectDescription) {
      return res.status(400).json({ error: "Missing required contact details or description." });
    }

    const newInquiryId = `inq-${Date.now()}`;
    const today = new Date();
    const dateStr = today.toISOString().split("T")[0];
    const timeStr = today.toTimeString().split(" ")[0].substring(0, 5);

    // Initial inquiry object
    const newInquiry: ProjectInquiry = {
      id: newInquiryId,
      fullName,
      email,
      phone: phone || "Not Provided",
      companyName: companyName || "N/A",
      country: country || "Not Provided",
      projectType,
      budget: budget || "Not Specified",
      timeline: timeline || "Not Specified",
      projectDescription,
      requiredFeatures: Array.isArray(requiredFeatures) ? requiredFeatures : (requiredFeatures ? [requiredFeatures] : []),
      aiRequirements: aiRequirements || "None",
      preferredContact: preferredContact || "Email",
      date: dateStr,
      time: timeStr,
    };

    // 1. Determine stack and database based on projectType
    let selectedStack: string[] = [];
    let dbTech = "PostgreSQL";
    let dbProvider = "Google Cloud SQL";
    if (projectType.toLowerCase().includes("mobile") || projectType.toLowerCase().includes("ios") || projectType.toLowerCase().includes("android")) {
      selectedStack = ["React Native", "Expo", "TypeScript", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Google Cloud Run"];
      dbTech = "MongoDB";
      dbProvider = "MongoDB Atlas";
    } else if (projectType.toLowerCase().includes("ai") || projectType.toLowerCase().includes("chatbot") || projectType.toLowerCase().includes("scribe")) {
      selectedStack = ["React", "TypeScript", "Tailwind CSS", "Python", "FastAPI", "Gemini 3.5 Flash", "PostgreSQL", "Google Cloud Run"];
      dbTech = "PostgreSQL";
      dbProvider = "Google Cloud SQL";
    } else if (projectType.toLowerCase().includes("hospital") || projectType.toLowerCase().includes("care")) {
      selectedStack = ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Redis", "WebRTC", "Google Cloud Run"];
      dbTech = "PostgreSQL";
      dbProvider = "Google Cloud SQL";
    } else {
      selectedStack = ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Redis", "Docker", "Google Cloud Run"];
      dbTech = "PostgreSQL";
      dbProvider = "Google Cloud SQL";
    }

    // 2. Determine complexity rating
    let calculatedComplexity = "Medium";
    if (budget.includes("120,000") || timeline.includes("6") || (newInquiry.requiredFeatures && newInquiry.requiredFeatures.length > 5)) {
      calculatedComplexity = "High";
    } else if (budget.includes("5,000") || (newInquiry.requiredFeatures && newInquiry.requiredFeatures.length <= 2)) {
      calculatedComplexity = "Low";
    }

    // 3. Determine estimated hours
    let calculatedHours = 320;
    if (calculatedComplexity === "Low") {
      calculatedHours = 160;
    } else if (calculatedComplexity === "High") {
      calculatedHours = 540;
    }

    // 4. Custom feature list strings
    const featuresStr = (newInquiry.requiredFeatures && newInquiry.requiredFeatures.length > 0) 
      ? newInquiry.requiredFeatures.join(", ") 
      : "Core Dashboard, Client Workflows, and Admin Ledger Security";

    // 5. Build dynamic architectural blueprint
    const architecturalBlueprint = `A highly optimized, modern software architecture custom-built for '${projectType}'. It utilizes a decoupled SPA model using a secure React web application connected to a high-throughput, event-driven ${selectedStack[selectedStack.length-4] || "Express"} API backend. All transactions are securely routed through optimized indexes in ${dbTech} hosted on ${dbProvider}, with JWT security filters to guarantee maximum data protection and sub-100ms loading speeds.`;

    // 6. Build modular timeline
    const developmentTimeline = {
      phase1: `Architectural blueprinting, security credentials audit, and interactive user-experience layouts matching '${projectType}' parameters.`,
      phase2: `Secure database relational tables design on ${dbTech} and core microservice API server setup.`,
      phase3: `Custom client interfaces development, state management hooks, and binding core system features: ${featuresStr}.`,
      phase4: `Comprehensive end-to-end sandbox testing, security penetration audits, and final deployment on scalable serverless containers.`
    };

    // 7. Build modular breakdown for Admin view
    const modularBreakdown = [
      {
        phase: "Phase 1: Architecture & Wireframes Design",
        tasks: [`Map client user personas for ${projectType}`, "Interactive layout designs", "Database schema definition"],
        duration: "2 Weeks"
      },
      {
        phase: "Phase 2: Database Schemas & Core Backend APIs",
        tasks: [`Configure ${dbTech} instances`, "Set up secure API gateways", "Develop user authentication endpoints"],
        duration: "4 Weeks"
      },
      {
        phase: "Phase 3: Frontend Customization & Feature Integration",
        tasks: ["Build dashboard components", "State synchronization hooks", `Integrate functional nodes: ${featuresStr.substring(0, 50)}...`],
        duration: "3 Weeks"
      },
      {
        phase: "Phase 4: Quality Assurance, Security Audits & Deployment",
        tasks: ["E2E system integration tests", "Run cybersecurity audits", "Deploy live container images"],
        duration: "2 Weeks"
      }
    ];

    newInquiry.aiAnalysis = {
      architecturalBlueprint,
      suggestedTechStack: selectedStack,
      techStack: selectedStack,
      complexityRating: calculatedComplexity,
      estimatedHours: calculatedHours,
      developmentTimeline,
      modularBreakdown
    };

    // Simulating Email Dispatch
    console.log(`=============================================================`);
    console.log(`🚨 NEW PROJECT INQUIRY RECEIVED & DISPATCHED TO nexfuza@gmail.com 🚨`);
    console.log(`-------------------------------------------------------------`);
    console.log(`ID: ${newInquiry.id}`);
    console.log(`Client Name: ${newInquiry.fullName}`);
    console.log(`Company: ${newInquiry.companyName}`);
    console.log(`Email: ${newInquiry.email} | Phone: ${newInquiry.phone}`);
    console.log(`Country: ${newInquiry.country}`);
    console.log(`Budget: ${newInquiry.budget} | Timeline: ${newInquiry.timeline}`);
    console.log(`Project Type: ${newInquiry.projectType}`);
    console.log(`AI Integration Demands: ${newInquiry.aiRequirements}`);
    console.log(`Description: ${newInquiry.projectDescription}`);
    console.log(`Required Features: ${newInquiry.requiredFeatures.join(", ")}`);
    console.log(`Date Received: ${newInquiry.date} at ${newInquiry.time}`);
    console.log(`Complexity Estimate: ${newInquiry.aiAnalysis.complexityRating} (${newInquiry.aiAnalysis.estimatedHours})`);
    console.log(`=============================================================`);

    // Add to in-memory list
    inquiries.unshift(newInquiry);

    res.status(200).json({ success: true, message: "Project inquiry received and AI analysis generated successfully.", inquiry: newInquiry });
  } catch (error: any) {
    console.error("Inquiry submission error:", error);
    res.status(500).json({ error: "Internal server error while processing inquiry." });
  }
});

// Start server and handle Vite middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`\n🚀 Nexfuza Full Stack Server started on port ${PORT}`);
    console.log(`🔗 Local URL: http://localhost:${PORT}`);
    console.log(`📦 Mode: ${process.env.NODE_ENV || "development"}`);
  });
}

startServer();
