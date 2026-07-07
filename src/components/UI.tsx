import { ReactNode, useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";

// 1. Section Wrapper
interface SectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
  containerSize?: "sm" | "md" | "lg" | "xl" | "full";
  backgroundGlow?: "teal" | "purple" | "both" | "none";
}

export function Section({
  id,
  className = "",
  children,
  containerSize = "lg",
  backgroundGlow = "both",
}: SectionProps) {
  const sizeClasses = {
    sm: "max-w-3xl",
    md: "max-w-5xl",
    lg: "max-w-7xl",
    xl: "max-w-8xl",
    full: "max-w-full",
  };

  return (
    <section
      id={id}
      className={`relative py-20 md:py-28 overflow-hidden bg-slate-950 text-slate-100 ${className}`}
    >
      {/* Dynamic Background Glow Vectors */}
      {backgroundGlow !== "none" && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          {(backgroundGlow === "teal" || backgroundGlow === "both") && (
            <div className="absolute top-1/4 -left-1/4 w-96 h-96 rounded-full bg-teal-500/10 blur-[120px] mix-blend-screen animate-pulse duration-[8000ms]" />
          )}
          {(backgroundGlow === "purple" || backgroundGlow === "both") && (
            <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 rounded-full bg-purple-600/10 blur-[120px] mix-blend-screen animate-pulse duration-[10000ms]" />
          )}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
        </div>
      )}

      <div className={`relative z-10 mx-auto px-6 ${sizeClasses[containerSize]}`}>
        {children}
      </div>
    </section>
  );
}

// 2. Glow Button (Magnetic/Accent)
interface ButtonProps {
  id?: string;
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "cyan";
  type?: "button" | "submit" | "reset";
  className?: string;
  disabled?: boolean;
  withArrow?: boolean;
}

export function Button({
  id,
  children,
  onClick,
  variant = "primary",
  type = "button",
  className = "",
  disabled = false,
  withArrow = false,
}: ButtonProps) {
  const baseStyle =
    "relative inline-flex items-center justify-center font-sans font-medium text-sm tracking-wide rounded-full px-7 py-3.5 overflow-hidden transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-500/50 disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

  const variants = {
    primary:
      "bg-gradient-to-r from-teal-500 to-purple-600 text-white shadow-lg shadow-teal-500/15 hover:shadow-purple-600/25 border border-teal-400/20 hover:scale-[1.02] active:scale-95",
    secondary:
      "bg-slate-900/80 backdrop-blur-md text-teal-400 border border-slate-800 hover:border-teal-500/40 hover:text-white hover:bg-slate-800/90 active:scale-95",
    ghost:
      "bg-transparent text-slate-300 hover:text-white hover:bg-white/5 active:scale-95",
    cyan:
      "bg-teal-400 text-slate-950 hover:bg-teal-300 shadow-md hover:shadow-teal-400/20 hover:scale-[1.02] active:scale-95",
  };

  return (
    <button
      id={id}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      <span className="relative z-10 flex items-center gap-1.5">
        {children}
        {withArrow && <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
      </span>
      {variant === "primary" && (
        <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-teal-500 opacity-0 hover:opacity-100 transition-opacity duration-500 ease-out" />
      )}
    </button>
  );
}

// 3. Technical Hologram Badge
export function Badge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center px-3.5 py-1 rounded-full text-xs font-mono tracking-widest uppercase text-teal-400 bg-teal-400/5 border border-teal-500/20 backdrop-blur-md ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-teal-400 mr-2 animate-pulse" />
      {children}
    </span>
  );
}

// 4. Gradient Text wrapper
export function GradientText({
  children,
  className = "",
  direction = "to-r",
  from = "from-teal-400",
  via = "via-purple-400",
  to = "to-indigo-400",
}: {
  children: ReactNode;
  className?: string;
  direction?: string;
  from?: string;
  via?: string;
  to?: string;
}) {
  return (
    <span
      className={`bg-clip-text text-transparent bg-gradient-${direction} ${from} ${via} ${to} ${className}`}
    >
      {children}
    </span>
  );
}

// 5. 3D Hover/Floating Glass Card
interface Card3DProps {
  key?: any;
  id?: string;
  children: ReactNode;
  className?: string;
  glowColor?: "teal" | "purple" | "blue" | "none";
  onClick?: () => void;
}

export function Card3D({
  id,
  children,
  className = "",
  glowColor = "teal",
  onClick,
}: Card3DProps) {
  const glows = {
    teal: "hover:shadow-teal-500/5 hover:border-teal-500/20",
    purple: "hover:shadow-purple-500/5 hover:border-purple-500/20",
    blue: "hover:shadow-blue-500/5 hover:border-blue-500/20",
    none: "hover:border-slate-700",
  };

  return (
    <motion.div
      id={id}
      whileHover={{ y: -6, transition: { duration: 0.2, ease: "easeOut" } }}
      onClick={onClick}
      className={`relative rounded-2xl bg-slate-900/50 border border-slate-800/80 p-8 backdrop-blur-xl transition-all duration-300 ${onClick ? "cursor-pointer" : ""} ${glows[glowColor]} ${className}`}
    >
      {/* Micro Glow dot on top corner */}
      {glowColor !== "none" && (
        <div
          className={`absolute top-0 right-0 w-16 h-16 rounded-full blur-2xl opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none ${
            glowColor === "teal"
              ? "bg-teal-500/10"
              : glowColor === "purple"
              ? "bg-purple-500/10"
              : "bg-blue-500/10"
          }`}
        />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

// 6. Typing Animation Effect for Hero Page Headings
export function TypingEffect({
  words,
  className = "",
  interval = 3500,
}: {
  words: string[];
  className?: string;
  interval?: number;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, interval);
    return () => clearInterval(timer);
  }, [words, interval]);

  return (
    <span className={`inline-block ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -15, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="inline-block"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
