import { useState } from "react";
import { Section, Badge, GradientText, Card3D } from "../components/UI";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
  cat: "architecture" | "timeline" | "budget" | "support";
}

export default function FAQPage() {
  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  const [selectedCat, setSelectedCat] = useState<"all" | "architecture" | "timeline" | "budget" | "support">("all");

  const faqs: FaqItem[] = [
    {
      cat: "architecture",
      q: "What programming languages and databases does Nexfuza prefer?",
      a: "For frontend interfaces, we specialize in strictly typed TypeScript, React.js, and Tailwind CSS. For backend microservices, we build using Node.js and Express. For databases, we prefer robust relational PostgreSQL databases (managed via Cloud SQL or Drizzle ORM) and memory-based Redis caches.",
    },
    {
      cat: "architecture",
      q: "Can Nexfuza integrate custom machine learning or Gemini APIs?",
      a: "Yes. Cognitive integration is our major capability. We build secure backend routes to proxy model requests (such as Google Gemini, OpenAI GPT pipelines, or custom text-to-speech models) without exposing secret API credentials to the browser.",
    },
    {
      cat: "timeline",
      q: "How long does a standard custom software project take?",
      a: "Our timelines follow our 14-step timeline guidelines. Small scale MVPs or single-view panels typically take 1 to 2 months. Complex enterprise-scale ERP dispatch software, hospital suites, or multi-tenant SaaS platforms typically take 4 to 6 months.",
    },
    {
      cat: "timeline",
      q: "How does the asynchronous coordination model work?",
      a: "Because we hire global senior talent remotely, we do not require a physical office. We establish active Slack communication lines and post asynchronous daily updates. Every week, we compile a clickable demo build illustrating completed sprint milestones.",
    },
    {
      cat: "budget",
      q: "How do you calculate billing and budgets?",
      a: "We bill based on milestone completions, never hidden hourly rates. We align with you during Phase 1 (Requirement Planning) to define the budget. You pay set percentages when specific milestones (e.g., Figma design approval, API router completion, final deployment) are validated.",
    },
    {
      cat: "budget",
      q: "Are cloud hosting and database fees included in your pricing?",
      a: "Cloud Run and Cloud SQL costs are billed directly to your own Google Cloud console. Because our architectures scale to zero when inactive, we keep hosting fees to a absolute minimum (often staying within the free tier during initial scaling phases).",
    },
    {
      cat: "support",
      q: "What happens after the software is successfully deployed?",
      a: "Deployment is just day one. Depending on your contract (Starter, Professional, or Enterprise), we provide continuous DevOps support, daily server logs audits, node dependency updates, database backups, and security patching to guarantee zero-downtime operations.",
    },
    {
      cat: "support",
      q: "Do we own the full intellectual property and code repositories?",
      a: "100% yes. Upon final milestone payment, we sign over the full copyright, Transfer Git repository ownership, hand over Google Cloud container paths, and give you complete control over your systems.",
    },
  ];

  const categories = [
    { id: "all", name: "All Categories" },
    { id: "architecture", name: "Architecture & Code" },
    { id: "timeline", name: "Timelines & Sprints" },
    { id: "budget", name: "Budgets & Milestones" },
    { id: "support", name: "Support & Handover" },
  ];

  const filteredFaqs = faqs.filter((faq) => selectedCat === "all" || faq.cat === selectedCat);

  return (
    <div className="relative pt-16">
      {/* 1. HERO HEADER */}
      <section className="relative py-20 bg-slate-950 overflow-hidden text-center border-b border-slate-900">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-teal-500/5 blur-[100px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center gap-5">
          <Badge>Knowledge Repository</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight font-sans">
            Frequently Asked <br />
            <GradientText from="from-teal-400" via="via-purple-400" to="to-indigo-400">
              Technical Questions
            </GradientText>
          </h1>
          <p className="text-slate-400 text-sm max-w-xl leading-relaxed">
            Have questions about architecture, pricing milestones, IP ownership, or global remote talent? We believe in absolute transparency. Browse our technical ledger.
          </p>
        </div>
      </section>

      {/* 2. FAQS DIRECTORY */}
      <Section id="faqs-panel" backgroundGlow="both">
        <div className="flex flex-col gap-10 max-w-4xl mx-auto">
          {/* Categories Tab list */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCat(cat.id as any)}
                className={`px-4.5 py-2 rounded-full text-xs font-medium font-sans tracking-wide transition-all border cursor-pointer ${
                  selectedCat === cat.id
                    ? "bg-teal-400 border-teal-400 text-slate-950 shadow-md"
                    : "bg-slate-900/40 border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Accordion List */}
          <div className="flex flex-col gap-4 mt-4">
            {filteredFaqs.map((faq, i) => {
              const uniqueId = `faq-${faq.cat}-${i}`;
              const isOpen = activeFaq === uniqueId;
              return (
                <div
                  key={uniqueId}
                  className="rounded-2xl border border-slate-800/80 bg-slate-900/20 overflow-hidden text-left"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : uniqueId)}
                    className="w-full px-6 py-5.5 flex items-center justify-between text-white font-medium text-sm md:text-base hover:bg-slate-900/40 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5 pr-4">
                      <HelpCircle className="w-4.5 h-4.5 text-teal-400 shrink-0" />
                      <span>{faq.q}</span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 transition-transform duration-300 shrink-0 ${
                        isOpen ? "rotate-180 text-teal-400" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-xs md:text-sm text-slate-400 leading-relaxed border-t border-slate-900/60">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Section>
    </div>
  );
}
