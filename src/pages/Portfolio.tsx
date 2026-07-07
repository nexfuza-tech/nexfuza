import { useState } from "react";
import { Section, Badge, GradientText, Card3D, Button } from "../components/UI";
import { ExternalLink, Github, Code, Filter, Sparkles } from "lucide-react";

interface ProjectItem {
  id: string;
  title: string;
  desc: string;
  category: "all" | "enterprise" | "ai" | "mobile";
  tech: string[];
  demoUrl: string;
  githubUrl: string;
  metrics: string;
}

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<"all" | "enterprise" | "ai" | "mobile">("all");

  const projects: ProjectItem[] = [
    {
      id: "proj-1",
      title: "CargoLogix Dispatch Board",
      desc: "An enterprise fleet routing and load matching ERP. Connects third-party carrier boards with dynamic rate estimators and visual map overlays.",
      category: "enterprise",
      tech: ["React.js", "Express", "PostgreSQL", "Google Maps Route API", "Redis"],
      demoUrl: "https://cargologix-mock.io",
      githubUrl: "https://github.com/nexfuza/cargologix-dispatch",
      metrics: "Reduced empty route miles by 22%",
    },
    {
      id: "proj-2",
      title: "NexaCare Voice Medical Scribe",
      desc: "An AI-powered clinical assistant. Doctors speak patient diagnoses, and our Express proxy utilizes Gemini Flash to structure detailed EHR documents.",
      category: "ai",
      tech: ["React.js", "Express", "Gemini Audio API", "pgvector", "TypeScript"],
      demoUrl: "https://nexacare-mock.io",
      githubUrl: "https://github.com/nexfuza/nexacare-ai-scribe",
      metrics: "Saved doctors 12+ hours of weekly admin logs",
    },
    {
      id: "proj-3",
      title: "Vane Logistics Mobile App",
      desc: "A fully native Kotlin and Swift driver assistant. Offers geo-fenced trigger notifications, offline signature capture, and camera receipt scanning.",
      category: "mobile",
      tech: ["Swift-native", "Kotlin-native", "Node.js", "Docker", "Stripe Connect"],
      demoUrl: "https://vanelogistics-mock.io",
      githubUrl: "https://github.com/nexfuza/vane-mobile",
      metrics: "99.8% crash-free session rating",
    },
    {
      id: "proj-4",
      title: "Bespoke Multi-Clinic EHR Dashboard",
      desc: "Centralized administrative medical suite managing clinical appointment schedules, invoice generations, and staff payroll charts.",
      category: "enterprise",
      tech: ["React.js", "Tailwind CSS", "Express", "Drizzle ORM", "PostgreSQL"],
      demoUrl: "https://healthboard-mock.io",
      githubUrl: "https://github.com/nexfuza/multi-clinic-ehr",
      metrics: "Handled 45,000 patient records flawlessly",
    },
  ];

  const filters = [
    { id: "all", name: "All Builds" },
    { id: "enterprise", name: "Enterprise ERPs" },
    { id: "ai", name: "AI Systems" },
    { id: "mobile", name: "Mobile Engineering" },
  ];

  const filteredProjects = projects.filter((p) => activeFilter === "all" || p.category === activeFilter);

  return (
    <div className="relative pt-16">
      {/* 1. HERO TITLE */}
      <section className="relative py-20 bg-slate-950 overflow-hidden text-center border-b border-slate-900">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-teal-500/5 blur-[100px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center gap-5">
          <Badge>Our Custom Portfolio</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight font-sans">
            Bespoke Builds in <br />
            <GradientText from="from-teal-400" via="via-purple-400" to="to-indigo-400">
              Active Production
            </GradientText>
          </h1>
          <p className="text-slate-400 text-sm max-w-xl leading-relaxed">
            We don't buy pre-built themes. Every card below represents a real-world, highly optimized code repository architected, designed, and deployed for our clients.
          </p>
        </div>
      </section>

      {/* 2. CATALOG PANEL */}
      <Section id="portfolio-catalog" backgroundGlow="both">
        <div className="flex flex-col gap-10">
          {/* Filters Row */}
          <div className="flex justify-center gap-3 flex-wrap">
            {filters.map((fil) => (
              <button
                key={fil.id}
                onClick={() => setActiveFilter(fil.id as any)}
                className={`px-4.5 py-2.5 rounded-full text-xs font-medium font-sans tracking-wide transition-all border cursor-pointer ${
                  activeFilter === fil.id
                    ? "bg-teal-400 border-teal-400 text-slate-950 shadow-md shadow-teal-400/15"
                    : "bg-slate-900/40 border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                {fil.name}
              </button>
            ))}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredProjects.map((project, i) => (
              <Card3D
                key={project.id}
                glowColor={project.category === "ai" ? "purple" : "teal"}
                className="flex flex-col gap-6 text-left h-full justify-between"
              >
                <div className="flex flex-col gap-4">
                  {/* Title & Badge */}
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-bold text-white tracking-wide">{project.title}</h3>
                    <span className="text-[10px] font-mono tracking-widest text-teal-400 uppercase bg-teal-400/5 px-2.5 py-1 rounded border border-teal-400/10 shrink-0">
                      {project.category === "ai"
                        ? "Cognitive AI"
                        : project.category === "mobile"
                        ? "Native Mobile"
                        : "ERP Enterprise"}
                    </span>
                  </div>

                  <p className="text-xs leading-relaxed text-slate-400">{project.desc}</p>

                  {/* Impact metrics banner */}
                  <div className="p-3 rounded-xl bg-slate-950 border border-slate-900 flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                    <span className="text-[11px] font-mono text-slate-300">
                      Impact: <span className="text-teal-400 font-bold">{project.metrics}</span>
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-5 pt-6 border-t border-slate-900 mt-2">
                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-slate-950 border border-slate-900 text-[10px] text-slate-500 font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center gap-4">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-teal-400 hover:text-teal-300 font-sans cursor-pointer font-medium"
                      id={`portfolio-${project.id}-demo`}
                    >
                      <span>Launch App</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 font-sans cursor-pointer font-medium"
                      id={`portfolio-${project.id}-repo`}
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Code Repository</span>
                    </a>
                  </div>
                </div>
              </Card3D>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}
