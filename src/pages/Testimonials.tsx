import { Section, Badge, GradientText, Card3D } from "../components/UI";
import { Quote, Sparkles, User, ShieldCheck } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      quote: "We were looking for an agency that could handle HIPAA security parameters while integrating audio tools. Nexfuza designed and launched our clinic voice scribe within 8 weeks. Unbelievable speed.",
      name: "Dr. Ananya Rao",
      role: "Chief Medical Officer",
      company: "NexaCare Clinics",
      verified: true,
    },
    {
      quote: "The dynamic freight dispatcher dashboard Nexfuza built is clean and performs at sub-second speeds. We migrated completely away from spreadsheets and reduced vehicle empty miles by 22%. Outstanding work.",
      name: "Marcus Vance",
      role: "VP of Operations",
      company: "CargoLogix USA",
      verified: true,
    },
    {
      quote: "No bloated code or boilerplate themes. Nexfuza built our full-stack administrative platform from scratch. Their async remote culture is highly structured and their code is pristine.",
      name: "Jean-Louis Dupont",
      role: "Founder & CTO",
      company: "Kinetix Analytics France",
      verified: true,
    },
    {
      quote: "Most software development agencies drag out timelines and over-promise. Nexfuza was honest, direct, and delivered our POS automated checkout framework two weeks ahead of schedule.",
      name: "Siddharth Nair",
      role: "Director of Retail Tech",
      company: "NexaCare Clinics India",
      verified: true,
    },
  ];

  return (
    <div className="relative pt-16">
      {/* 1. HERO TITLE */}
      <section className="relative py-20 bg-slate-950 overflow-hidden text-center border-b border-slate-900">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-teal-500/5 blur-[100px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center gap-5">
          <Badge>Verified Engineering Reviews</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight font-sans">
            Client Success <br />
            <GradientText from="from-teal-400" via="via-purple-400" to="to-indigo-400">
              In Their Own Words
            </GradientText>
          </h1>
          <p className="text-slate-400 text-sm max-w-xl leading-relaxed">
            We let our code do the talking. Read reviews from chief operators, medical directors, and tech founders who scaled their processes with Nexfuza's custom software.
          </p>
        </div>
      </section>

      {/* 2. FEEDBACK GRID */}
      <Section id="reviews-ledger" backgroundGlow="both">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {reviews.map((rev, i) => (
            <Card3D
              key={i}
              glowColor={i % 2 === 0 ? "teal" : "purple"}
              className="flex flex-col gap-6 text-left h-full justify-between p-8"
            >
              <div className="flex flex-col gap-4">
                {/* Quote Icon */}
                <Quote className="w-8 h-8 text-teal-400/20 shrink-0" />
                <p className="text-xs md:text-sm italic text-slate-300 leading-relaxed">
                  "{rev.quote}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="border-t border-slate-900/80 pt-5 mt-2 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-400 shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white leading-tight">{rev.name}</span>
                    <span className="text-[10px] font-mono text-slate-500 mt-0.5">
                      {rev.role}, {rev.company}
                    </span>
                  </div>
                </div>

                {rev.verified && (
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-teal-400/5 border border-teal-400/10 text-[9px] font-mono text-teal-400 font-bold uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verified</span>
                  </div>
                )}
              </div>
            </Card3D>
          ))}
        </div>
      </Section>
    </div>
  );
}
