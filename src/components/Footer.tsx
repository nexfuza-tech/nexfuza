import { useState, FormEvent } from "react";
import { Link } from "react-router-dom";
import { Cpu, Send, Mail, Phone, MapPin, Sparkles, Check, Database } from "lucide-react";
import { GradientText } from "./UI";
import nexfuzaLogo from "../assets/images/nexfuzaimg.jpeg";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="app-footer"
      className="relative bg-slate-950 border-t border-slate-900 overflow-hidden text-slate-400 font-sans z-10"
    >
      {/* Visual Accent Lines */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-teal-500/20 to-transparent" />
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] rounded-full bg-purple-600/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Company Intro column */}
          <div className="flex flex-col gap-5">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8.5 h-8.5 rounded-xl overflow-hidden flex items-center justify-center border border-slate-800">
                <img 
                  src={nexfuzaLogo} 
                  alt="Nexfuza Logo" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Nex<span className="text-teal-400">fuza</span>
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-slate-400">
              "We Build Intelligent Software That Grows Your Business." Complete end-to-end custom development services fueled by modern technology and artificial intelligence.
            </p>
            <div className="flex flex-col gap-2.5 text-xs font-mono mt-2">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-teal-400" />
                <a href="mailto:nexfuza@gmail.com" className="hover:text-white transition-colors">
                  nexfuza@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-teal-400" />
                <a href="tel:+919518973092" className="hover:text-white transition-colors">
                  +91 9518973092
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-teal-400" />
                <span>Remote Company (Worldwide Support)</span>
              </div>
            </div>
          </div>

          {/* Core Services column */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-mono tracking-widest text-slate-200 uppercase flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-teal-400" />
              Services
            </h4>
            <div className="grid grid-cols-1 gap-2.5 text-xs">
              <Link to="/services" className="hover:text-white transition-colors">Custom Software Development</Link>
              <Link to="/services" className="hover:text-white transition-colors">Web Application Suites</Link>
              <Link to="/services" className="hover:text-white transition-colors">Mobile App Engineering (iOS/Android)</Link>
              <Link to="/services" className="hover:text-white transition-colors">AI Scribing & Chatbots</Link>
              <Link to="/services" className="hover:text-white transition-colors">Custom ERP & CRM Automation</Link>
              <Link to="/services" className="hover:text-white transition-colors">Performance Tuning & Security</Link>
            </div>
          </div>

          {/* Tech Stack column */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-mono tracking-widest text-slate-200 uppercase flex items-center gap-2">
              <Database className="w-3.5 h-3.5 text-purple-400" />
              Technologies
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
              <Link to="/technologies" className="hover:text-white transition-colors">React.js</Link>
              <Link to="/technologies" className="hover:text-white transition-colors">Node.js</Link>
              <Link to="/technologies" className="hover:text-white transition-colors">Express</Link>
              <Link to="/technologies" className="hover:text-white transition-colors">PostgreSQL</Link>
              <Link to="/technologies" className="hover:text-white transition-colors">MERN Stack</Link>
              <Link to="/technologies" className="hover:text-white transition-colors">Tailwind CSS</Link>
              <Link to="/technologies" className="hover:text-white transition-colors">Gemini AI</Link>
              <Link to="/technologies" className="hover:text-white transition-colors">Cloud Run</Link>
            </div>
          </div>
        </div>

        {/* Separator */}
        <div className="w-full h-[1px] bg-slate-900 mb-8" />

        {/* Subfooter details */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] font-mono tracking-wide text-slate-500">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <span>&copy; {currentYear} Nexfuza. All Rights Reserved.</span>
            <span className="text-slate-700">|</span>
            <Link to="/privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <span className="text-slate-700">|</span>
            <Link to="/terms" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
            <span className="text-slate-700">|</span>
            <Link to="/career" className="hover:text-slate-300 transition-colors">Careers</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
