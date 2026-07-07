import { useState, FormEvent } from "react";
import { Section, Badge, GradientText, Card3D, Button } from "../components/UI";
import { MapPin, Briefcase, DollarSign, Sparkles, Send, Check } from "lucide-react";

export default function Career() {
  const [applied, setApplied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", role: "senior-dev", linkedin: "", resumeText: "" });

  const jobs = [
    {
      title: "Senior Full-Stack Engineer (React / Node)",
      dept: "Engineering Team",
      pay: "$90,000 - $120,000 / Year",
      type: "Contract (Remote)",
      desc: "Architect scalable typescript web apps, secure Express backends, and maintain PostgreSQL replicas.",
    },
    {
      title: "AI Integration & LLM Specialist",
      dept: "Cognitive AI Division",
      pay: "$100,000 - $140,000 / Year",
      type: "Contract (Remote)",
      desc: "Implement custom pgvector embeddings pipelines, design secure Gemini proxy servers, and optimize agentic chains.",
    },
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (form.name && form.email) {
      setApplied(true);
      setTimeout(() => {
        setApplied(false);
        setForm({ name: "", email: "", role: "senior-dev", linkedin: "", resumeText: "" });
      }, 5000);
    }
  };

  return (
    <div className="relative pt-16">
      {/* 1. HERO HEADER */}
      <section className="relative py-20 bg-slate-950 overflow-hidden text-center border-b border-slate-900">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-teal-500/5 blur-[100px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center gap-5">
          <Badge>Work From Anywhere</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight font-sans">
            Build bespoke code with <br />
            <GradientText from="from-teal-400" via="via-purple-400" to="to-indigo-400">
              Top Global Engineers
            </GradientText>
          </h1>
          <p className="text-slate-400 text-sm max-w-xl leading-relaxed">
            We are a 100% remote company. We hire elite software minds worldwide and coordinate asynchronously. We value pristine code, clear logic, and operational integrity.
          </p>
        </div>
      </section>

      {/* 2. OPEN ROLES */}
      <Section id="positions-board" backgroundGlow="teal">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 gap-4">
          <Badge>Currently Recruiting</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight font-sans">
            Available Technical Positions
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {jobs.map((job, i) => (
            <Card3D key={i} glowColor="teal" className="flex flex-col gap-5 text-left h-full justify-between">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <h3 className="text-base font-bold text-white leading-tight">{job.title}</h3>
                  <span className="text-[10px] font-mono text-teal-400 uppercase tracking-wider">
                    {job.dept}
                  </span>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">{job.desc}</p>
              </div>

              <div className="border-t border-slate-900 pt-5 mt-2 flex flex-col gap-3">
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-[10px] font-mono text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-teal-400" />
                    <span>100% Remote</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5 text-teal-400" />
                    <span>{job.pay}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-teal-400" />
                    <span>{job.type}</span>
                  </div>
                </div>
              </div>
            </Card3D>
          ))}
        </div>
      </Section>

      {/* 3. APPLICATION PORTAL FORM */}
      <Section id="resume-drop" backgroundGlow="purple">
        <div className="max-w-xl mx-auto p-8 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-md text-left">
          <div className="flex flex-col gap-2 mb-6">
            <Badge>Join our Ranks</Badge>
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
              Submit Your Developer Profile
            </h2>
            <p className="text-xs text-slate-400">
              Not seeing an exact match above but write clean code? Drop your details and our senior architects will reach out.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                Full Name
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Linus Torvalds"
                className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-teal-500/50"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="e.g. linus@kernel.org"
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-teal-500/50"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  Role of Interest
                </label>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-3 text-xs text-slate-300 focus:outline-none focus:border-teal-500/50"
                >
                  <option value="senior-dev">Senior Full-Stack Dev</option>
                  <option value="ai-architect">AI Integration Architect</option>
                  <option value="database-specialist">Database Engineer</option>
                  <option value="other">General Engineering Drop</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                GitHub / LinkedIn Link
              </label>
              <input
                type="url"
                value={form.linkedin}
                onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
                placeholder="e.g. https://github.com/torvalds"
                className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-teal-500/50"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                Short bio & Stack experience
              </label>
              <textarea
                rows={4}
                value={form.resumeText}
                onChange={(e) => setForm({ ...form, resumeText: e.target.value })}
                placeholder="What cool full-stack custom projects have you shipped?"
                className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-teal-500/50 resize-none"
              />
            </div>

            <Button type="submit" variant="primary" className="mt-2 text-center py-3.5">
              {applied ? (
                <span className="flex items-center gap-1.5 justify-center">
                  <Check className="w-4 h-4" /> Application Registered!
                </span>
              ) : (
                <span className="flex items-center gap-1.5 justify-center">
                  <Send className="w-4 h-4" /> Submit Application
                </span>
              )}
            </Button>
          </form>

          {applied && (
            <p className="text-center text-[10px] font-mono text-teal-400 mt-4 animate-pulse">
              ✓ Application submitted successfully. Our team will review your Git profiles within 48 hours.
            </p>
          )}
        </div>
      </Section>
    </div>
  );
}
