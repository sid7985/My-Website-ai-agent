"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";

const quickFills = [
    "E-commerce Store",
    "Food Delivery App",
    "Social Network",
    "Project Manager",
    "Portfolio Site",
    "Booking Platform",
];

export default function BriefPage() {
    const [brief, setBrief] = useState("");

    return (
        <main className="bg-white min-h-screen flex flex-col selection:bg-black selection:text-white">
            <Navbar variant="app" currentStep={3} totalSteps={7} stepLabel="Brief" showProgress />

            <section className="w-full max-w-4xl mx-auto px-6 py-16 flex-1">
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-black mb-3">
                        Concept Definition
                    </h1>
                    <p className="text-slate-500 mb-8">Describe what you want to build. Be as detailed or as brief as you like — our AI will ask follow-up questions.</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.06 }}
                    className="relative"
                >
                    <textarea
                        value={brief}
                        onChange={(e) => setBrief(e.target.value)}
                        maxLength={2000}
                        rows={10}
                        placeholder="e.g., I want to build a food delivery app that lets users browse local restaurants, add items to cart, checkout with Stripe, and track their delivery in real-time on a map..."
                        className="w-full p-6 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:border-black transition-colors outline-none text-base text-slate-700 resize-none placeholder-slate-400 leading-relaxed"
                    />

                    <div className="flex items-center justify-between mt-3 px-1">
                        <div className="flex items-center gap-3">
                            <button className="p-2 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-black transition-colors cursor-pointer" title="Attach file">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" /></svg>
                            </button>
                            <button className="p-2 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-black transition-colors cursor-pointer" title="Voice input">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" /><path d="M19 10v2a7 7 0 01-14 0v-2" /><line x1="12" y1="19" x2="12" y2="23" /><line x1="8" y1="23" x2="16" y2="23" /></svg>
                            </button>
                        </div>
                        <span className={`text-xs font-medium ${brief.length > 1800 ? "text-red-500" : "text-slate-400"}`}>
                            {brief.length}/2000
                        </span>
                    </div>
                </motion.div>

                {/* Quick-fill templates */}
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.12 }}
                    className="mt-8"
                >
                    <span className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3 block">Quick-fill templates</span>
                    <div className="flex flex-wrap gap-2">
                        {quickFills.map((q) => (
                            <button
                                key={q}
                                onClick={() => setBrief(`I want to build a ${q.toLowerCase()} application with modern UI, secure authentication, payment processing, and real-time features.`)}
                                className="px-4 py-2 rounded-full border border-slate-200 text-xs font-medium text-slate-600 hover:border-black hover:text-black transition-all cursor-pointer"
                            >
                                {q}
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Nav */}
                <div className="flex items-center justify-between mt-16">
                    <Link href="/platform" className="text-sm font-medium text-slate-500 hover:text-black transition-colors flex items-center gap-2">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
                        Back
                    </Link>
                    <Link
                        href="/discovery"
                        className={`px-8 py-3 rounded-full text-sm font-semibold transition-all duration-200 ${brief.length > 10
                                ? "bg-black text-white hover:bg-slate-800 shadow-lg shadow-black/10"
                                : "bg-slate-200 text-slate-400 pointer-events-none"
                            }`}
                    >
                        Analyze My Brief
                    </Link>
                </div>
            </section>
        </main>
    );
}
