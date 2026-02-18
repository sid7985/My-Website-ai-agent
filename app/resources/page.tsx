"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";

const credentials = [
    {
        id: "stripe",
        name: "Stripe",
        description: "Payment processing for checkout and subscriptions",
        icon: "💳",
        fields: ["API Key", "Webhook Secret"],
    },
    {
        id: "firebase",
        name: "Firebase",
        description: "Authentication, database, and push notifications",
        icon: "🔥",
        fields: ["Project ID", "Service Account Key"],
    },
    {
        id: "google-maps",
        name: "Google Maps",
        description: "Location services, geocoding, and real-time tracking",
        icon: "📍",
        fields: ["API Key"],
    },
    {
        id: "smtp",
        name: "SMTP / Email",
        description: "Transactional emails and notifications",
        icon: "✉️",
        fields: ["SMTP Host", "Port", "Username", "Password"],
    },
    {
        id: "razorpay",
        name: "Razorpay",
        description: "Alternative payment gateway for Indian markets",
        icon: "💰",
        fields: ["Key ID", "Key Secret"],
    },
];

export default function ResourcesPage() {
    const [skipped, setSkipped] = useState<Set<string>>(new Set());
    const [expanded, setExpanded] = useState<string | null>(null);

    const toggleSkip = (id: string) => {
        const next = new Set(skipped);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        setSkipped(next);
    };

    return (
        <main className="bg-white min-h-screen flex flex-col selection:bg-black selection:text-white">
            <Navbar variant="app" currentStep={5} totalSteps={7} stepLabel="Resources" showProgress />

            <section className="w-full max-w-4xl mx-auto px-6 py-16 flex-1">
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-black mb-3">
                        Provide Your Credentials
                    </h1>
                    <p className="text-slate-500 mb-4">
                        Add API keys for third-party services your project needs. You can skip any that aren&apos;t relevant.
                    </p>
                </motion.div>

                {/* Warning */}
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.06 }}
                    className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200 mb-8"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2" className="flex-shrink-0 mt-0.5"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
                    <p className="text-xs text-amber-800">
                        <strong>Optional:</strong> These credentials are stored securely and encrypted at rest.
                        If skipped, our agents will use mock data for those integrations.
                    </p>
                </motion.div>

                {/* Credential Cards */}
                <div className="space-y-4">
                    {credentials.map((cred, i) => (
                        <motion.div
                            key={cred.id}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: i * 0.06 }}
                            className={`rounded-2xl border transition-all duration-200 ${skipped.has(cred.id) ? "border-slate-100 bg-slate-50 opacity-50" : "border-slate-200 bg-white"
                                }`}
                        >
                            <div
                                className="flex items-center justify-between p-5 cursor-pointer"
                                onClick={() => setExpanded(expanded === cred.id ? null : cred.id)}
                            >
                                <div className="flex items-center gap-4">
                                    <span className="text-2xl">{cred.icon}</span>
                                    <div>
                                        <h3 className="font-bold text-black">{cred.name}</h3>
                                        <p className="text-xs text-slate-500">{cred.description}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); toggleSkip(cred.id); }}
                                        className="px-3 py-1 rounded-full border border-slate-200 text-xs font-medium text-slate-500 hover:border-black hover:text-black transition-all cursor-pointer"
                                    >
                                        {skipped.has(cred.id) ? "Unskip" : "Skip"}
                                    </button>
                                    <svg
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        className={`text-slate-400 transition-transform ${expanded === cred.id ? "rotate-180" : ""}`}
                                    >
                                        <polyline points="6 9 12 15 18 9" />
                                    </svg>
                                </div>
                            </div>

                            {expanded === cred.id && !skipped.has(cred.id) && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    transition={{ duration: 0.2 }}
                                    className="px-5 pb-5 space-y-3"
                                >
                                    {cred.fields.map((field) => (
                                        <div key={field}>
                                            <label className="text-xs font-medium text-slate-500 mb-1 block">{field}</label>
                                            <input
                                                type="password"
                                                placeholder={`Enter ${field}...`}
                                                className="w-full px-4 py-2.5 rounded-lg bg-slate-50 border border-slate-200 focus:border-black outline-none text-sm transition-colors"
                                            />
                                        </div>
                                    ))}
                                </motion.div>
                            )}
                        </motion.div>
                    ))}
                </div>

                {/* Nav */}
                <div className="flex items-center justify-between mt-12">
                    <Link href="/discovery" className="text-sm font-medium text-slate-500 hover:text-black transition-colors flex items-center gap-2">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
                        Back
                    </Link>
                    <Link href="/build" className="px-8 py-3 rounded-full bg-black text-white text-sm font-semibold hover:bg-slate-800 transition-colors shadow-lg shadow-black/10">
                        Begin Build 🚀
                    </Link>
                </div>
            </section>
        </main>
    );
}
