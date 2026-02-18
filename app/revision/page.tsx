"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";

const mockActivity = [
    { time: "2m ago", text: "Revision session started", agent: "System" },
    { time: "1m ago", text: "Frontend Dev analyzing requested changes", agent: "Frontend Dev" },
    { time: "30s ago", text: "Components identified for modification", agent: "Architect" },
];

const affectedFiles = [
    "src/components/RestaurantCard.tsx",
    "src/components/SearchBar.tsx",
    "src/pages/index.tsx",
    "src/styles/globals.css",
];

export default function RevisionPage() {
    const [input, setInput] = useState("");

    return (
        <main className="bg-white min-h-screen flex flex-col selection:bg-black selection:text-white">
            <Navbar variant="app" />

            <section className="w-full max-w-6xl mx-auto px-6 py-12">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="flex items-start justify-between mb-8"
                >
                    <div>
                        <h1 className="text-2xl font-bold text-black flex items-center gap-3">
                            FoodDash — Delivery App
                            <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider">v1.1</span>
                        </h1>
                        <div className="flex items-center gap-2 mt-2">
                            <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                            <span className="text-sm text-slate-500">Revision Session Active</span>
                        </div>
                    </div>
                    <Link href="/dashboard" className="text-sm text-slate-500 hover:text-black transition-colors">
                        ← Back to Dashboard
                    </Link>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main — Chat */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Build Summary */}
                        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                            <h3 className="text-sm font-bold text-black mb-3">Original Build Summary</h3>
                            <div className="grid grid-cols-3 gap-4 text-center">
                                <div>
                                    <div className="text-lg font-bold text-black">4,287</div>
                                    <div className="text-xs text-slate-500">Lines of Code</div>
                                </div>
                                <div>
                                    <div className="text-lg font-bold text-black">23</div>
                                    <div className="text-xs text-slate-500">Components</div>
                                </div>
                                <div>
                                    <div className="text-lg font-bold text-black">MERN</div>
                                    <div className="text-xs text-slate-500">Tech Stack</div>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-2 mt-4">
                                {["React", "Node.js", "MongoDB", "Express", "Tailwind"].map((t) => (
                                    <span key={t} className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-600">{t}</span>
                                ))}
                            </div>
                        </div>

                        {/* Revision Chat */}
                        <div className="rounded-2xl border border-slate-200 overflow-hidden">
                            <div className="px-5 py-3 bg-slate-50 border-b border-slate-100">
                                <span className="text-sm font-bold text-black">Revision Thread</span>
                            </div>

                            <div className="p-5 space-y-4 min-h-[200px]">
                                <div className="flex gap-3">
                                    <div className="w-7 h-7 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0 text-xs font-bold text-orange-700">R</div>
                                    <div className="p-3 rounded-xl bg-slate-50 text-sm text-slate-700 max-w-lg">
                                        Describe what changes you&apos;d like to make. Our agents will analyze the impact and modify the affected files.
                                    </div>
                                </div>
                            </div>

                            <div className="p-4 border-t border-slate-100">
                                <div className="flex items-center gap-3">
                                    <input
                                        type="text"
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        placeholder="Describe your revision..."
                                        className="flex-1 px-5 py-3 rounded-full bg-slate-50 border border-slate-200 focus:border-black outline-none text-sm transition-colors"
                                    />
                                    <button className="px-6 py-3 rounded-full bg-black text-white text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer flex-shrink-0">
                                        Send
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Rebuild CTA */}
                        <button className="w-full py-4 rounded-2xl bg-black text-white text-sm font-bold uppercase tracking-wider hover:bg-slate-800 transition-colors cursor-pointer">
                            Rebuild with Changes
                        </button>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Activity Log */}
                        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                            <h3 className="text-sm font-bold text-black mb-4">Activity Log</h3>
                            <div className="space-y-3">
                                {mockActivity.map((a, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: 8 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="flex gap-3"
                                    >
                                        <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 flex-shrink-0" />
                                        <div>
                                            <p className="text-xs text-slate-700">{a.text}</p>
                                            <div className="flex items-center gap-2 mt-0.5">
                                                <span className="text-[10px] text-slate-400">{a.time}</span>
                                                <span className="text-[10px] font-bold text-slate-400">{a.agent}</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Affected Files */}
                        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                            <h3 className="text-sm font-bold text-black mb-4">Affected Files</h3>
                            <div className="space-y-2 font-mono text-xs">
                                {affectedFiles.map((f) => (
                                    <div key={f} className="flex items-center gap-2 text-slate-600">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
                                        {f}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
