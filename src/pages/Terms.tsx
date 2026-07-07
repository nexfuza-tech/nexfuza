import { Section, Badge, Card3D } from "../components/UI";

export default function Terms() {
  return (
    <div className="relative pt-16">
      <section className="relative py-16 bg-slate-950 overflow-hidden text-center border-b border-slate-900">
        <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center gap-4">
          <Badge>Legal Compliance</Badge>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight font-sans">
            Terms & Conditions
          </h1>
          <p className="text-slate-500 text-xs font-mono">
            Last Updated: July 07, 2026 | Nexfuza Operations Agreement
          </p>
        </div>
      </section>

      <Section id="terms-details-section" backgroundGlow="both" className="!py-16">
        <Card3D glowColor="purple" className="max-w-4xl mx-auto p-8 md:p-12 text-left flex flex-col gap-8 text-xs md:text-sm text-slate-400 leading-relaxed">
          <div className="flex flex-col gap-2">
            <h2 className="text-base font-bold text-white tracking-wide">1. Bespoke Code & Milestone Sign-offs</h2>
            <p>
              Nexfuza develops bespoke custom software according to detailed client requirements. Work is executed in structured sprints based on our 14-step timeline. Payments are coupled directly to specific milestone deliverables (e.g. wireframes design, backend schema sign-offs, staging tests).
            </p>
          </div>

          <div className="flex flex-col gap-2 border-t border-slate-900 pt-6">
            <h2 className="text-base font-bold text-white tracking-wide">2. 100% Intellectual Property Transfer</h2>
            <p>
              Upon final milestone clearance, Nexfuza transfers 100% of the copyright, custom code, database structures, and server deployment container paths to the client. No licensing fees or hidden royalties are retained.
            </p>
          </div>

          <div className="flex flex-col gap-2 border-t border-slate-900 pt-6">
            <h2 className="text-base font-bold text-white tracking-wide">3. Remote Work & Asynchronous Support</h2>
            <p>
              Nexfuza coordinates projects remotely using highly structured asynchronous slack logs and clickable weekly demo compilations. While we do not operate a physical headquarters office, support is maintained globally.
            </p>
          </div>

          <div className="flex flex-col gap-2 border-t border-slate-900 pt-6">
            <h2 className="text-base font-bold text-white tracking-wide">4. Limitation of Server Liability</h2>
            <p>
              Because clients hold full hosting consoles on Google Cloud Run or AWS, Nexfuza is not liable for runtime server outages, scaling fee spikes, or database breaches caused by external credentials misplacement or unpatched customer dependencies.
            </p>
          </div>
        </Card3D>
      </Section>
    </div>
  );
}
