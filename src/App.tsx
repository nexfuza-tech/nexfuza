import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import nexfuzaLogo from "./assets/images/nexfuzaimg.jpeg";

// Static imports for absolute lightning-fast loading and instant route changes
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import AISolutions from "./pages/AISolutions";
import Process from "./pages/Process";
import Technologies from "./pages/Technologies";
import Industries from "./pages/Industries";
import Portfolio from "./pages/Portfolio";
import CaseStudies from "./pages/CaseStudies";
import Pricing from "./pages/Pricing";
import Testimonials from "./pages/Testimonials";
import FAQPage from "./pages/FAQPage";
import Blog from "./pages/Blog";
import Career from "./pages/Career";
import Contact from "./pages/Contact";
import ThankYou from "./pages/ThankYou";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";

// Scroll Restoration SPA helper
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

// Ultra-lightweight custom neon loading fallback to prevent layout shifts and keep speeds lightning-fast
function PageLoader() {
  return (
    <div className="w-full min-h-[60vh] flex flex-col items-center justify-center gap-6 bg-slate-950">
      <div className="relative w-16 h-16 flex items-center justify-center">
        {/* Outer neon spinning ring */}
        <div className="absolute inset-0 rounded-xl border border-slate-900" />
        <div className="absolute -inset-1 rounded-xl border border-t-teal-400 border-r-purple-500 border-b-transparent border-l-transparent animate-spin duration-1000" />
        
        {/* Glowing backdrop pulse */}
        <div className="absolute -inset-2 bg-teal-500/10 rounded-xl blur-md animate-pulse pointer-events-none" />

        {/* Center Logo itself with a subtle scale breathing/pulse */}
        <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-slate-800 animate-pulse">
          <img 
            src={nexfuzaLogo} 
            alt="Nexfuza Loader Logo" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
      <div className="flex flex-col items-center gap-1.5">
        <p className="text-[10px] font-mono tracking-widest text-teal-400 uppercase">
          Synthesizing Engine...
        </p>
        <span className="text-[8px] font-mono text-slate-600 uppercase tracking-wider">
          Nexfuza Core v2.4
        </span>
      </div>
    </div>
  );
}

// Layout Wrapper to structure Navbar & Footer
function AppLayout() {
  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen selection:bg-teal-400/20 selection:text-teal-400 font-sans antialiased overflow-x-hidden flex flex-col justify-between">
      <Navbar />

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/ai-solutions" element={<AISolutions />} />
          <Route path="/process" element={<Process />} />
          <Route path="/technologies" element={<Technologies />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/career" element={<Career />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppLayout />
    </BrowserRouter>
  );
}
