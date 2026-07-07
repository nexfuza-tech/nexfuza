import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Cpu, ChevronRight, Activity } from "lucide-react";
import { Button } from "./UI";
import nexfuzaLogo from "../assets/images/nexfuzaimg.jpeg";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Handle transparent to dark-blur scrolling backdrop
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);

  const navLinks = [
    { name: "Services", path: "/services" },
    { name: "AI Solutions", path: "/ai-solutions" },
    { name: "Our Process", path: "/process" },
    { name: "Tech Stack", path: "/technologies" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Pricing", path: "/pricing" },
    { name: "About Us", path: "/about" },
    { name: "FAQ", path: "/faq" },
  ];

  return (
    <>
      <header
        id="app-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          scrolled
            ? "bg-slate-950/80 backdrop-blur-md border-slate-900 py-3.5"
            : "bg-transparent border-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo Brand */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group focus:outline-none"
            id="brand-logo-link"
          >
            <div className="relative w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center shadow-lg shadow-teal-500/10 group-hover:scale-105 transition-transform duration-300 border border-slate-800">
              <img 
                src={nexfuzaLogo} 
                alt="Nexfuza Logo" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-tr from-teal-400 to-purple-600 blur-sm opacity-20 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-white group-hover:text-teal-400 transition-colors duration-300 font-sans">
                Nex<span className="text-teal-400">fuza</span>
              </span>
              <span className="text-[9px] font-mono tracking-widest text-slate-400 -mt-1 uppercase">
                Intelligent Dev
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-900/50 border border-slate-800/60 rounded-full px-2 py-1.5 backdrop-blur-md">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  id={`nav-link-${link.name.toLowerCase().replace(" ", "-")}`}
                  className={`relative px-4 py-2 rounded-full text-xs font-medium font-sans tracking-wide transition-all duration-300 ${
                    isActive
                      ? "text-teal-400 font-semibold"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  <span className="relative z-10">{link.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavBackground"
                      className="absolute inset-0 bg-slate-800 rounded-full z-0 border border-slate-700/50"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Call to Action Button (Desktop) */}
          <div className="hidden lg:flex items-center gap-4">
            <Link to="/contact" id="nav-cta-contact">
              <Button variant="primary" className="px-5 py-2.5 text-xs" withArrow>
                Start Project
              </Button>
            </Link>
          </div>

          {/* Mobile Hamburguer Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex lg:hidden items-center justify-center w-10 h-10 rounded-full bg-slate-900 border border-slate-800 hover:border-teal-400/40 text-slate-200 hover:text-white transition-all duration-300 focus:outline-none cursor-pointer"
            id="mobile-nav-toggle"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 top-[72px] z-40 lg:hidden bg-slate-950/95 backdrop-blur-lg border-b border-slate-900 flex flex-col justify-between p-6 overflow-y-auto"
            id="mobile-menu-drawer"
          >
            <div className="flex flex-col gap-5 pt-4">
              <div className="text-[10px] font-mono tracking-widest text-slate-400 uppercase border-b border-slate-900 pb-2 mb-2 flex items-center justify-between">
                <span>Navigation Menu</span>
                <Activity className="w-3.5 h-3.5 text-teal-400" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`flex items-center justify-between p-3.5 rounded-xl border transition-all duration-300 ${
                        isActive
                          ? "bg-slate-900 border-teal-500/20 text-teal-400"
                          : "bg-slate-900/40 border-slate-800/60 text-slate-300 hover:text-white hover:border-slate-800"
                      }`}
                    >
                      <span className="text-xs font-medium font-sans">{link.name}</span>
                      <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isActive ? "text-teal-400" : "text-slate-500"}`} />
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-4 pt-10 border-t border-slate-900/80 mt-10">
              <div className="flex items-center justify-between text-xs text-slate-400 font-sans">
                <span>Email: nexfuza@gmail.com</span>
                <span>Support: Active</span>
              </div>
              <Link to="/contact" className="w-full">
                <Button variant="primary" className="w-full text-center py-4 rounded-xl">
                  Get a Free Quote & AI SOW
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
