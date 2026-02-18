"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { AGENTS } from "@/lib/agents";

const agentIcons: Record<string, React.ReactNode> = {
  analytics: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 21H3V3" /><path d="M18 9l-5 5-3-3-4 4" /></svg>,
  architecture: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></svg>,
  rocket_launch: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" /></svg>,
  html: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>,
  database: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M21 12c0 1.66-4.03 3-9 3s-9-1.34-9-3" /><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" /></svg>,
  bug_report: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="8" y="6" width="8" height="12" rx="4" /><path d="M8 12H3" /><path d="M21 12h-5" /><path d="M12 6V2" /><path d="M7 7L4 4" /><path d="M17 7l3-3" /><path d="M7 17l-3 3" /><path d="M17 17l3 3" /></svg>,
  cloud_sync: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z" /></svg>,
  security: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
};

const agentColors: Record<string, string> = {
  blue: "text-blue-600 bg-blue-50",
  purple: "text-purple-600 bg-purple-50",
  orange: "text-orange-600 bg-orange-50",
  cyan: "text-cyan-600 bg-cyan-50",
  green: "text-green-600 bg-green-50",
  yellow: "text-yellow-600 bg-yellow-50",
  red: "text-red-600 bg-red-50",
  indigo: "text-indigo-600 bg-indigo-50",
};

const hoverGradients: Record<string, string> = {
  blue: "from-blue-500/5",
  purple: "from-purple-500/5",
  orange: "from-orange-500/5",
  cyan: "from-cyan-500/5",
  green: "from-green-500/5",
  yellow: "from-yellow-500/5",
  red: "from-red-500/5",
  indigo: "from-indigo-500/5",
};

export default function WelcomePage() {
  return (
    <main className="bg-white min-h-screen flex flex-col selection:bg-black selection:text-white">
      <Navbar variant="landing" />

      {/* Hero */}
      <section className="relative z-10 w-full max-w-5xl mx-auto px-6 pt-20 pb-12 flex flex-col items-center text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] pointer-events-none z-0"
          style={{ background: "radial-gradient(circle at center, rgba(0, 0, 0, 0.03) 0%, rgba(255, 255, 255, 0) 70%)" }}
        />

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-black leading-[1.1] relative z-10"
        >
          DevForge AI
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.06 }}
          className="text-xl md:text-2xl font-medium text-slate-500 mb-6 max-w-2xl"
        >
          Describe it. We build it.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.12 }}
          className="text-base md:text-lg text-slate-600 max-w-2xl mb-10 leading-relaxed"
        >
          Your personal team of autonomous AI agents. From Business Analysis to DevOps, we handle the code so you can focus on the vision.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.18 }}
        >
          <Link
            href="/platform"
            className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-200 bg-black hover:bg-slate-800 rounded-full focus:outline-none shadow-lg shadow-black/10 hover:shadow-black/20"
          >
            <span>Start New Project</span>
            <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </motion.div>

        {/* Frameworks */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.24 }}
          className="mt-16 flex flex-col items-center gap-4"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">Supported Frameworks</span>
          <div className="flex flex-wrap justify-center gap-3">
            {["MERN Stack", "Kotlin", "React Native", "Python", "Next.js"].map((fw) => (
              <span key={fw} className="px-4 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-medium text-slate-600 hover:border-slate-300 transition-colors">
                {fw}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      {/* AI Team */}
      <section className="w-full max-w-7xl mx-auto px-6 py-12 mb-20">
        <div className="flex items-center justify-between mb-8 px-2">
          <h2 className="text-2xl font-bold text-black">Your AI Team</h2>
          <div className="hidden sm:flex gap-2">
            <div className="h-1 w-1 rounded-full bg-black" />
            <div className="h-1 w-1 rounded-full bg-slate-300" />
            <div className="h-1 w-1 rounded-full bg-slate-300" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {AGENTS.map((agent, i) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut", delay: i * 0.06 }}
              className="group relative p-6 rounded-2xl bg-[#f4f4f5] border border-transparent hover:border-slate-200 transition-all duration-300 flex flex-col gap-3 shadow-none hover:shadow-md hover:bg-white"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${hoverGradients[agent.color]} to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity`} />
              <div className="flex items-center gap-3 z-10">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-sm border border-slate-100 ${agentColors[agent.color]}`}>
                  {agentIcons[agent.icon]}
                </div>
                <h3 className="font-bold text-lg text-black">{agent.title}</h3>
              </div>
              <p className="text-sm text-slate-600 z-10">{agent.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-slate-100 bg-white py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity">
            <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
              <rect width="28" height="28" x="2" y="2" rx="6" stroke="black" strokeWidth="2" />
              <path d="M10 11h4l4 10h-4l-4-10z" fill="black" />
              <path d="M18 11h4l-4 10h-4l4-10z" fill="black" />
            </svg>
            <span className="text-sm font-medium text-slate-800">DevForge AI</span>
          </div>
          <p className="text-xs text-slate-400 font-medium">© 2026 DevForge AI · Powered by Claude AI</p>
          <div className="flex gap-4">
            <a className="text-slate-400 hover:text-black transition-colors" href="#">
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.84 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" /></svg>
            </a>
            <a className="text-slate-400 hover:text-black transition-colors" href="#">
              <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" /></svg>
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
