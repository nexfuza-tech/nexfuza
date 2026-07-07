import { Section, Badge, GradientText, Card3D } from "../components/UI";
import { ArrowRight, Trophy, Sparkles, TrendingUp } from "lucide-react";

export default function CaseStudies() {
  const cases = [
    {
      title: "CargoLogix Enterprise Routing Automator",
      client: "CargoLogix USA",
      industry: "Freight Logistics & Shipping",
      challenge: "Brokers spent 4-5 hours daily matching empty trailers with shipping rates, causing rate slippages and carrier dispatch delays.",
      solution: "Nexfuza architected a React dashboard connected to a Node.js Express clustering engine. We implemented dynamic weight-score matching and Google Routes API caching to compute shipping load costs instantly.",
      result: "Trailer loading turnaround increased by 30%. Completely eliminated spreadsheet manual entries, saving operations $12,500 monthly in overhead.",
      metrics: ["Reduced route calculation times from 4 hours to 8 seconds", "30% turnaround increase", "Slashed dispatcher administrative overhead completely"],
    },
    {
      title: "HIPAA Patient EHR & Voice Scribe SOW",
      client: "NexaCare Clinics",
      industry: "Clinical Healthcare",
      challenge: "Physicians spent up to 3 hours nightly writing diagnostic logs, causing provider fatigue and clerical database mistakes.",
      solution: "We designed a HIPAA-compliant medical portal. We integrated a custom Node proxy that captures doctors' voice notes and feeds them to Gemini's native audio transcript API, returning perfectly structured electronic health summaries.",
      result: "Clinicians completed logs during patient appointments. Accuracy scores rose to 99.4%, eliminating patient wait queues completely.",
      metrics: ["Saved doctors 12+ hours of weekly logging", "EHR diagnostic logs completed in sub-seconds", "Appointment wait times reduced by 22%"],
    },
  ];

  return (
    <div className="relative pt-16">
      {/* 1. HERO HEADER */}
      <section className="relative py-20 bg-slate-950 overflow-hidden text-center border-b border-slate-900">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-teal-500/5 blur-[100px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center gap-5">
          <Badge>Engineering Case Files</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight font-sans">
            Business Problems <br />
            <GradientText from="from-teal-400" via="via-purple-400" to="to-indigo-400">
              Solved Natively
            </GradientText>
          </h1>
          <p className="text-slate-400 text-sm max-w-xl leading-relaxed">
            We don't just build code; we solve company workflow blocks. Read how our bespoke systems generate massive efficiency gains and tangible ROI for operations worldwide.
          </p>
        </div>
      </section>

      {/* 2. CASE BLOCKS SECTION */}
      <Section id="cases-catalog" backgroundGlow="both">
        <div className="flex flex-col gap-16 max-w-5xl mx-auto">
          {cases.map((c, i) => (
            <Card3D key={i} glowColor="teal" className="p-8 md:p-12 text-left flex flex-col gap-8">
              {/* Client/Industry Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
                <div className="flex flex-col">
                  <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                    {c.title}
                  </h2>
                  <span className="text-xs text-slate-500 font-mono mt-0.5">
                    Client: {c.client} | Sector: {c.industry}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0">
                  <Trophy className="w-5 h-5 text-teal-400" />
                </div>
              </div>

              {/* Challenge / Solution grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs leading-relaxed text-slate-400">
                <div className="flex flex-col gap-3">
                  <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                    The Operational Bottleneck:
                  </span>
                  <p>{c.challenge}</p>
                </div>

                <div className="flex flex-col gap-3">
                  <span className="text-[10px] font-mono tracking-widest text-teal-400 uppercase flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                    Our Bespoke Engineering Fit:
                  </span>
                  <p className="text-slate-300">{c.solution}</p>
                </div>
              </div>

              {/* Results & metrics */}
              <div className="p-6 rounded-xl bg-slate-950 border border-slate-900 text-left flex flex-col gap-4 mt-2">
                <div className="flex items-center gap-2 text-xs font-bold text-white font-mono">
                  <TrendingUp className="w-4.5 h-4.5 text-teal-400" />
                  <span>METRIC-BACKED IMPACT RESULTS:</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed border-b border-slate-900 pb-4">
                  {c.result}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {c.metrics.map((m, idx) => (
                    <div key={idx} className="flex gap-2 items-start text-xs text-slate-300">
                      <Sparkles className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                      <span>{m}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card3D>
          ))}
        </div>
      </Section>
    </div>
  );
}
