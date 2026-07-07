import { useState } from "react";
import { Link } from "react-router-dom";
import { Section, Badge, GradientText, Card3D, Button } from "../components/UI";
import { Check, Info, HelpCircle } from "lucide-react";

export default function Pricing() {
  const [sliderVal, setSliderVal] = useState(2); // slider for custom estimator

  const plans = [
    {
      name: "Starter Package",
      price: "$5,000 - $15,000",
      time: "1 - 2 Months",
      desc: "Ideal for small businesses or fast-growing startups seeking custom websites or targeted single-view MVPs.",
      features: [
        "100% Handcrafted React.js SPA",
        "Fully Responsive Web Layouts",
        "Express RESTful API routing",
        "Relational Postgres db setups",
        "Secure environments & auth keys",
        "Docker & Cloud Run setup",
        "1 Month direct post-launch QA",
      ],
      isPopular: false,
    },
    {
      name: "Professional Suite",
      price: "$25,000 - $50,000",
      time: "2 - 3 Months",
      desc: "Perfect for multi-clinic, scaling SaaS, and administrative networks seeking complex databases, dashboards, and AI tools.",
      features: [
        "Advanced Multi-view React web apps",
        "Bespoke Dashboard & CRM grids",
        "Interactive analytics and charting",
        "Secure Stripe Connect payment API",
        "Custom Gemini / OpenAI integrations",
        "Voice transcribing & Chatbots",
        "Robust Redis memory caches",
        "3 Months continuous DevOps support",
      ],
      isPopular: true,
    },
    {
      name: "Enterprise Core",
      price: "$75,000 - $100,000+",
      time: "4 - 6 Months",
      desc: "Comprehensive custom architectures for cargo logistics, dynamic dispatchers, hospital EHR portals, and automated ERP structures.",
      features: [
        "Full-Scale Multi-tenant SaaS suites",
        "Native Android/iOS Companion Apps",
        "Heavy dynamic task scheduling workers",
        "Automated PDF Blueprint Generators",
        "Custom pgvector embeddings search",
        "Highly redundant database replica pods",
        "Staff onboarding & SLA agreements",
        "12 Months technical SLA support",
      ],
      isPopular: false,
    },
  ];

  // Dynamic slider estimator
  const sliderEstimates = [
    { label: "Single-View App / MVP", budget: "$5,000 - $10,000", time: "3 - 5 Weeks", tech: "React, Vite, Express, Local State" },
    { label: "CRM / Custom Admin Panel", budget: "$12,000 - $20,000", time: "6 - 8 Weeks", tech: "React, Express, PostgreSQL, Chart.js" },
    { label: "SaaS Platform / Clinic App", budget: "$25,000 - $45,000", time: "2 - 3 Months", tech: "React, Express, Redis, PostgreSQL, OpenAI" },
    { label: "Enterprise ERP / Logistics", budget: "$75,000 - $120,000", time: "4 - 6 Months", tech: "React, Express, PostgreSQL, pgvector, Docker, Cloud Run" },
  ];

  const currentEstimate = sliderEstimates[sliderVal] || sliderEstimates[1];

  return (
    <div className="relative pt-16">
      {/* 1. HERO TITLE */}
      <section className="relative py-20 bg-slate-950 overflow-hidden text-center border-b border-slate-900">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-teal-500/5 blur-[100px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center gap-5">
          <Badge>Fair Billing Guidelines</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight font-sans">
            Clear, Transparent <br />
            <GradientText from="from-teal-400" via="via-purple-400" to="to-indigo-400">
              Project Pricing
            </GradientText>
          </h1>
          <p className="text-slate-400 text-sm max-w-xl leading-relaxed">
            We don't surprise you with hidden hourly fees. We plan the scope, estimate hours, and bill on clear project milestones.
          </p>
        </div>
      </section>

      {/* 2. PLANS LIST */}
      <Section id="pricing-plans" backgroundGlow="both">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <Card3D
              key={i}
              glowColor={plan.isPopular ? "purple" : "none"}
              className={`flex flex-col gap-6 text-left h-full justify-between p-8 relative ${
                plan.isPopular ? "border-purple-500/40 bg-slate-900/60" : ""
              }`}
            >
              {plan.isPopular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-[9px] font-mono tracking-widest uppercase bg-purple-500 text-white font-bold border border-purple-400/20">
                  ⚡ Most Recommended
                </span>
              )}

              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg font-bold text-white tracking-wide">{plan.name}</h3>
                  <span className="text-slate-500 text-xs font-mono">Est: {plan.time}</span>
                </div>

                <div className="flex flex-col gap-1.5 pt-2">
                  <span className="text-2xl md:text-3xl font-extrabold text-white font-sans bg-clip-text bg-gradient-to-r from-teal-400 to-purple-400">
                    {plan.price}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">
                    Milestone-based billing
                  </span>
                </div>

                <p className="text-xs leading-relaxed text-slate-400 mt-2">{plan.desc}</p>

                <div className="border-t border-slate-900/60 pt-5 mt-2 flex flex-col gap-3">
                  {plan.features.map((feat, idx) => (
                    <div key={idx} className="flex gap-2.5 items-start text-xs text-slate-300">
                      <Check className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 border-t border-slate-950 mt-4">
                <Link to="/contact">
                  <Button variant={plan.isPopular ? "primary" : "secondary"} className="w-full text-center">
                    Request custom SOW proposal
                  </Button>
                </Link>
              </div>
            </Card3D>
          ))}
        </div>

        {/* Note Disclaimer banner */}
        <div className="mt-12 p-4.5 rounded-2xl bg-slate-900/30 border border-slate-900 flex items-center gap-3.5 max-w-3xl mx-auto text-left text-xs text-slate-400 leading-relaxed">
          <Info className="w-5 h-5 text-teal-400 shrink-0" />
          <span>
            <strong className="text-white">Milestone Disclaimer:</strong> Final pricing quotes depend completely on unique software requirement specifications, compliance regulations, database sizes, and preferred cloud server configurations.
          </span>
        </div>
      </Section>

      {/* 3. INTERACTIVE ESTIMATOR SLIDER */}
      <Section id="pricing-estimator" backgroundGlow="teal">
        <div className="max-w-3xl mx-auto p-8 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-md text-left flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <Badge>Instant Sandbox Estimator</Badge>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Slide to Scope Your Project Structure
            </h2>
            <p className="text-xs text-slate-400">
              Drag the range slider to select a software format. Get an instant, high-level estimation of your budget and timeline.
            </p>
          </div>

          {/* Range input slider */}
          <div className="flex flex-col gap-3 mt-4">
            <input
              type="range"
              min="0"
              max="3"
              step="1"
              value={sliderVal}
              onChange={(e) => setSliderVal(parseInt(e.target.value))}
              className="w-full accent-teal-400 cursor-pointer h-1.5 bg-slate-950 rounded-lg appearance-none"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono uppercase tracking-wider">
              <span>SPA MVP</span>
              <span>CRM Panel</span>
              <span>Clinic SaaS</span>
              <span>Enterprise ERP</span>
            </div>
          </div>

          {/* Live Estimate result box */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 rounded-xl bg-slate-950 border border-slate-900 mt-2">
            <div className="flex flex-col gap-3">
              <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">
                Selected Format:
              </span>
              <span className="text-base font-bold text-teal-400">{currentEstimate.label}</span>
              <div className="flex flex-col text-[11px] text-slate-400 font-mono mt-1 gap-1">
                <span>Recommended Stack:</span>
                <span className="text-slate-300 font-bold">{currentEstimate.tech}</span>
              </div>
            </div>

            <div className="flex flex-col gap-4 justify-between border-t md:border-t-0 md:border-l border-slate-900 pt-4 md:pt-0 md:pl-6">
              <div className="flex flex-col">
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">
                  Estimated parameters:
                </span>
                <span className="text-xl font-bold text-white font-sans mt-1">
                  {currentEstimate.budget}
                </span>
                <span className="text-xs text-slate-400 mt-1">Duration: {currentEstimate.time}</span>
              </div>

              <Link to="/contact">
                <Button variant="cyan" className="w-full text-center py-2.5 rounded-lg text-xs font-bold mt-2" >
                  Generate Full AI Blueprint &rarr;
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
