"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";

const tabs = ["Download", "GitHub", "Preview"] as const;

const fileTree = [
    { name: "src/", type: "dir", indent: 0 },
    { name: "components/", type: "dir", indent: 1 },
    { name: "RestaurantCard.tsx", type: "file", indent: 2 },
    { name: "CartDrawer.tsx", type: "file", indent: 2 },
    { name: "MapView.tsx", type: "file", indent: 2 },
    { name: "SearchBar.tsx", type: "file", indent: 2 },
    { name: "pages/", type: "dir", indent: 1 },
    { name: "index.tsx", type: "file", indent: 2 },
    { name: "restaurant/[id].tsx", type: "file", indent: 2 },
    { name: "checkout.tsx", type: "file", indent: 2 },
    { name: "api/", type: "dir", indent: 1 },
    { name: "orders.ts", type: "file", indent: 2 },
    { name: "auth.ts", type: "file", indent: 2 },
    { name: "package.json", type: "file", indent: 0 },
    { name: "tailwind.config.js", type: "file", indent: 0 },
    { name: "README.md", type: "file", indent: 0 },
];

export default function DeliveryPage() {
    const [activeTab, setActiveTab] = useState<typeof tabs[number]>("Download");

    return (
        <main className="bg-white min-h-screen flex flex-col selection:bg-black selection:text-white">
            <Navbar variant="app" currentStep={7} totalSteps={7} stepLabel="Delivery" showProgress />

            <section className="w-full max-w-6xl mx-auto px-6 py-16">
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-black mb-2">
                        Your Project is Delivered
                    </h1>
                    <p className="text-slate-500 mb-8">Version 1.0.0 · Built on Feb 19, 2026</p>
                </motion.div>

                {/* Tabs */}
                <div className="flex gap-1 mb-8 p-1 bg-slate-100 rounded-full w-fit">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${activeTab === tab ? "bg-black text-white" : "text-slate-600 hover:text-black"
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {activeTab === "Download" && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                                {/* Source Bundle */}
                                <div className="p-6 rounded-2xl border border-slate-200">
                                    <div className="flex items-center justify-between mb-4">
                                        <div>
                                            <h3 className="font-bold text-black">Source Code Bundle</h3>
                                            <p className="text-xs text-slate-500">v1.0.0 · 2.4 MB · 47 files</p>
                                        </div>
                                        <button className="px-6 py-2.5 rounded-full bg-black text-white text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer">
                                            Download ZIP
                                        </button>
                                    </div>
                                </div>

                                {/* File Structure */}
                                <div className="p-6 rounded-2xl border border-slate-200">
                                    <h3 className="font-bold text-black mb-4">File Structure</h3>
                                    <div className="space-y-1 font-mono text-sm">
                                        {fileTree.map((f, i) => (
                                            <div key={i} className="flex items-center gap-2" style={{ paddingLeft: `${f.indent * 20}px` }}>
                                                {f.type === "dir" ? (
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="#fbbf24" stroke="#f59e0b" strokeWidth="1.5"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" /></svg>
                                                ) : (
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
                                                )}
                                                <span className={f.type === "dir" ? "text-black font-semibold" : "text-slate-600"}>
                                                    {f.name}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === "GitHub" && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 rounded-2xl border border-slate-200">
                                <h3 className="font-bold text-black mb-4">Push to GitHub</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="text-xs font-medium text-slate-500 block mb-1">Repository Name</label>
                                        <input className="w-full px-4 py-2.5 rounded-lg bg-slate-50 border border-slate-200 focus:border-black outline-none text-sm" defaultValue="food-delivery-app" />
                                    </div>
                                    <div>
                                        <label className="text-xs font-medium text-slate-500 block mb-1">Visibility</label>
                                        <div className="flex gap-3">
                                            <button className="px-4 py-2 rounded-lg bg-black text-white text-xs font-semibold cursor-pointer">Public</button>
                                            <button className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 cursor-pointer">Private</button>
                                        </div>
                                    </div>
                                    <button className="w-full py-3 rounded-full bg-black text-white text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer">
                                        Push to GitHub
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === "Preview" && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl border border-slate-200 overflow-hidden">
                                <div className="bg-slate-100 px-4 py-3 flex items-center gap-3 border-b border-slate-200">
                                    <div className="flex gap-1.5">
                                        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                                    </div>
                                    <div className="flex-1 px-3 py-1 rounded bg-white border border-slate-200 text-xs text-slate-500">
                                        https://food-delivery-app.devforge.app
                                    </div>
                                </div>
                                <div className="h-[400px] bg-slate-50 flex items-center justify-center text-slate-400 text-sm">
                                    Live preview loading...
                                </div>
                            </motion.div>
                        )}
                    </div>

                    {/* Side Panel */}
                    <div className="space-y-6">
                        {/* Build Report */}
                        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
                            <h3 className="font-bold text-black mb-4 text-sm">Build Report</h3>
                            <div className="space-y-3">
                                {[
                                    { label: "Total Files", value: "47" },
                                    { label: "Lines of Code", value: "4,287" },
                                    { label: "Test Coverage", value: "94%" },
                                    { label: "Build Time", value: "2m 47s" },
                                    { label: "Bundle Size", value: "342kb" },
                                    { label: "Lighthouse", value: "98/100" },
                                ].map((item) => (
                                    <div key={item.label} className="flex items-center justify-between">
                                        <span className="text-xs text-slate-500">{item.label}</span>
                                        <span className="text-xs font-bold text-black">{item.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Feedback */}
                        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100 text-center">
                            <p className="text-sm text-slate-600 mb-4">How was this build?</p>
                            <div className="flex justify-center gap-3">
                                <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-red-50 hover:border-red-200 transition-colors cursor-pointer text-lg">👎</button>
                                <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-blue-50 hover:border-blue-200 transition-colors cursor-pointer text-lg">👍</button>
                                <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-yellow-50 hover:border-yellow-200 transition-colors cursor-pointer text-lg">⭐</button>
                            </div>
                        </div>

                        {/* Request Revision */}
                        <Link
                            href="/revision"
                            className="block text-center py-3 rounded-full border border-slate-200 text-sm font-semibold text-slate-600 hover:border-black hover:text-black transition-all"
                        >
                            Request Revision
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
