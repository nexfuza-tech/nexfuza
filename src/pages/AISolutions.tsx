import { Section, Badge, GradientText, Card3D } from "../components/UI";
import ThreeCanvas from "../components/ThreeCanvas";
import { Sparkles, BrainCircuit, Mic, Network, Cpu, Database } from "lucide-react";

export default function AISolutions() {
  const solutions = [
    {
      title: "Autonomous Decision Agents",
      desc: "Software agents that analyze incoming files, update ERP databases, draft context-specific replies, and trigger billing webhooks completely in the background.",
      icon: <Network className="w-5 h-5 text-teal-400" />,
      features: ["LangChain/LlamaIndex Workflows", "Auto-Trigger Syncing", "Intelligent Document Analysis"],
    },
    {
      title: "Audio Transcription Scribes",
      desc: "Voice-to-Text pipelines engineered to listen to unstructured voice discussions and structure them instantly into clinical summaries, meeting minutes, or legal drafts.",
      icon: <Mic className="w-5 h-5 text-purple-400" />,
      features: ["Gemini Flash Audio Engine", "Unstructured-to-Structured Maps", "Sub-second Transcription Latency"],
    },
    {
      title: "Semantic Vector Database Searches",
      desc: "Implement high-performance vector indexes allowing natural language semantic searches across massive custom database sheets and company PDF portals.",
      icon: <Database className="w-5 h-5 text-blue-400" />,
      features: ["Pinecone / pgvector Implementations", "Cosine Similarity Scoring", "Infinite-Knowledge RAG Engines"],
    },
  ];

  const modelSpecs = [
    { name: "Gemini 3.5 Flash", provider: "Google AI", latency: "Sub-200ms", task: "Highly responsive real-time chatbots & file structures" },
    { name: "Gemini 3.1 Pro", provider: "Google AI", latency: "Moderate", task: "Advanced logical reasoning, structural coding, and mathematical mapping" },
    { name: "GPT-4o Enterprise", provider: "OpenAI", latency: "Fast", task: "Intelligent document structuring and multilingual pipelines" },
  ];

  return (
    <div className="relative pt-16">
      {/* 1. HERO HEADER */}
      <section className="relative py-24 md:py-32 bg-slate-950 overflow-hidden text-center">
        <ThreeCanvas mode="brain" className="opacity-60" speed={1.5} />
        <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center gap-6">
          <Badge>AI & Cognitive Systems</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-sans leading-tight">
            Natively Integrated <br />
            <GradientText from="from-purple-400" via="via-teal-400" to="to-blue-500">
              Artificial Intelligence
            </GradientText>
          </h1>
          <p className="text-slate-400 text-sm md:text-base max-w-xl leading-relaxed">
            We don't just paste standard widgets. Nexfuza crafts custom backends with native API proxies that enable your software to think, reason, and automate.
          </p>
        </div>
      </section>

      {/* 2. CORE SOLUTIONS SHOWCASE */}
      <Section id="cognitive-solutions" backgroundGlow="purple">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 gap-4">
          <Badge>Bespoke Implementations</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight font-sans">
            AI Services Mapped to Business Metrics
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {solutions.map((sol, i) => (
            <Card3D key={i} glowColor="purple" className="flex flex-col gap-6 text-left h-full">
              <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800/85 flex items-center justify-center">
                {sol.icon}
              </div>
              <div className="flex flex-col gap-3 flex-grow">
                <h3 className="text-lg font-bold text-white tracking-wide">{sol.title}</h3>
                <p className="text-xs leading-relaxed text-slate-400">{sol.desc}</p>
              </div>
              <div className="border-t border-slate-900 pt-5 mt-2 flex flex-col gap-2">
                {sol.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                    <Sparkles className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </Card3D>
          ))}
        </div>
      </Section>

      {/* 3. COGNITIVE ORCHESTRATION PIPELINE */}
      <Section id="orchestration-engine" backgroundGlow="teal">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 text-left flex flex-col items-start gap-6">
            <Badge>Technical Deep Dive</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight font-sans">
              Our Secure LLM Integration Framework
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              We understand security. When we integrate Gemini or GPT models, we create server-side proxies to hold credentials securely.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
              Your customer data is never sent directly from browser bundles. We sanitize inputs on Express gateways, run strict PII maskers, cache semantic results to save on token pricing, and implement JWT tokens to authenticate every client request.
            </p>
          </div>

          <div className="lg:col-span-5 h-[320px] relative rounded-2xl border border-slate-900 bg-slate-900/10 overflow-hidden flex items-center justify-center">
            <ThreeCanvas mode="server" speed={1.1} />
            <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/5 to-purple-600/5 pointer-events-none" />
          </div>
        </div>
      </Section>

      {/* 4. MODEL SELECTION GRID */}
      <Section id="model-roster" backgroundGlow="both">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 gap-4">
          <Badge>Optimal Roster</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight font-sans">
            Dynamic Model Matching
          </h2>
          <p className="text-sm text-slate-400">
            We don't use a single model for everything. We map tasks to specific nodes depending on latency, cost, and complexity constraints.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {modelSpecs.map((spec, i) => (
            <div key={i} className="p-6 rounded-2xl bg-slate-900/30 border border-slate-900 text-left flex flex-col gap-4">
              <span className="text-[10px] font-mono tracking-widest text-teal-400 uppercase">
                {spec.provider}
              </span>
              <h3 className="text-sm font-bold text-white tracking-wide">{spec.name}</h3>
              <p className="text-xs text-slate-400 leading-relaxed flex-grow">{spec.task}</p>
              <div className="border-t border-slate-900 pt-3 flex items-center justify-between text-[10px] font-mono text-slate-500">
                <span>Latency Spec</span>
                <span>{spec.latency}</span>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
