"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";

const platforms = [
    {
        id: "mern",
        title: "MERN Stack",
        description: "Full-stack JavaScript application with MongoDB, Express, React, and Node.js.",
        icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 9h6v6H9z" /></svg>,
        tags: ["MongoDB", "Express", "React", "Node.js"],
    },
    {
        id: "kotlin",
        title: "Kotlin Android",
        description: "Native Android application with Material Design, Jetpack Compose, and Firebase.",
        icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="5" y="2" width="14" height="20" rx="3" /><line x1="9" y1="22" x2="15" y2="22" /><circle cx="12" cy="18" r="1" /></svg>,
        tags: ["Kotlin", "Jetpack Compose", "Firebase"],
    },
    {
        id: "react-native",
        title: "React Native",
        description: "Cross-platform mobile app for iOS and Android with a shared codebase.",
        icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="2" /><ellipse cx="12" cy="12" rx="10" ry="4" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" /></svg>,
        tags: ["React Native", "Expo", "TypeScript"],
    },
    {
        id: "static",
        title: "Static Website",
        description: "Modern static site with Next.js, optimized for performance and SEO.",
        icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>,
        tags: ["Next.js", "Tailwind CSS", "Vercel"],
    },
];

export default function PlatformPage() {
    const [selected, setSelected] = useState<string | null>(null);

    return (
        <main className="bg-white min-h-screen flex flex-col selection:bg-black selection:text-white">
            <Navbar variant="app" currentStep={2} totalSteps={7} stepLabel="Platform" showProgress />

            <section className="w-full max-w-4xl mx-auto px-6 py-16">
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-black mb-3">
                        What are you building?
                    </h1>
                    <p className="text-slate-500 mb-10">Select the platform that best fits your project.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {platforms.map((p, i) => (
                        <motion.button
                            key={p.id}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: i * 0.06 }}
                            onClick={() => setSelected(p.id)}
                            className={`relative text-left p-6 rounded-2xl border-2 transition-all duration-200 cursor-pointer ${selected === p.id
                                    ? "border-black bg-slate-50"
                                    : "border-slate-200 hover:border-slate-300 bg-white"
                                }`}
                        >
                            {selected === p.id && (
                                <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-black flex items-center justify-center">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
                                </div>
                            )}

                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
                                    {p.icon}
                                </div>
                                <h3 className="text-lg font-bold text-black">{p.title}</h3>
                            </div>
                            <p className="text-sm text-slate-500 mb-4">{p.description}</p>
                            <div className="flex flex-wrap gap-2">
                                {p.tags.map((t) => (
                                    <span key={t} className="px-3 py-1 rounded-full bg-slate-100 text-xs font-medium text-slate-600">{t}</span>
                                ))}
                            </div>
                        </motion.button>
                    ))}
                </div>

                {/* Nav */}
                <div className="flex items-center justify-between mt-12">
                    <Link href="/" className="text-sm font-medium text-slate-500 hover:text-black transition-colors flex items-center gap-2">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
                        Back
                    </Link>
                    <Link
                        href="/brief"
                        className={`px-8 py-3 rounded-full text-sm font-semibold transition-all duration-200 ${selected
                                ? "bg-black text-white hover:bg-slate-800 shadow-lg shadow-black/10"
                                : "bg-slate-200 text-slate-400 pointer-events-none"
                            }`}
                    >
                        Continue
                    </Link>
                </div>
            </section>
        </main>
    );
}
