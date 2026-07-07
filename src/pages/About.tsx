import { Section, Badge, GradientText, Card3D } from "../components/UI";
import ThreeCanvas from "../components/ThreeCanvas";
import { Compass, Eye, Heart, Milestone, Users, Trophy } from "lucide-react";

export default function About() {
  const values = [
    {
      title: "Unyielding Code Quality",
      desc: "We write clean, strictly-typed, and modular code. No copy-pasting, no bloated packages, and no shortcutting security parameters.",
      icon: <Trophy className="w-5 h-5 text-teal-400" />,
    },
    {
      title: "Architectural Honesty",
      desc: "We recommend exactly what you need. If a standard relational database solves your problem, we will never suggest an over-engineered setup.",
      icon: <Compass className="w-5 h-5 text-purple-400" />,
    },
    {
      title: "Collaborative Partnerships",
      desc: "We align as your technical co-founders. We advise on business optimizations, UI flows, and cost-efficient cloud hosting structures.",
      icon: <Heart className="w-5 h-5 text-blue-400" />,
    },
  ];

  return (
    <div className="relative pt-16">
      {/* 1. HEADER HERO */}
      <section className="relative py-24 md:py-32 bg-slate-950 overflow-hidden text-center">
        <ThreeCanvas mode="particles" className="opacity-40" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center gap-6">
          <Badge>About Nexfuza</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-sans leading-tight">
            We Architect the <br />
            <GradientText from="from-teal-400" via="via-purple-400" to="to-indigo-500">
              Future of Business Software
            </GradientText>
          </h1>
          <p className="text-slate-400 text-sm md:text-base max-w-xl leading-relaxed">
            Nexfuza is an international custom software development company. We solve operational bottlenecks, modernize legacy systems, and integrate artificial intelligence to help companies scale.
          </p>
        </div>
      </section>

      {/* 2. MISSION & VISION */}
      <Section id="mission-vision" backgroundGlow="both">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <Card3D glowColor="teal" className="text-left flex flex-col gap-6">
            <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center">
              <Compass className="w-6 h-6 text-teal-400" />
            </div>
            <div className="flex flex-col gap-3">
              <h2 className="text-2xl font-bold text-white tracking-wide">Our Mission</h2>
              <p className="text-xs md:text-sm leading-relaxed text-slate-400">
                To build high-performance, intelligent custom software that maps perfectly to client operations. We seek to eliminate manual bottlenecks, secure business data structures, and empower teams worldwide through custom technology.
              </p>
            </div>
          </Card3D>

          <Card3D glowColor="purple" className="text-left flex flex-col gap-6">
            <div className="w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center">
              <Eye className="w-6 h-6 text-purple-400" />
            </div>
            <div className="flex flex-col gap-3">
              <h2 className="text-2xl font-bold text-white tracking-wide">Our Vision</h2>
              <p className="text-xs md:text-sm leading-relaxed text-slate-400">
                To become the premier global engineering partner for custom enterprise software and AI integration. We envision a future where companies can automate their entire admin and customer lifecycle through bespoke intelligence platforms.
              </p>
            </div>
          </Card3D>
        </div>
      </Section>

      {/* 3. REMOTE CULTURE */}
      <Section id="remote-culture" backgroundGlow="teal">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 text-left flex flex-col items-start gap-6">
            <Badge>100% Remote & Asynchronous</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight font-sans">
              Designed Globally, Synchronized Perfectly
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Nexfuza has no physical office. By embracing a fully remote work culture, we are not restricted to local hiring pools. We handpick elite software developers, database architects, and security analysts from all across the globe.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
              We coordinate seamlessly via highly optimized asynchronous workflows, structured Slack pipelines, secure GitLab repositories, and structured weekly sprints. This keeps overhead down and developer focus high, translating to faster releases and better code quality for our clients.
            </p>
          </div>

          <div className="lg:col-span-5 h-[320px] relative rounded-2xl border border-slate-900 bg-slate-900/10 overflow-hidden flex items-center justify-center">
            <ThreeCanvas mode="cloud" speed={1.0} />
            <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/5 to-purple-600/5 pointer-events-none" />
          </div>
        </div>
      </Section>

      {/* 4. VALUES SECTION */}
      <Section id="company-values" backgroundGlow="purple">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 gap-4">
          <Badge>Our Values</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight font-sans">
            The Principles That Drive Our Code
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((val, i) => (
            <Card3D key={i} glowColor="purple" className="text-left flex flex-col gap-5 h-full">
              <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0">
                {val.icon}
              </div>
              <h3 className="text-sm font-semibold text-white tracking-wide">{val.title}</h3>
              <p className="text-xs leading-relaxed text-slate-400">{val.desc}</p>
            </Card3D>
          ))}
        </div>
      </Section>

      {/* 5. FUTURE GOALS */}
      <Section id="future-goals" backgroundGlow="both">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 h-[320px] relative rounded-2xl border border-slate-900 bg-slate-900/10 overflow-hidden flex items-center justify-center order-last lg:order-first">
            <ThreeCanvas mode="server" speed={0.9} />
            <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/5 to-purple-600/5 pointer-events-none" />
          </div>

          <div className="lg:col-span-7 text-left flex flex-col items-start gap-6">
            <Badge>Looking Ahead</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight font-sans">
              Our Vision for the Next Decade
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              As Artificial Intelligence and Cloud computing advance, Nexfuza continues to lead by deploying predictive models and low-latency databases.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
              We are investing heavily in automated software diagnostic suites, specialized agentic frameworks, and sub-second scaling server nodes. Our future is defined by building self-healing databases, highly autonomous client ERP networks, and providing unwavering 24/7 technical guardianship for companies globally.
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
