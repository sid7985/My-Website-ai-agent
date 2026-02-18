"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";

export default function BuildLimitPage() {
    return (
        <main className="bg-white min-h-screen flex flex-col selection:bg-black selection:text-white">
            <Navbar variant="app" />

            <section className="flex-1 flex items-center justify-center px-6">
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="max-w-md w-full text-center"
                >
                    <div className="w-16 h-16 rounded-2xl bg-red-100 flex items-center justify-center mx-auto mb-6">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
                    </div>

                    <h1 className="text-3xl font-bold text-black mb-3 uppercase tracking-wider">
                        Build Limit Reached
                    </h1>
                    <p className="text-slate-500 mb-8">
                        You&apos;ve used all available builds for this billing period.
                    </p>

                    {/* Usage Bar */}
                    <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 mb-8 text-left">
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Monthly Usage</span>
                            <span className="text-xs font-bold text-red-500">1/1 used</span>
                        </div>
                        <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden mb-4">
                            <div className="h-full bg-red-500 rounded-full" style={{ width: "100%" }} />
                        </div>
                        <div className="flex items-center justify-between text-xs text-slate-500">
                            <span>Resets: March 1, 2026</span>
                            <span>Plan: Starter (Free)</span>
                        </div>
                    </div>

                    <Link
                        href="/pricing"
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-black text-white font-bold uppercase tracking-wider text-sm hover:bg-slate-800 transition-colors"
                    >
                        Upgrade Plan
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                    </Link>

                    <p className="mt-6 text-xs text-slate-400">
                        Need more builds now?{" "}
                        <Link href="/pricing" className="underline hover:text-black transition-colors">View pricing plans</Link>
                    </p>
                </motion.div>
            </section>
        </main>
    );
}
