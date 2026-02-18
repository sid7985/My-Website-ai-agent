"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { AGENTS } from "@/lib/agents";

export default function BuildCompletePage() {
    return (
        <main className="bg-white min-h-screen flex flex-col selection:bg-black selection:text-white">
            <Navbar variant="app" />

            <section className="w-full max-w-6xl mx-auto px-6 py-16">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Left — Success Message */}
                    <div className="flex-1">
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center mb-6">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                            </div>

                            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-4">
                                Your Project is Ready!
                            </h1>
                            <p className="text-lg text-slate-500 mb-8">
                                All 8 agents have completed their tasks. Your project has been assembled, tested, and is ready for delivery.
                            </p>

                            {/* Build Stats */}
                            <div className="grid grid-cols-3 gap-4 mb-8">
                                {[
                                    { label: "Lines of Code", value: "4,287" },
                                    { label: "Components", value: "23" },
                                    { label: "Test Coverage", value: "94%" },
                                ].map((stat) => (
                                    <div key={stat.label} className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-center">
                                        <div className="text-2xl font-bold text-black">{stat.value}</div>
                                        <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
                                    </div>
                                ))}
                            </div>

                            {/* CTAs */}
                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href="/delivery"
                                    className="px-8 py-3 rounded-full bg-black text-white text-sm font-semibold hover:bg-slate-800 transition-colors shadow-lg shadow-black/10"
                                >
                                    View & Download
                                </Link>
                                <button className="px-6 py-3 rounded-full border border-slate-200 text-sm font-semibold text-slate-600 hover:border-black hover:text-black transition-all cursor-pointer">
                                    View Full Logs
                                </button>
                                <button className="px-6 py-3 rounded-full border border-slate-200 text-sm font-semibold text-slate-600 hover:border-black hover:text-black transition-all cursor-pointer">
                                    Deploy Now
                                </button>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right — Agent Status */}
                    <div className="w-full lg:w-80">
                        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Agent Status</h2>
                        <div className="space-y-2">
                            {AGENTS.map((agent, i) => (
                                <motion.div
                                    key={agent.id}
                                    initial={{ opacity: 0, x: 12 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3, delay: i * 0.05 }}
                                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100"
                                >
                                    <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
                                    </div>
                                    <span className="text-sm font-semibold text-black flex-1">{agent.title}</span>
                                    <span className="text-[10px] font-bold text-green-600 uppercase tracking-wider">Done</span>
                                </motion.div>
                            ))}
                        </div>

                        {/* Build Output */}
                        <div className="mt-6 p-4 rounded-xl bg-[#1a1b1e] text-xs font-mono text-green-400 max-h-[200px] overflow-y-auto terminal-scroll">
                            <div className="text-slate-500 mb-2">// Build Output</div>
                            <div>✓ All 23 components compiled</div>
                            <div>✓ 47 unit tests passed</div>
                            <div>✓ 12 integration tests passed</div>
                            <div>✓ Security scan: 0 vulnerabilities</div>
                            <div>✓ Bundle size: 342kb (gzipped)</div>
                            <div>✓ Lighthouse score: 98/100</div>
                            <div className="text-white mt-2">BUILD SUCCESSFUL in 2m 47s</div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
