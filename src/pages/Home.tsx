import { Link } from "react-router-dom";
import { motion } from "motion/react";
import nexfuzaLogo from "../assets/images/nexfuzaimg.jpeg";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Cpu,
  Globe,
  Database,
  Smartphone,
  CheckCircle,
  HelpCircle,
  Users,
  ChevronDown,
} from "lucide-react";
import { Section, Button, Badge, GradientText, Card3D, TypingEffect } from "../components/UI";
import ThreeCanvas from "../components/ThreeCanvas";
import { useState } from "react";

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const stats = [
    { value: "100%", label: "Remote Success" },
    { value: "45+", label: "Projects Deployed" },
    { value: "98%", label: "Client Retention" },
    { value: "24/7", label: "DevOps Support" },
  ];

  const previewServices = [
    {
      title: "Custom Software",
      desc: "Architected completely from scratch according to your specific enterprise operations and business goals.",
      icon: <Cpu className="w-6 h-6 text-teal-400" />,
      features: ["ERP & CRM Suites", "Automated POS Systems", "Hospital/School Portals"],
      color: "teal",
    },
    {
      title: "Intelligent AI Systems",
      desc: "Supercharge processes with autonomous agents, transcription scribes, and modern LLM pipelines.",
      icon: <Sparkles className="w-6 h-6 text-purple-400" />,
      features: ["Autonomous AI Agents", "Gemini & OpenAI Pipelines", "Vector Search Embeddings"],
      color: "purple",
    },
    {
      title: "Mobile App Engineering",
      desc: "Polished native and cross-platform mobile experiences for both iOS and Android stores.",
      icon: <Smartphone className="w-6 h-6 text-blue-400" />,
      features: ["Swift & Kotlin Native", "React Native & Flutter", "Offline-first Local Syncing"],
      color: "blue",
    },
  ];

  const whyChooseUs = [
    {
      title: "100% Client-Specific Design",
      desc: "We do not believe in pre-packaged templates. Every database index, visual asset, and API route is handcrafted for your unique challenge.",
      icon: <ShieldCheck className="w-5 h-5 text-teal-400" />,
    },
    {
      title: "Advanced AI-First Architecture",
      desc: "We embed intelligence natively. Your software can automatically classify documents, draft replies, and optimize itself over time.",
      icon: <Cpu className="w-5 h-5 text-purple-400" />,
    },
    {
      title: "Direct Engineering Access",
      desc: "No layers of account managers. Speak directly to senior software architects who understand code, databases, and business value.",
      icon: <Users className="w-5 h-5 text-blue-400" />,
    },
    {
      title: "Long-Term Dev Support",
      desc: "Deployment is just day one. We offer continuous DevOps, maintenance patches, security audits, and functional updates forever.",
      icon: <TrendingUp className="w-5 h-5 text-emerald-400" />,
    },
  ];

  const coreProcess = [
    { step: "01", name: "Requirements & Plan", desc: "Detailed analysis and software blueprint drafts." },
    { step: "02", name: "High-Fidelity UI/UX", desc: "Crafting beautiful, accessible wireframes and interactive mockups." },
    { step: "03", name: "Robust Development", desc: "Scalable frontend states synced to high-performance backend pipelines." },
    { step: "04", name: "QA & Cloud Launch", desc: "Automated test suites and secure deployment on Cloud Run." },
  ];

  const homeFaqs = [
    {
      q: "Does Nexfuza use pre-built templates or SaaS builders?",
      a: "Absolutely not. Every single software we build is custom-architected from the ground up using clean, native code (TypeScript, React, Node.js, Postgres, etc.) completely customized to our client's unique requirements.",
    },
    {
      q: "What does the 100% Remote working model mean for clients?",
      a: "It means we hire the absolute best software engineering talent globally rather than restricting ourselves to a single city. We operate across time zones with standard daily asynchronous summaries, weekly video syncs, and dedicated Slack channels.",
    },
    {
      q: "How does the automated AI inquiry analysis work?",
      a: "When you submit a project inquiry via our Contact form, our backend system parses your specifications and uses our server-side Gemini AI model to instantly map out an initial architectural blueprint, suggest a tech stack, and generate a 4-phase development roadmap. You can view and download this blueprint immediately on our thank you page!",
    },
  ];

  const sampleReviews = [
    {
      quote: "Nexfuza delivered our custom logistics system 2 weeks ahead of schedule. The dynamic dispatcher dashboard they built feels premium and functions without a single lag.",
      author: "Marcus Vance",
      role: "VP of Operations, CargoLogix USA",
    },
    {
      quote: "Our clinical team was amazed by the voice-scribe AI integration. Doctors just speak, and patients receive perfectly structured visit summaries in real-time.",
      author: "Dr. Ananya Rao",
      role: "Chief Medical Officer, NexaCare Clinics",
    },
  ];

  return (
    <div className="relative pt-16 overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center bg-slate-950 overflow-hidden py-16">
        {/* Particle Canvas Underlay */}
        <ThreeCanvas mode="particles" speed={0.8} />

        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge>International Custom Development</Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] font-sans"
            >
              We Build Intelligent <br />
              <GradientText from="from-teal-400" via="via-cyan-300" to="to-purple-500">
                <TypingEffect words={["Custom Software", "Enterprise ERPs", "Mobile Apps", "AI Platforms"]} />
              </GradientText>{" "}
              <br />
              That Grows Business.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-400 text-sm md:text-base max-w-xl leading-relaxed"
            >
              Nexfuza develops custom-designed software fully tailored to your exact operational workflows. From requirement planning to AI integration and lifelong DevOps support, we build software that drives real revenue.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <Link to="/contact" className="w-full sm:w-auto">
                <Button variant="primary" className="w-full sm:w-auto justify-center" withArrow>
                  Request SOW Blueprint
                </Button>
              </Link>
              <Link to="/services" className="w-full sm:w-auto">
                <Button variant="secondary" className="w-full sm:w-auto justify-center">
                  Explore Services
                </Button>
              </Link>
            </motion.div>

            {/* Micro Stats Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-slate-900 w-full mt-4"
            >
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col items-start">
                  <span className="text-xl md:text-2xl font-bold font-mono text-white bg-clip-text bg-gradient-to-r from-teal-400 to-purple-400">
                    {stat.value}
                  </span>
                  <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right 3D Visual Column */}
          <div className="lg:col-span-5 h-[350px] lg:h-[450px] relative flex items-center justify-center bg-slate-900/10 rounded-3xl border border-slate-900 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/5 to-purple-600/5 pointer-events-none" />
            <ThreeCanvas mode="brain" className="opacity-95" speed={1.2} />

            {/* Ambient Tech floating elements */}
            <div className="absolute top-8 left-8 p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 backdrop-blur-md flex items-center gap-2 animate-bounce duration-[6000ms]">
              <div className="w-5 h-5 rounded overflow-hidden border border-slate-800 shrink-0">
                <img 
                  src={nexfuzaLogo} 
                  alt="Nexfuza Logo Symbol" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-[10px] font-mono text-slate-300">Gemini-3.5 API Integrations</span>
            </div>

            <div className="absolute bottom-8 right-8 p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 backdrop-blur-md flex items-center gap-2 animate-bounce duration-[8000ms]">
              <Database className="w-4 h-4 text-purple-400" />
              <span className="text-[10px] font-mono text-slate-300">Relational Scalability</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE NEXFUZA SECTION */}
      <Section id="why-nexfuza" backgroundGlow="teal">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 gap-4">
          <Badge>Engineering Craft</Badge>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white font-sans">
            Why Custom Software Always Outperforms Off-The-Shelf
          </h2>
          <p className="text-sm text-slate-400">
            Nexfuza develops systems fully molded to your workflows, rather than forcing your teams to work around rigid templates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {whyChooseUs.map((item, i) => (
            <Card3D key={i} glowColor="teal" className="flex gap-5 items-start">
              <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0 mt-1">
                {item.icon}
              </div>
              <div className="flex flex-col gap-2 text-left">
                <h3 className="text-sm font-semibold text-white tracking-wide">{item.title}</h3>
                <p className="text-xs leading-relaxed text-slate-400">{item.desc}</p>
              </div>
            </Card3D>
          ))}
        </div>
      </Section>

      {/* 3. FEATURED SERVICES SECTION */}
      <Section id="services-preview" backgroundGlow="purple">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="flex flex-col items-start text-left max-w-2xl gap-4">
            <Badge>Comprehensive Services</Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white font-sans">
              Custom Engineering Across All Software Formats
            </h2>
          </div>
          <Link to="/services">
            <Button variant="secondary" className="group">
              View All 30+ Services <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {previewServices.map((service, i) => (
            <Card3D key={i} glowColor={service.color as any} className="flex flex-col gap-6 text-left h-full">
              <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center">
                {service.icon}
              </div>
              <div className="flex flex-col gap-2.5 flex-grow">
                <h3 className="text-lg font-bold text-white tracking-wide">{service.title}</h3>
                <p className="text-xs leading-relaxed text-slate-400">{service.desc}</p>
              </div>
              <div className="border-t border-slate-900 pt-5 mt-2 flex flex-col gap-2">
                {service.features.map((feature, j) => (
                  <div key={j} className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </Card3D>
          ))}
        </div>
      </Section>

      {/* 4. ACTIVE PROCESS ROADMAP */}
      <Section id="process-preview" backgroundGlow="both">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 gap-4">
          <Badge>Transparent Lifecycles</Badge>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white font-sans">
            How We Take Your Project From Draft To Production
          </h2>
          <p className="text-sm text-slate-400">
            We employ an interactive 14-step timeline emphasizing thorough research, continuous updates, and active collaboration. Here is a glance:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {coreProcess.map((item, i) => (
            <div key={i} className="relative p-6 rounded-2xl bg-slate-900/30 border border-slate-900 text-left flex flex-col gap-4">
              <span className="text-2xl font-mono font-bold text-teal-400/20 absolute top-4 right-6">
                {item.step}
              </span>
              <h3 className="text-sm font-bold text-white tracking-wide mt-2">{item.name}</h3>
              <p className="text-xs leading-relaxed text-slate-400">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <Link to="/process">
            <Button variant="secondary" className="group">
              Explore Our Full 14-Step Timeline <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </Section>

      {/* 5. CLIENT TESTIMONIALS PREVIEW */}
      <Section id="testimonials-preview" backgroundGlow="none">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col items-start text-left gap-5">
            <Badge>Client Trust</Badge>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white font-sans">
              What Global Innovators Say About Nexfuza
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              We focus on absolute high-end execution, ensuring our clients receive robust software with clean, optimized code architectures.
            </p>
            <Link to="/testimonials" className="mt-2">
              <Button variant="secondary">Read Case Studies & Reviews</Button>
            </Link>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            {sampleReviews.map((rev, i) => (
              <div key={i} className="p-7 rounded-2xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-md text-left relative">
                <p className="text-xs italic text-slate-300 leading-relaxed mb-4">
                  "{rev.quote}"
                </p>
                <div className="flex flex-col text-xs">
                  <span className="font-semibold text-white">{rev.author}</span>
                  <span className="text-slate-500 font-mono text-[10px]">{rev.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 6. FAQ PREVIEW ACCORDION */}
      <Section id="faq-preview" backgroundGlow="teal">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 gap-4">
          <Badge>Knowledge Repository</Badge>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white font-sans">
            Common Inquiries
          </h2>
        </div>

        <div className="max-w-3xl mx-auto flex flex-col gap-4">
          {homeFaqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-xl border border-slate-800/80 bg-slate-900/30 overflow-hidden text-left"
            >
              <button
                onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                className="w-full px-6 py-5 flex items-center justify-between text-white font-medium text-sm md:text-base hover:bg-slate-900/50 transition-colors cursor-pointer"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-teal-400 transition-transform duration-300 ${
                    activeFaq === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {activeFaq === i && (
                <div className="px-6 pb-5 pt-1 text-xs text-slate-400 leading-relaxed border-t border-slate-900">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <Link to="/faq">
            <Button variant="ghost">View Comprehensive FAQs</Button>
          </Link>
        </div>
      </Section>

      {/* 7. CTA BANNER */}
      <section className="relative py-20 overflow-hidden bg-slate-950 border-t border-b border-slate-900">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 via-transparent to-purple-600/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[350px] rounded-full bg-teal-500/5 blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-6 relative z-10">
          <Badge>Start Building Today</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white font-sans">
            Ready to Translate Your Business Goals Into Software?
          </h2>
          <p className="text-slate-400 text-sm max-w-xl leading-relaxed">
            Submit your project parameters and get an automated technical architecture draft, estimated duration, and budget recommendations within 10 seconds.
          </p>
          <Link to="/contact" className="mt-4">
            <Button variant="primary" className="px-8 py-4 text-sm" withArrow>
              Generate AI Scope of Work Blueprint
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
