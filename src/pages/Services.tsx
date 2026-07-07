import { useState } from "react";
import { Section, Badge, GradientText, Card3D } from "../components/UI";
import {
  Search,
  Cpu,
  Globe,
  Smartphone,
  Sparkles,
  Database,
  ShieldCheck,
  Server,
  Code,
  LayoutGrid,
} from "lucide-react";

interface ServiceItem {
  name: string;
  desc: string;
  icon: any;
  category: "custom" | "automation" | "ai" | "devops";
  tags: string[];
}

export default function Services() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"all" | "custom" | "automation" | "ai" | "devops">("all");

  const categories = [
    { id: "all", name: "All Solutions" },
    { id: "custom", name: "Custom Code & Apps" },
    { id: "automation", name: "Business & ERP Automation" },
    { id: "ai", name: "Cognitive AI Integrations" },
    { id: "devops", name: "DevOps & Long-Term Support" },
  ];

  const services: ServiceItem[] = [
    // Custom Code
    {
      name: "Custom Software Development",
      desc: "Tailor-made software crafted from scratch according to detailed specifications. Ideal for solving unique operational bottlenecks.",
      icon: <Code className="w-5 h-5 text-teal-400" />,
      category: "custom",
      tags: ["handcrafted", "bespoke", "architecture"],
    },
    {
      name: "Website Development",
      desc: "Stunning, high-conversion static and dynamic websites loaded with interactions, parallax scrolling, and responsive layouts.",
      icon: <Globe className="w-5 h-5 text-teal-400" />,
      category: "custom",
      tags: ["responsive", "animations", "marketing"],
    },
    {
      name: "Web Application Development",
      desc: "Full-scale SaaS platforms and transactional dashboards utilizing optimized client states and modular APIs.",
      icon: <LayoutGrid className="w-5 h-5 text-teal-400" />,
      category: "custom",
      tags: ["saas", "spa", "reactive"],
    },
    {
      name: "Mobile App Development",
      desc: "Native and cross-platform companion apps optimized for smooth touch targets, fast load speeds, and offline persistence.",
      icon: <Smartphone className="w-5 h-5 text-teal-400" />,
      category: "custom",
      tags: ["ios", "android", "mobile"],
    },
    {
      name: "Android Development",
      desc: "Dedicated Kotlin-native engineering maximizing physical device hardware, backgrounds workers, and Google Play policies.",
      icon: <Smartphone className="w-5 h-5 text-teal-400" />,
      category: "custom",
      tags: ["kotlin", "playstore", "native"],
    },
    {
      name: "iOS Development",
      desc: "Dedicated Swift-native engineering complying with strict Apple Design Guidelines, core haptics, and App Store safety standards.",
      icon: <Smartphone className="w-5 h-5 text-teal-400" />,
      category: "custom",
      tags: ["swift", "appstore", "native"],
    },
    {
      name: "React Development",
      desc: "Component-focused design using advanced React hooks, code-splitting, lazy-loading assets, and state memoization.",
      icon: <Code className="w-5 h-5 text-teal-400" />,
      category: "custom",
      tags: ["react", "vite", "typescript"],
    },
    {
      name: "Node.js Development",
      desc: "Ultra-fast backend server design built on non-blocking event-driven architectures capable of handling heavy concurrent traffic.",
      icon: <Server className="w-5 h-5 text-teal-400" />,
      category: "custom",
      tags: ["node", "express", "backend"],
    },
    {
      name: "MERN Stack Development",
      desc: "Comprehensive database-to-UI stack alignment using Mongo, Express, React, and Node for clean full-stack deployment.",
      icon: <Database className="w-5 h-5 text-teal-400" />,
      category: "custom",
      tags: ["fullstack", "mongodb", "js"],
    },

    // Automation
    {
      name: "Admin Panels",
      desc: "Dynamic administrative panels built to view, filter, edit, and export internal operational statistics easily.",
      icon: <LayoutGrid className="w-5 h-5 text-purple-400" />,
      category: "automation",
      tags: ["admin", "dashboards", "reports"],
    },
    {
      name: "Custom Dashboards",
      desc: "High-end visual data hubs showing charts, dynamic timelines, and key company indicators in real-time.",
      icon: <LayoutGrid className="w-5 h-5 text-purple-400" />,
      category: "automation",
      tags: ["charts", "recharts", "insights"],
    },
    {
      name: "CRM Systems",
      desc: "Customer Relationship Management suites mapped to your sales pipelines, contact logs, and marketing funnels.",
      icon: <UsersIcon className="w-5 h-5 text-purple-400" />,
      category: "automation",
      tags: ["leads", "sales", "funnel"],
    },
    {
      name: "ERP Platforms",
      desc: "Comprehensive Enterprise Resource Planning systems syncing inventory, staffing, logistics, and payroll.",
      icon: <Cpu className="w-5 h-5 text-purple-400" />,
      category: "automation",
      tags: ["enterprise", "operations", "hr"],
    },
    {
      name: "POS Software",
      desc: "Point of Sale software utilizing fast lookup mechanisms, barcode processing, and sub-second receipt generation.",
      icon: <Code className="w-5 h-5 text-purple-400" />,
      category: "automation",
      tags: ["billing", "retail", "hardware"],
    },
    {
      name: "Inventory Management System",
      desc: "Warehouse management system with stock indicators, automated low-stock warnings, and barcode trackers.",
      icon: <Database className="w-5 h-5 text-purple-400" />,
      category: "automation",
      tags: ["warehouse", "supplies", "stock"],
    },
    {
      name: "School Management System",
      desc: "Comprehensive academic platform managing student profiles, grade tracking, fee invoicing, and online portals.",
      icon: <LayoutGrid className="w-5 h-5 text-purple-400" />,
      category: "automation",
      tags: ["education", "grading", "invoicing"],
    },
    {
      name: "Hospital Management System",
      desc: "HIPAA-compliant platforms linking electronic health records, diagnostic summaries, and clinic calendar boards.",
      icon: <ShieldCheck className="w-5 h-5 text-purple-400" />,
      category: "automation",
      tags: ["healthcare", "ehr", "hipaa"],
    },
    {
      name: "Beauty Parlour Software",
      desc: "Specialized client scheduling, automated reminders, and aesthetician allocation tables.",
      icon: <UsersIcon className="w-5 h-5 text-purple-400" />,
      category: "automation",
      tags: ["salon", "bookings", "staffing"],
    },
    {
      name: "Restaurant Software",
      desc: "Kitchen order display boards, table reservation visualizers, and online food ordering gateways.",
      icon: <LayoutGrid className="w-5 h-5 text-purple-400" />,
      category: "automation",
      tags: ["kitchen", "food", "table-mapping"],
    },
    {
      name: "Business Process Automation",
      desc: "Identify repetitive human workflows and script them into instant server background tasks.",
      icon: <Cpu className="w-5 h-5 text-purple-400" />,
      category: "automation",
      tags: ["cron", "scripting", "efficiency"],
    },

    // AI
    {
      name: "AI Chatbots",
      desc: "Customer-facing conversational bots retaining product context and dynamically answering queries.",
      icon: <Sparkles className="w-5 h-5 text-blue-400" />,
      category: "ai",
      tags: ["nlp", "chat", "assistants"],
    },
    {
      name: "AI Autonomous Agents",
      desc: "Task-oriented virtual agents capable of reading emails, structuring files, and updating CRM records without human triggers.",
      icon: <Sparkles className="w-5 h-5 text-blue-400" />,
      category: "ai",
      tags: ["agents", "automation", "reasoning"],
    },
    {
      name: "OpenAI Integration",
      desc: "Secure API proxying to GPT models for advanced content generation, classification, and embeddings search.",
      icon: <Sparkles className="w-5 h-5 text-blue-400" />,
      category: "ai",
      tags: ["gpt", "embeddings", "openai"],
    },
    {
      name: "Gemini AI Integration",
      desc: "Natively implementing Google's Gemini Flash and Pro series models for advanced audio-to-text, vision, and planning.",
      icon: <Sparkles className="w-5 h-5 text-blue-400" />,
      category: "ai",
      tags: ["gemini", "google", "multimodal"],
    },

    // DevOps & Support
    {
      name: "Cloud Deployment",
      desc: "Robust container setups using Docker and Google Cloud Run for zero-downtime, microsecond scaling web infrastructure.",
      icon: <Server className="w-5 h-5 text-emerald-400" />,
      category: "devops",
      tags: ["cloud", "docker", "gcp"],
    },
    {
      name: "API Development",
      desc: "Strict RESTful and GraphQL API layout planning, with typed JSON payloads, secure CORS handling, and Swagger documentation.",
      icon: <Code className="w-5 h-5 text-emerald-400" />,
      category: "devops",
      tags: ["api", "rest", "graphql"],
    },
    {
      name: "Payment Gateway Integration",
      desc: "Integrating global credit processing solutions including Stripe, PayPal, Razorpay, and direct credit card rails securely.",
      icon: <Database className="w-5 h-5 text-emerald-400" />,
      category: "devops",
      tags: ["stripe", "billing", "pci-compliance"],
    },
    {
      name: "Performance Optimization",
      desc: "Speed up slow queries, optimize database indexes, compress assets, and bundle chunking to achieve 99+ Lighthouse speed scores.",
      icon: <Server className="w-5 h-5 text-emerald-400" />,
      category: "devops",
      tags: ["lighthouse", "indexing", "caching"],
    },
    {
      name: "Continuous Maintenance & Support",
      desc: "Active security scanning, node package updates, log auditing, and immediate database restore points.",
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      category: "devops",
      tags: ["monitoring", "security", "backup"],
    },
    {
      name: "Technical Consulting",
      desc: "Strategic reviews of your existing codebases, cloud expenditure, database designs, and structural scaling pathways.",
      icon: <UsersIcon className="w-5 h-5 text-emerald-400" />,
      category: "devops",
      tags: ["strategy", "audit", "security"],
    },
  ];

  // Helper UsersIcon to bypass missing imports
  function UsersIcon(props: any) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }

  // Filter logic
  const filteredServices = services.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory = selectedCategory === "all" || s.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="relative pt-16">
      {/* 1. HERO TITLE */}
      <section className="relative py-20 bg-slate-950 overflow-hidden text-center border-b border-slate-900">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-teal-500/5 blur-[100px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center gap-5">
          <Badge>Custom Capability Directory</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight font-sans">
            Our Custom Software <br />
            <GradientText from="from-teal-400" via="via-purple-400" to="to-indigo-400">
              Service Ecosystem
            </GradientText>
          </h1>
          <p className="text-slate-400 text-sm max-w-xl leading-relaxed">
            We don't build generic boxes. Browse our detailed service ledger representing custom codebases, modular enterprise automations, neural AI layers, and secure cloud setups.
          </p>
        </div>
      </section>

      {/* 2. DIRECTORY FILTER & SEARCH */}
      <Section id="directory-panel" backgroundGlow="both" className="!py-12">
        <div className="flex flex-col gap-8">
          {/* Search bar & Category filters */}
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Category tabs */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id as any)}
                  className={`px-4 py-2 rounded-full text-xs font-medium font-sans tracking-wide transition-all border cursor-pointer ${
                    selectedCategory === cat.id
                      ? "bg-teal-400 border-teal-400 text-slate-950 shadow-md shadow-teal-400/10"
                      : "bg-slate-900/50 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Input Search */}
            <div className="relative w-full lg:max-w-xs">
              <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search services or tags..."
                className="w-full bg-slate-900/80 border border-slate-800 rounded-full pl-11 pr-5 py-3 text-xs text-white focus:outline-none focus:border-teal-500/40 transition-all"
              />
            </div>
          </div>

          {/* Service Cards Grid */}
          {filteredServices.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-4">
              {filteredServices.map((service, i) => {
                const colors = {
                  custom: "teal",
                  automation: "purple",
                  ai: "blue",
                  devops: "teal",
                };
                return (
                  <Card3D
                    key={i}
                    glowColor={colors[service.category] as any}
                    className="flex flex-col gap-5 text-left h-full"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0">
                        {service.icon}
                      </div>
                      <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">
                        {service.category === "custom"
                          ? "Handcrafted Code"
                          : service.category === "automation"
                          ? "Operations ERP"
                          : service.category === "ai"
                          ? "AI Engine"
                          : "DevOps & QA"}
                      </span>
                    </div>

                    <div className="flex flex-col gap-2 flex-grow">
                      <h3 className="text-base font-bold text-white tracking-wide">
                        {service.name}
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-400">{service.desc}</p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-900 mt-2">
                      {service.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded bg-slate-950 border border-slate-900 text-[10px] text-slate-500 font-mono"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </Card3D>
                );
              })}
            </div>
          ) : (
            <div className="py-16 text-center text-slate-500 font-sans border border-dashed border-slate-900 rounded-2xl bg-slate-900/10">
              <p className="text-sm">No services matched your current query or filter tags.</p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("all");
                }}
                className="mt-4 text-xs font-mono text-teal-400 underline hover:text-teal-300"
              >
                Reset Directory Filters
              </button>
            </div>
          )}
        </div>
      </Section>
    </div>
  );
}
