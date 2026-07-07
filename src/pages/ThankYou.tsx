import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Section, Badge, Button, GradientText, Card3D } from "../components/UI";
import {
  CheckCircle,
  Clock,
  Sparkles,
  Award,
  ArrowRight,
  RefreshCw,
  Code,
  Calendar,
  AlertCircle,
  FileText,
  Mail,
  MessageSquare,
} from "lucide-react";

interface AIAnalysis {
  techStack: string[];
  complexityRating: "Low" | "Medium" | "High" | "Critical";
  estimatedHours: number;
  developmentTimeline: {
    phase1: string;
    phase2: string;
    phase3: string;
    phase4: string;
  };
}

interface Inquiry {
  fullName: string;
  email: string;
  phone?: string;
  companyName?: string;
  country?: string;
  projectType: string;
  budget: string;
  timeline: string;
  projectDescription?: string;
  requiredFeatures?: string[];
  preferredContact?: string;
  aiAnalysis: AIAnalysis;
}

export default function ThankYou() {
  const [inquiry, setInquiry] = useState<Inquiry | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("last_inquiry");
      if (stored) {
        setInquiry(JSON.parse(stored));
      }
    } catch (err) {
      console.error("Failed to parse stored last_inquiry", err);
    }
  }, []);

  const sendEmail = () => {
    if (!inquiry) return;
    const featuresStr = inquiry.requiredFeatures?.length ? inquiry.requiredFeatures.join(", ") : "Core dashboard development";
    const mailSubject = `New Nexfuza Project Spec: ${inquiry.fullName} - ${inquiry.projectType}`;
    const mailBody = `Dear Nexfuza Team,

I have submitted my project specifications and would like to initiate development.

CLIENT DOSSIER:
- Name: ${inquiry.fullName}
- Email: ${inquiry.email}
- Phone: ${inquiry.phone || "Not Provided"}
- Company: ${inquiry.companyName || "N/A"}
- Country: ${inquiry.country || "Not Provided"}

PROJECT PARAMETERS:
- Project Type: ${inquiry.projectType}
- Budget: ${inquiry.budget}
- Timeline: ${inquiry.timeline}
- Target Features: ${featuresStr}

PROJECT DESCRIPTION:
${inquiry.projectDescription || "No description provided."}

AI ARCHITECTURE SOW OUTLINE:
- Complexity Rating: ${inquiry.aiAnalysis?.complexityRating || "Medium"}
- Estimated Duration: ${inquiry.aiAnalysis?.estimatedHours || "320"} Hours
- Architecture: ${inquiry.aiAnalysis?.developmentTimeline?.phase1 || ""}

Please contact me back via my preferred contact channel.`;

    window.location.href = `mailto:nexfuza@gmail.com?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
  };

  const sendWhatsApp = () => {
    if (!inquiry) return;
    const featuresStr = inquiry.requiredFeatures?.length ? inquiry.requiredFeatures.join(", ") : "Core dashboard development";
    const waText = `*NEXFUZA PROJECT PROPOSAL*%0A` +
      `----------------------------------%0A` +
      `*Client:* ${encodeURIComponent(inquiry.fullName)}%0A` +
      `*Email:* ${encodeURIComponent(inquiry.email)}%0A` +
      `*Phone:* ${encodeURIComponent(inquiry.phone || "Not Provided")}%0A` +
      `*Company:* ${encodeURIComponent(inquiry.companyName || "N/A")}%0A` +
      `*Country:* ${encodeURIComponent(inquiry.country || "Not Provided")}%0A` +
      `*Project:* ${encodeURIComponent(inquiry.projectType)}%0A` +
      `*Budget:* ${encodeURIComponent(inquiry.budget)}%0A` +
      `*Timeline:* ${encodeURIComponent(inquiry.timeline)}%0A` +
      `*Features:* ${encodeURIComponent(featuresStr)}%0A%0A` +
      `*Project Description:*%0A${encodeURIComponent(inquiry.projectDescription || "No description")}%0A%0A` +
      `*AI Estimated Scope:*%0A` +
      `- Complexity: ${encodeURIComponent(inquiry.aiAnalysis?.complexityRating || "Medium")}%0A` +
      `- Effort: ${encodeURIComponent(inquiry.aiAnalysis?.estimatedHours || "320")} Hours`;
    
    window.open(`https://wa.me/919518973092?text=${waText}`, "_blank");
  };

  return (
    <div className="relative pt-16">
      {/* 1. HERO GREETING */}
      <section className="relative py-24 md:py-32 bg-slate-950 overflow-hidden text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-teal-500/5 blur-[100px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center gap-6">
          <div className="w-16 h-16 rounded-full bg-teal-400/10 border border-teal-400/20 flex items-center justify-center text-teal-400 mb-2">
            <CheckCircle className="w-8 h-8" />
          </div>
          <Badge>Proposal Spec Submitted</Badge>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white font-sans leading-tight">
            Thank You, <br />
            <GradientText from="from-teal-400" via="via-purple-400" to="to-indigo-500">
              {inquiry ? inquiry.fullName : "Partner"}
            </GradientText>
          </h1>
          <p className="text-slate-400 text-sm md:text-base max-w-xl leading-relaxed">
            Your custom specifications have been registered. Our senior architects will review your project parameters within 12 business hours.
          </p>
        </div>
      </section>

      {/* 2. DYNAMIC AI SOW BLUEPRINT */}
      <Section id="sow-blueprint-display" backgroundGlow="both" className="!pt-4">
        {inquiry && inquiry.aiAnalysis ? (
          <div className="max-w-4xl mx-auto flex flex-col gap-10">
            {/* Header */}
            <div className="flex flex-col items-center text-center gap-2">
              <Badge className="bg-purple-500/10 border-purple-500/20 text-purple-400">
                Cognitive SOW Scribe v1.0
              </Badge>
              <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                AI-Generated Technical SOW Blueprint
              </h2>
              <p className="text-xs text-slate-400 max-w-lg">
                This initial architecture plan was synthesized in real-time by feeding your specifications into Google's Gemini models.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Left Column: Scope Indicators */}
              <div className="md:col-span-4 flex flex-col gap-6">
                <Card3D glowColor="purple" className="flex flex-col gap-5 p-6 text-left">
                  <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">
                    Difficulty Rating:
                  </span>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold font-mono border uppercase tracking-wider ${
                        inquiry.aiAnalysis.complexityRating === "High" ||
                        inquiry.aiAnalysis.complexityRating === "Critical"
                          ? "bg-red-400/15 border-red-500/20 text-red-400"
                          : "bg-teal-400/15 border-teal-500/20 text-teal-400"
                      }`}
                    >
                      {inquiry.aiAnalysis.complexityRating} Scope
                    </span>
                  </div>

                  <div className="border-t border-slate-900 pt-4 flex flex-col gap-1">
                    <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">
                      Est. Engineering Hours:
                    </span>
                    <div className="flex items-center gap-1.5 text-lg font-extrabold text-white">
                      <Clock className="w-5 h-5 text-teal-400" />
                      <span>
                        {String(inquiry.aiAnalysis.estimatedHours).includes("Hours") 
                          ? inquiry.aiAnalysis.estimatedHours 
                          : `${inquiry.aiAnalysis.estimatedHours} Hours`}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-slate-900 pt-4 flex flex-col gap-1">
                    <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">
                      Target Tech Stack:
                    </span>
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      {inquiry.aiAnalysis.techStack.map((t, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded bg-slate-950 border border-slate-900 text-[10px] text-slate-400 font-mono"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </Card3D>
              </div>

              {/* Right Column: 4-Phase Roadmap */}
              <div className="md:col-span-8">
                <Card3D glowColor="teal" className="flex flex-col gap-6 p-8 text-left">
                  <div className="flex items-center gap-2 border-b border-slate-900 pb-4">
                    <Calendar className="w-4.5 h-4.5 text-teal-400" />
                    <span className="text-xs font-bold text-white tracking-wide">
                      Proposed 4-Phase Development Roadmap
                    </span>
                  </div>

                  <div className="flex flex-col gap-6">
                    <div className="flex gap-4 items-start">
                      <div className="w-6 h-6 rounded bg-slate-950 border border-slate-800 text-[10px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 text-teal-400">
                        P1
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-white">Phase 1: Architecture</span>
                        <p className="text-xs text-slate-400 leading-relaxed mt-0.5">
                          {inquiry.aiAnalysis.developmentTimeline.phase1}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start">
                      <div className="w-6 h-6 rounded bg-slate-950 border border-slate-800 text-[10px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 text-teal-400">
                        P2
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-white">Phase 2: Core Development</span>
                        <p className="text-xs text-slate-400 leading-relaxed mt-0.5">
                          {inquiry.aiAnalysis.developmentTimeline.phase2}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start">
                      <div className="w-6 h-6 rounded bg-slate-950 border border-slate-800 text-[10px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 text-teal-400">
                        P3
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-white">Phase 3: Cognitive Integrations</span>
                        <p className="text-xs text-slate-400 leading-relaxed mt-0.5">
                          {inquiry.aiAnalysis.developmentTimeline.phase3}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start">
                      <div className="w-6 h-6 rounded bg-slate-950 border border-slate-800 text-[10px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5 text-teal-400">
                        P4
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-white">Phase 4: Cloud Run Deployment</span>
                        <p className="text-xs text-slate-400 leading-relaxed mt-0.5">
                          {inquiry.aiAnalysis.developmentTimeline.phase4}
                        </p>
                      </div>
                    </div>
                  </div>
                </Card3D>
              </div>
            </div>

            {/* Print or Save trigger */}
            <div className="flex flex-col gap-4 items-center justify-center mt-6">
              <div className="flex flex-wrap gap-4 justify-center items-center">
                <button
                  onClick={sendEmail}
                  className="px-6 py-3.5 rounded-full bg-teal-500 hover:bg-teal-400 text-xs font-bold text-slate-950 cursor-pointer inline-flex items-center gap-2 transition-all shadow-lg"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send via Email (Instant)</span>
                </button>
                <button
                  onClick={sendWhatsApp}
                  className="px-6 py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-xs font-bold text-slate-950 cursor-pointer inline-flex items-center gap-2 transition-all shadow-lg"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send via WhatsApp (Fast)</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-4 justify-center items-center mt-2">
                <button
                  onClick={() => window.print()}
                  className="px-5 py-2.5 rounded-full border border-slate-800 bg-slate-900/50 hover:bg-slate-900 text-xs font-medium text-slate-300 cursor-pointer inline-flex items-center gap-2 transition-all"
                >
                  <FileText className="w-3.5 h-3.5 text-teal-400" />
                  <span>Download Blueprint PDF</span>
                </button>
                <Link to="/services">
                  <Button variant="secondary" className="!py-2.5 !text-[11px]">Browse Service Ledger &rarr;</Button>
                </Link>
              </div>
            </div>
          </div>
        ) : (
          /* Preset fallback when accessed directly */
          <div className="max-w-xl mx-auto p-8 rounded-2xl bg-slate-900/40 border border-slate-800 text-center flex flex-col items-center gap-5">
            <AlertCircle className="w-8 h-8 text-slate-600" />
            <h3 className="text-base font-bold text-white">SOW Blueprint Waiting</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              No active inquiry specs were detected in your browser cache. Fill out our custom proposal form to generate an instant technical roadmap dynamically.
            </p>
            <Link to="/contact" className="mt-2">
              <Button variant="primary">Fill Spec Form Now &rarr;</Button>
            </Link>
          </div>
        )}
      </Section>
    </div>
  );
}
