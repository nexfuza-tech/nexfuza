import { useState, FormEvent, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Section, Badge, Button, GradientText } from "../components/UI";
import { Send, Sparkles, Check, Upload, AlertCircle } from "lucide-react";

export default function Contact() {
  const navigate = useNavigate();
  const location = useLocation();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form Fields State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [country, setCountry] = useState("");
  const [projectType, setProjectType] = useState("Enterprise ERP / CRM");
  const [budget, setBudget] = useState("$25,000 - $50,000");
  const [timeline, setTimeline] = useState("2 - 3 Months");
  const [projectDescription, setProjectDescription] = useState("");
  const [aiRequirements, setAiRequirements] = useState("");
  const [preferredContact, setPreferredContact] = useState("Email");

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const queryType = params.get("type");
    if (queryType) {
      setProjectType("Custom Business Automation");
      setProjectDescription(
        `We are looking to design and develop a custom, modern, high-performance website / web platform for our ${queryType} business. We need professional features tailored for operations both in India and globally, including fast loading speeds, seamless client interaction, and an elegant visual design.`
      );
    }
  }, [location.search]);

  // Multi-select features
  const [featuresList, setFeaturesList] = useState<string[]>([]);
  const toggleFeature = (feat: string) => {
    if (featuresList.includes(feat)) {
      setFeaturesList(featuresList.filter((f) => f !== feat));
    } else {
      setFeaturesList([...featuresList, feat]);
    }
  };

  const coreFeatures = [
    "Interactive Dashboards",
    "Dynamic Billing / Stripe",
    "Customer Portals",
    "Inventory tracking",
    "Real-time Websockets",
    "Native App Store builds",
    "Advanced CRM",
    "Dynamic Map Overlays",
  ];

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !projectDescription) {
      setError("Please fill in all mandatory fields (*)");
      return;
    }

    setSubmitting(true);
    setError(null);

    const payload = {
      fullName,
      email,
      phone,
      companyName,
      country,
      projectType,
      budget,
      timeline,
      projectDescription,
      requiredFeatures: featuresList,
      aiRequirements,
      preferredContact,
    };

    try {
      console.log("Submitting custom software inquiry to /api/contact...", payload);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit inquiry.");
      }

      console.log("Inquiry submitted successfully! Returned SOW Blueprint:", data.inquiry);

      // Save inquiry in local storage for ThankYou page retrieval
      localStorage.setItem("last_inquiry", JSON.stringify(data.inquiry));

      const inq = data.inquiry;
      const featuresStr = inq.requiredFeatures?.length > 0 
        ? inq.requiredFeatures.join(", ") 
        : "Core dashboard development";

      // Build structured contact messages
      if (preferredContact === "WhatsApp") {
        const waText = `*NEXFUZA PROJECT PROPOSAL*%0A` +
          `----------------------------------%0A` +
          `*Client:* ${encodeURIComponent(inq.fullName)}%0A` +
          `*Email:* ${encodeURIComponent(inq.email)}%0A` +
          `*Phone:* ${encodeURIComponent(inq.phone)}%0A` +
          `*Company:* ${encodeURIComponent(inq.companyName || "N/A")}%0A` +
          `*Country:* ${encodeURIComponent(inq.country)}%0A` +
          `*Project:* ${encodeURIComponent(inq.projectType)}%0A` +
          `*Budget:* ${encodeURIComponent(inq.budget)}%0A` +
          `*Timeline:* ${encodeURIComponent(inq.timeline)}%0A` +
          `*Features:* ${encodeURIComponent(featuresStr)}%0A%0A` +
          `*Project Description:*%0A${encodeURIComponent(inq.projectDescription)}%0A%0A` +
          `*AI Estimated Scope:*%0A` +
          `- Complexity: ${encodeURIComponent(inq.aiAnalysis?.complexityRating || "Medium")}%0A` +
          `- Effort: ${encodeURIComponent(inq.aiAnalysis?.estimatedHours || "320")} Hours%0A` +
          `- Architecture: ${encodeURIComponent(inq.aiAnalysis?.architecturalBlueprint || "")}`;
        
        window.open(`https://wa.me/919518973092?text=${waText}`, "_blank");
      } else {
        // Preferred contact is Email
        const mailSubject = `New Nexfuza Project Spec: ${inq.fullName} - ${inq.projectType}`;
        const mailBody = `Dear Nexfuza Team,

I have submitted my project specifications and would like to initiate development.

CLIENT DOSSIER:
- Name: ${inq.fullName}
- Email: ${inq.email}
- Phone: ${inq.phone}
- Company: ${inq.companyName || "N/A"}
- Country: ${inq.country}

PROJECT PARAMETERS:
- Project Type: ${inq.projectType}
- Budget: ${inq.budget}
- Timeline: ${inq.timeline}
- Target Features: ${featuresStr}

PROJECT DESCRIPTION:
${inq.projectDescription}

AI ARCHITECTURE SOW OUTLINE:
- Complexity Rating: ${inq.aiAnalysis?.complexityRating || "Medium"}
- Estimated Duration: ${inq.aiAnalysis?.estimatedHours || "320"} Hours
- Architecture: ${inq.aiAnalysis?.architecturalBlueprint || ""}

Please contact me back via my preferred contact channel.`;

        window.location.href = `mailto:nexfuza@gmail.com?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
      }

      // Navigate to separate /thank-you page
      navigate("/thank-you");
    } catch (err: any) {
      console.error("Submission failed:", err);
      setError(err.message || "Something went wrong. Please check your network and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative pt-16">
      {/* 1. HERO TITLE */}
      <section className="relative py-16 bg-slate-950 overflow-hidden text-center border-b border-slate-900">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-teal-500/5 blur-[100px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center gap-4">
          <Badge>AI-Backed Project Discovery</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight font-sans">
            Start Your Custom <br />
            <GradientText from="from-teal-400" via="via-purple-400" to="to-indigo-400">
              Nexfuza Software Build
            </GradientText>
          </h1>
          <p className="text-slate-400 text-sm max-w-xl leading-relaxed">
            Fill out your software parameter specifications below. Our Express server will feed your requirements to Gemini AI to generate an instant technical blueprint and development roadmap on submission!
          </p>
        </div>
      </section>

      {/* 2. INQUIRY FORM PANEL */}
      <Section id="inquiry-form-section" backgroundGlow="both">
        <div className="max-w-3xl mx-auto p-8 md:p-12 rounded-3xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-md text-left">
          <div className="flex flex-col gap-2 mb-8 border-b border-slate-900 pb-6">
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-teal-400" />
              Project Blueprint Spec Form
            </h2>
            <p className="text-xs text-slate-400">
              Submit your detailed requirements to generate a professional scope-of-work estimate.
            </p>
          </div>

          <form onSubmit={handleFormSubmit} className="flex flex-col gap-6">
            {error && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-xs text-red-400">
                <AlertCircle className="w-4.5 h-4.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Client Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  Full Name <span className="text-teal-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Alexander Mercer"
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:border-teal-500/50"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  Email Address <span className="text-teal-400">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alexander@vane-technologies.io"
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:border-teal-500/50"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 982-1130"
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:border-teal-500/50"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  Company Name
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Vane Logistics Inc."
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:border-teal-500/50"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  Country of Residence
                </label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="United States"
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:border-teal-500/50"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  Preferred Contact Method
                </label>
                <select
                  value={preferredContact}
                  onChange={(e) => setPreferredContact(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-3.5 text-xs text-slate-300 focus:outline-none focus:border-teal-500/50"
                >
                  <option value="Email">Email Communication</option>
                  <option value="WhatsApp">WhatsApp Message</option>
                </select>
              </div>
            </div>

            {/* Scope selectors */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 border-t border-slate-900/60 pt-5 mt-2">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  Project Type
                </label>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-3.5 text-xs text-slate-300 focus:outline-none focus:border-teal-500/50"
                >
                  <option value="Enterprise ERP / CRM">Enterprise ERP / CRM</option>
                  <option value="Custom Web App / Portal">Custom Web App / Portal</option>
                  <option value="iOS & Android Mobile App">iOS & Android Mobile App</option>
                  <option value="AI Chatbot & Scribe">AI Chatbot & Scribe</option>
                  <option value="Hospital Management Suite">Hospital Management Suite</option>
                  <option value="Custom Business Automation">Custom Business Automation</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  Budget Ceiling
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-3.5 text-xs text-slate-300 focus:outline-none focus:border-teal-500/50"
                >
                  <option value="$5,000 - $15,000">$5,000 - $15,000</option>
                  <option value="$25,000 - $50,000">$25,000 - $50,000</option>
                  <option value="$75,000 - $100,000">$75,000 - $100,000</option>
                  <option value="$120,000+">$120,000+</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  Preferred Timeline
                </label>
                <select
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-3.5 text-xs text-slate-300 focus:outline-none focus:border-teal-500/50"
                >
                  <option value="1 - 2 Months">1 - 2 Months (Fast MVP)</option>
                  <option value="2 - 3 Months">2 - 3 Months (Standard)</option>
                  <option value="4 - 6 Months">4 - 6 Months (Enterprise)</option>
                  <option value="Continuous SLA">Continuous SLA support</option>
                </select>
              </div>
            </div>

            {/* Description fields */}
            <div className="flex flex-col gap-1.5 border-t border-slate-900/60 pt-5">
              <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                Project Operational Description <span className="text-teal-400">*</span>
              </label>
              <textarea
                required
                rows={5}
                value={projectDescription}
                onChange={(e) => setProjectDescription(e.target.value)}
                placeholder="Describe your operational bottleneck, user roles, and business goals..."
                className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:border-teal-500/50 resize-none leading-relaxed"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                Cognitive AI Requirements (Optional)
              </label>
              <input
                type="text"
                value={aiRequirements}
                onChange={(e) => setAiRequirements(e.target.value)}
                placeholder="e.g. voice medical transcription scribe or dynamic carrier prediction matching"
                className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:border-teal-500/50"
              />
            </div>

            {/* Core Features selector */}
            <div className="flex flex-col gap-2.5 border-t border-slate-900/60 pt-5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                Select Core Required Features
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {coreFeatures.map((feat) => {
                  const isChecked = featuresList.includes(feat);
                  return (
                    <button
                      key={feat}
                      type="button"
                      onClick={() => toggleFeature(feat)}
                      className={`px-3 py-2.5 rounded-xl border text-[10px] font-sans font-medium text-center transition-all cursor-pointer ${
                        isChecked
                          ? "bg-teal-400 border-teal-400 text-slate-950 font-bold"
                          : "bg-slate-950 border-slate-900 text-slate-400 hover:text-white"
                      }`}
                    >
                      {feat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* File upload section */}
            <div className="flex flex-col gap-1.5 border-t border-slate-900/60 pt-5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                Attach wireframes or spec docs
              </span>
              <div className="p-6 rounded-2xl border border-dashed border-slate-900 bg-slate-950 flex flex-col items-center justify-center text-center gap-2">
                <Upload className="w-6 h-6 text-slate-500" />
                <span className="text-[10px] font-mono text-slate-400">
                  Drag specifications file here or select path (PDF/DOCX, Max 10MB)
                </span>
                <input
                  type="file"
                  disabled
                  className="hidden"
                  id="spec-upload-file-trigger"
                />
                <button
                  type="button"
                  className="px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-400 hover:text-white mt-1 cursor-pointer"
                >
                  Browse Files
                </button>
              </div>
            </div>

            {/* Submit */}
            <div className="pt-6 border-t border-slate-900 mt-2 flex flex-col gap-4">
              <Button type="submit" variant="primary" disabled={submitting} className="py-4 rounded-xl text-center">
                {submitting ? (
                  <span className="flex items-center gap-2 justify-center">
                    <span className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    Gemini AI is Structuring Your Blueprint...
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5 justify-center">
                    <Send className="w-4 h-4" /> Submit Proposal & Generate AI Blueprint
                  </span>
                )}
              </Button>
            </div>
          </form>
        </div>
      </Section>
    </div>
  );
}
