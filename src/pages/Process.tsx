import { Section, Badge, GradientText, Card3D } from "../components/UI";
import ThreeCanvas from "../components/ThreeCanvas";
import {
  Search,
  BookOpen,
  Compass,
  Figma,
  Layers,
  Code,
  Server,
  Terminal,
  ShieldAlert,
  CloudLightning,
  Wrench,
  ChevronDown,
  BrainCircuit,
  Activity,
} from "lucide-react";

interface ProcessStep {
  num: string;
  name: string;
  desc: string;
  icon: any;
  deliverables: string[];
}

export default function Process() {
  const steps: ProcessStep[] = [
    {
      num: "01",
      name: "Requirement Gathering",
      desc: "Deep-dive workshops with stakeholders to extract operational constraints, user personas, and core business goals.",
      icon: <Search className="w-5 h-5 text-teal-400" />,
      deliverables: ["User Story Document", "Scope Ceiling Definition"],
    },
    {
      num: "02",
      name: "Strategic Planning",
      desc: "Creating database relations, API structures, hosting architectures, and project timeline gantt charts.",
      icon: <Layers className="w-5 h-5 text-teal-400" />,
      deliverables: ["Technical Architecture Plan", "Sprint Roadmap"],
    },
    {
      num: "03",
      name: "Domain Research",
      desc: "In-depth research into competitor features, security standards, and industry-specific compliance requirements.",
      icon: <BookOpen className="w-5 h-5 text-teal-400" />,
      deliverables: ["Compliance Summary", "Competitor Matrix"],
    },
    {
      num: "04",
      name: "UI/UX Design",
      desc: "Handcrafting custom, high-fidelity wireframes, interactive screen flows, and visual palettes matching the brand vibe.",
      icon: <Figma className="w-5 h-5 text-teal-400" />,
      deliverables: ["Figma Prototyping Link", "Brand Palette Deck"],
    },
    {
      num: "05",
      name: "Prototyping",
      desc: "Interactive wireframes and click-through mockups simulating core user journeys before any code is written.",
      icon: <Compass className="w-5 h-5 text-teal-400" />,
      deliverables: ["Clickable User Experience Map"],
    },
    {
      num: "06",
      name: "Frontend Development",
      desc: "Translating Figmas into fully responsive, typed, and modular React.js components optimized with Tailwind CSS.",
      icon: <Code className="w-5 h-5 text-teal-400" />,
      deliverables: ["Responsive State Engine", "Vite Setup"],
    },
    {
      num: "07",
      name: "Backend Development",
      desc: "Engineering secure Node.js RESTful APIs, relational Postgres schemas, and robust transaction gateways.",
      icon: <Server className="w-5 h-5 text-teal-400" />,
      deliverables: ["Database Schemas", "Express Server Routers"],
    },
    {
      num: "08",
      name: "Rigorous Testing",
      desc: "Writing end-to-end integration tests, validating edge cases, and simulating heavy concurrent API traffic.",
      icon: <Terminal className="w-5 h-5 text-teal-400" />,
      deliverables: ["Jest & Cypress test files", "Traffic Simulation logs"],
    },
    {
      num: "09",
      name: "Quality Assurance",
      desc: "Manual review rounds testing responsive breaking thresholds, color contrast, and device performance metrics.",
      icon: <ShieldAlert className="w-5 h-5 text-teal-400" />,
      deliverables: ["QA Completion Ledger", "Accessibility Check"],
    },
    {
      num: "10",
      name: "Cloud Deployment",
      desc: "Containerizing the backend with Docker, configuring secure environment secrets, and deploying onto Google Cloud Run.",
      icon: <CloudLightning className="w-5 h-5 text-teal-400" />,
      deliverables: ["Dockerfiles", "Cloud Run ingress routing setup"],
    },
    {
      num: "11",
      name: "Maintenance Audits",
      desc: "Checking node module vulnerabilities, performing structural database optimizations, and auditing server logs daily.",
      icon: <Wrench className="w-5 h-5 text-teal-400" />,
      deliverables: ["Continuous DevOps support plan"],
    },
    {
      num: "12",
      name: "Future Updates",
      desc: "Releasing progressive feature rollouts, minor UI polish, and schema alterations based on employee performance reports.",
      icon: <Layers className="w-5 h-5 text-teal-400" />,
      deliverables: ["Feature Update Backlogs"],
    },
    {
      num: "13",
      name: "AI Integrations",
      desc: "Embedding autonomous agents, conversational chatbots, and custom transcription pipelines to automate operations.",
      icon: <BrainCircuit className="w-5 h-5 text-teal-400" />,
      deliverables: ["Gemini Proxy endpoints", "RAG Embeddings"],
    },
    {
      num: "14",
      name: "Long-Term Support",
      desc: "Dedicated slack channels and 24/7 technical assistance to scale database sizes and server configurations as company grows.",
      icon: <Activity className="w-5 h-5 text-teal-400" />,
      deliverables: ["SLA Support Agreements"],
    },
  ];

  return (
    <div className="relative pt-16">
      {/* 1. HERO HEADER */}
      <section className="relative py-20 bg-slate-950 overflow-hidden text-center border-b border-slate-900">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-teal-500/5 blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center gap-5">
          <Badge>How We Build Software</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight font-sans">
            Our Custom <br />
            <GradientText from="from-teal-400" via="via-purple-400" to="to-indigo-400">
              14-Step Timeline
            </GradientText>
          </h1>
          <p className="text-slate-400 text-sm max-w-xl leading-relaxed">
            Developing custom software requires tactical coordination. We map every project timeline through 14 distinct logical phases to guarantee robust delivery.
          </p>
        </div>
      </section>

      {/* 2. TIMELINE SECTION */}
      <Section id="process-timeline" backgroundGlow="both">
        <div className="relative max-w-4xl mx-auto flex flex-col gap-12">
          {/* Vertical Center Line (Desktop) */}
          <div className="absolute left-[24px] md:left-1/2 top-4 bottom-4 w-[1px] bg-slate-900 pointer-events-none -translate-x-[0.5px]" />

          {steps.map((step, i) => {
            const isEven = i % 2 === 0;
            return (
              <div
                key={i}
                className={`relative flex flex-col md:flex-row items-start md:items-center justify-between gap-8 md:gap-16 w-full ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Visual Connector Dot */}
                <div className="absolute left-[16px] md:left-1/2 w-[16px] h-[16px] rounded-full bg-slate-950 border-2 border-teal-400 z-10 -translate-x-[8.5px] shadow-[0_0_8px_rgba(45,212,191,0.5)] md:block" />

                {/* Left/Right Container */}
                <div className="w-full md:w-[45%] text-left pl-12 md:pl-0">
                  <Card3D glowColor={isEven ? "teal" : "purple"} className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center">
                          {step.icon}
                        </div>
                        <h3 className="text-sm font-bold text-white tracking-wide">{step.name}</h3>
                      </div>
                      <span className="text-xs font-mono text-slate-600 font-bold">#{step.num}</span>
                    </div>

                    <p className="text-xs leading-relaxed text-slate-400">{step.desc}</p>

                    <div className="border-t border-slate-950 pt-3 mt-1 flex flex-col gap-1">
                      <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">
                        Deliverables:
                      </span>
                      {step.deliverables.map((del, idx) => (
                        <div key={idx} className="flex items-center gap-1.5 text-[11px] text-slate-300 font-mono">
                          <span className="w-1 h-1 rounded-full bg-teal-400" />
                          <span>{del}</span>
                        </div>
                      ))}
                    </div>
                  </Card3D>
                </div>

                {/* Empty buffer for visual desktop layout */}
                <div className="hidden md:block w-[45%]" />
              </div>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
