import { Section, Badge, GradientText, Card3D } from "../components/UI";
import ThreeCanvas from "../components/ThreeCanvas";
import { Cpu, Globe, Database, Server, Settings, Check } from "lucide-react";

export default function Technologies() {
  const stacks = [
    {
      category: "Frontend Stack",
      desc: "Fast, highly reactive, responsive browser states.",
      icon: <Globe className="w-5 h-5 text-teal-400" />,
      items: [
        { name: "React.js", spec: "React 19 Hooks", desc: "Component-focused web layouts and optimized virtual DOM rendering." },
        { name: "TypeScript", spec: "Strict Typings", desc: "Prevents compilation bugs and guarantees clear, documentable data flows." },
        { name: "Tailwind CSS", spec: "v4 Utility CSS", desc: "Micro-utility styling yielding fast layout renders and absolute responsive control." },
        { name: "Vite", spec: "Ultra-fast Bundler", desc: "Instant startup compiler with zero-config code-splitting optimization." },
      ],
    },
    {
      category: "Backend & Core",
      desc: "Non-blocking event hubs handling high volumes of requests.",
      icon: <Server className="w-5 h-5 text-purple-400" />,
      items: [
        { name: "Node.js", spec: "Asynchronous Runtime", desc: "High-performance JavaScript execution outside browser silos." },
        { name: "Express", spec: "Lightweight Router", desc: "Minimalist server routing engine proxying API requests and static assets securely." },
        { name: "Drizzle ORM", spec: "Type-safe SQL Mapper", desc: "Zero-overhead queries mapped to Postgres schemas automatically." },
      ],
    },
    {
      category: "Databases & Cache",
      desc: "Secure relational storage and fast memory states.",
      icon: <Database className="w-5 h-5 text-blue-400" />,
      items: [
        { name: "PostgreSQL", spec: "ACID Relational", desc: "Enterprise database for rigid, complex operational models." },
        { name: "Redis", spec: "In-Memory Cache", desc: "Sub-millisecond data caches perfect for dispatch tracking and socket logs." },
        { name: "Cloud SQL", spec: "Serverless Database", desc: "Fully managed, scalable PostgreSQL database on Google Cloud." },
      ],
    },
    {
      category: "AI & Cloud DevOps",
      desc: "BESPOKE cognitive intelligence and container scaling.",
      icon: <Cpu className="w-5 h-5 text-emerald-400" />,
      items: [
        { name: "Gemini 3.5 API", spec: "Google LLM", desc: "Advanced multimodal vision, text, and structured audio pipelines." },
        { name: "OpenAI GPT-4o", spec: "Cognitive API", desc: "Intelligent document classification, translation, and structured JSON outputs." },
        { name: "Docker Containers", spec: "App Sandboxing", desc: "Standardized micro-container packaging ensuring identical environments." },
        { name: "Google Cloud Run", spec: "Serverless Hosting", desc: "Autoscales container microservices to zero when traffic rests, cutting server costs." },
      ],
    },
  ];

  return (
    <div className="relative pt-16">
      {/* 1. HERO HEADER */}
      <section className="relative py-20 bg-slate-950 overflow-hidden text-center border-b border-slate-900">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-teal-500/5 blur-[100px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center gap-5">
          <Badge>Our Technical Armory</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight font-sans">
            High-Performance <br />
            <GradientText from="from-teal-400" via="via-purple-400" to="to-blue-400">
              Modern Tech Stack
            </GradientText>
          </h1>
          <p className="text-slate-400 text-sm max-w-xl leading-relaxed">
            We don't play with outdated tools. Nexfuza engineers use strictly typed, serverless, and containerized languages to guarantee your software compiles and scales forever.
          </p>
        </div>
      </section>

      {/* 2. SPECIFIC STACKS SHOWCASE */}
      <Section id="tech-ecosystem" backgroundGlow="both">
        <div className="flex flex-col gap-16">
          {stacks.map((stack, i) => (
            <div key={i} className="flex flex-col gap-8 text-left">
              {/* Category Header */}
              <div className="flex items-center gap-3.5 border-b border-slate-900 pb-4">
                <div className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                  {stack.icon}
                </div>
                <div className="flex flex-col">
                  <h2 className="text-lg font-bold text-white tracking-wide">{stack.category}</h2>
                  <span className="text-xs text-slate-500">{stack.desc}</span>
                </div>
              </div>

              {/* Items Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stack.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/50 backdrop-blur-md flex flex-col gap-3 h-full justify-between"
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white">{item.name}</span>
                        <span className="text-[9px] font-mono tracking-wider text-teal-400 uppercase bg-teal-400/5 px-2 py-0.5 rounded border border-teal-400/10">
                          {item.spec}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                    </div>

                    <div className="flex items-center gap-1 text-[10px] text-slate-600 font-mono border-t border-slate-900/60 pt-3">
                      <Check className="w-3 h-3 text-teal-400" />
                      <span>Production Ready</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
