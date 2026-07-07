import { Section, Badge, Card3D } from "../components/UI";

export default function Privacy() {
  return (
    <div className="relative pt-16">
      <section className="relative py-16 bg-slate-950 overflow-hidden text-center border-b border-slate-900">
        <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center gap-4">
          <Badge>Legal Compliance</Badge>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight font-sans">
            Privacy Policy
          </h1>
          <p className="text-slate-500 text-xs font-mono">
            Last Updated: July 07, 2026 | Nexfuza Security SOW
          </p>
        </div>
      </section>

      <Section id="privacy-terms-details" backgroundGlow="both" className="!py-16">
        <Card3D glowColor="teal" className="max-w-4xl mx-auto p-8 md:p-12 text-left flex flex-col gap-8 text-xs md:text-sm text-slate-400 leading-relaxed">
          <div className="flex flex-col gap-2">
            <h2 className="text-base font-bold text-white tracking-wide">1. Data Storage & System Security</h2>
            <p>
              Nexfuza designs fully custom, serverless architectures where code integrity is absolute. Any personal information, emails, or operational wireframe specifications submitted through our proposal form are stored in secure cloud systems behind encrypted JWT protocols.
            </p>
          </div>

          <div className="flex flex-col gap-2 border-t border-slate-900 pt-6">
            <h2 className="text-base font-bold text-white tracking-wide">2. HIPAA & GDPR Compliance Safeguards</h2>
            <p>
              For clients in healthcare, diagnostic, and logistics industries, Nexfuza enforces strict data segregation. Custom EHR tables utilize PostgreSQL database encryption, secure sockets, and proxy model pathways to ensure compliance with HIPAA regulations and GDPR boundaries.
            </p>
          </div>

          <div className="flex flex-col gap-2 border-t border-slate-900 pt-6">
            <h2 className="text-base font-bold text-white tracking-wide">3. Third-Party API Proxies</h2>
            <p>
              When we integrate artificial intelligence features (e.g. Google's Gemini models or OpenAI's GPT engines), credentials are held exclusively on our Express server gateways. Customer data is masked for PII (personally identifiable info) before passing through server proxies.
            </p>
          </div>

          <div className="flex flex-col gap-2 border-t border-slate-900 pt-6">
            <h2 className="text-base font-bold text-white tracking-wide">4. Contact & Inquiries</h2>
            <p>
              If you have any questions regarding how we secure your custom database instances, Git repositories, or API integrations, contact our technical safety division at <a href="mailto:nexfuza@gmail.com" className="text-teal-400 font-bold hover:underline">nexfuza@gmail.com</a>.
            </p>
          </div>
        </Card3D>
      </Section>
    </div>
  );
}
