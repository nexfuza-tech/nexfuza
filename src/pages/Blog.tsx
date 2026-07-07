import { Section, Badge, GradientText, Card3D } from "../components/UI";
import { Calendar, User, Clock, ArrowRight } from "lucide-react";

export default function Blog() {
  const posts = [
    {
      title: "Architecting HIPAA-Compliant Voice-AI Scribes in 2026",
      excerpt: "A deep dive into securely proxying microphone audio arrays to Google Gemini Flash API endpoints on Express backends without data slippages.",
      author: "Alex Mercer",
      date: "July 02, 2026",
      read: "8 Min Read",
      tag: "AI Engineering",
    },
    {
      title: "Optimizing PostgreSQL Indices for Multi-Stop Dispatch Systems",
      excerpt: "Learn how we reduced CargoLogix load matching queries from 4.2 seconds to 8 milliseconds using custom relational spatial indexes.",
      author: "Alexander Vane",
      date: "June 28, 2026",
      read: "11 Min Read",
      tag: "Databases",
    },
    {
      title: "Dockerizing React SPAs for Containerized Ingress on GCP Run",
      excerpt: "Why we abandoned rigid virtual machines and migrated our entire client dashboard setups to serverless containerized scaling nodes.",
      author: "Siddharth Nair",
      date: "May 14, 2026",
      read: "6 Min Read",
      tag: "Cloud DevOps",
    },
  ];

  return (
    <div className="relative pt-16">
      {/* 1. HERO TITLE */}
      <section className="relative py-20 bg-slate-950 overflow-hidden text-center border-b border-slate-900">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-teal-500/5 blur-[100px] pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center gap-5">
          <Badge>Nexfuza Tech Log</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight font-sans">
            The Intelligence <br />
            <GradientText from="from-teal-400" via="via-purple-400" to="to-indigo-400">
              Briefing Blog
            </GradientText>
          </h1>
          <p className="text-slate-400 text-sm max-w-xl leading-relaxed">
            Read engineering retrospectives, technical blueprint analyses, database optimizations, and strategic AI design guidelines written directly by our senior developers.
          </p>
        </div>
      </section>

      {/* 2. POSTS LIST */}
      <Section id="blog-catalog" backgroundGlow="both">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {posts.map((post, i) => (
            <Card3D
              key={i}
              glowColor={i % 2 === 0 ? "teal" : "purple"}
              className="flex flex-col gap-6 text-left h-full justify-between p-7"
            >
              <div className="flex flex-col gap-4">
                {/* Meta Row */}
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                  <span className="text-teal-400 font-bold uppercase tracking-wider bg-teal-400/5 border border-teal-400/10 px-2 py-0.5 rounded">
                    {post.tag}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{post.read}</span>
                  </div>
                </div>

                {/* Title & Excerpt */}
                <div className="flex flex-col gap-2">
                  <h3 className="text-sm md:text-base font-bold text-white hover:text-teal-400 transition-colors leading-snug cursor-pointer">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{post.excerpt}</p>
                </div>
              </div>

              {/* Author Footer */}
              <div className="border-t border-slate-900 pt-5 mt-2 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-[10px] font-mono text-slate-500">
                  <User className="w-3.5 h-3.5" />
                  <span>By {post.author}</span>
                  <span>•</span>
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{post.date}</span>
                </div>

                <span className="inline-flex items-center gap-1 text-xs text-teal-400 hover:text-teal-300 font-medium cursor-pointer font-sans mt-1">
                  Read Technical Breakdown <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Card3D>
          ))}
        </div>
      </Section>
    </div>
  );
}
