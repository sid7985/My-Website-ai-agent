"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";

const steps = [
    {
        number: "01",
        title: "Describe It",
        description: "Tell us what you want to build. Use natural language — our AI squad understands context, scope, and intent.",
        icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>,
    },
    {
        number: "02",
        title: "We Discover",
        description: "Our eight AI agents ask smart clarifying questions, research the best tech stack, and draft an architecture plan.",
        icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>,
    },
    {
        number: "03",
        title: "Watch The Build",
        description: "Observe your project being built in real-time. Each agent streams their work live — code, tests, infrastructure, security scans.",
        icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>,
    },
    {
        number: "04",
        title: "Take Delivery",
        description: "Download your complete project as a ZIP, push directly to GitHub, or preview a live deployment — all from one dashboard.",
        icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>,
    },
];

export default function HowItWorksPage() {
    return (
        <main className="bg-white min-h-screen flex flex-col selection:bg-black selection:text-white">
            <Navbar variant="landing" />

            <section className="w-full max-w-6xl mx-auto px-6 pt-20 pb-16 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="text-4xl md:text-6xl font-bold tracking-tight text-black mb-4"
                >
                    From idea to shipped software
                    <br />
                    <span className="text-slate-400">in minutes.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.06 }}
                    className="text-lg text-slate-500 max-w-xl mx-auto mb-20"
                >
                    Four simple steps. Eight AI agents. One working product.
                </motion.p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, i) => (
                        <motion.div
                            key={step.number}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: i * 0.06 }}
                            className="relative flex flex-col items-center text-center p-8 rounded-2xl bg-slate-50/50 hover:bg-white hover:shadow-lg border border-transparent hover:border-slate-200 transition-all duration-300"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-black text-white flex items-center justify-center mb-6">
                                {step.icon}
                            </div>
                            <span className="text-xs font-bold text-slate-300 tracking-widest uppercase mb-2">Step {step.number}</span>
                            <h3 className="text-xl font-bold text-black mb-3">{step.title}</h3>
                            <p className="text-sm text-slate-500 leading-relaxed">{step.description}</p>

                            {/* Connector arrow */}
                            {i < steps.length - 1 && (
                                <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 text-slate-300">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="w-full max-w-4xl mx-auto px-6 py-20 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 }}
                    className="p-12 rounded-3xl bg-black text-white"
                >
                    <h2 className="text-3xl font-bold mb-4">Ready to forge your idea?</h2>
                    <p className="text-slate-400 mb-8">No credit card required. Your first build is free.</p>
                    <Link
                        href="/platform"
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-slate-100 transition-colors"
                    >
                        Start Building Now
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                    </Link>
                </motion.div>
            </section>

            {/* Footer */}
            <footer className="w-full border-t border-slate-100 bg-white py-8 mt-auto">
                <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                    <span className="text-sm text-slate-400">© 2026 DevForge AI</span>
                    <div className="flex gap-6">
                        <Link href="/" className="text-sm text-slate-400 hover:text-black transition-colors">Home</Link>
                        <Link href="/pricing" className="text-sm text-slate-400 hover:text-black transition-colors">Pricing</Link>
                    </div>
                </div>
            </footer>
        </main>
    );
}
