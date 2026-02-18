"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { ProgressBar } from "@/components/ProgressBar";

const mockProjects = [
    {
        id: "1",
        name: "FoodDash — Delivery App",
        stack: "MERN Stack",
        status: "building" as const,
        progress: 67,
        created: "2 hours ago",
    },
    {
        id: "2",
        name: "PortfolioPro — Personal Site",
        stack: "Next.js",
        status: "delivered" as const,
        progress: 100,
        created: "3 days ago",
    },
    {
        id: "3",
        name: "TaskFlow — Project Manager",
        stack: "MERN Stack",
        status: "delivered" as const,
        progress: 100,
        created: "1 week ago",
    },
    {
        id: "4",
        name: "ShopEase — E-commerce",
        stack: "React Native",
        status: "delivered" as const,
        progress: 100,
        created: "2 weeks ago",
    },
];

const filters = ["All", "MERN", "Android", "iOS", "Next.js", "React Native"];

export default function DashboardPage() {
    const [activeFilter, setActiveFilter] = useState("All");
    const [search, setSearch] = useState("");

    const filtered = mockProjects.filter((p) => {
        if (activeFilter !== "All" && !p.stack.toLowerCase().includes(activeFilter.toLowerCase())) return false;
        if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
        return true;
    });

    return (
        <main className="bg-slate-50 min-h-screen flex flex-col selection:bg-black selection:text-white">
            <Navbar variant="app" />

            <section className="w-full max-w-6xl mx-auto px-6 py-12">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-black">My Projects</h1>
                        <p className="text-sm text-slate-500">{mockProjects.length} projects</p>
                    </div>
                    <Link
                        href="/platform"
                        className="px-6 py-3 rounded-full bg-black text-white text-sm font-semibold hover:bg-slate-800 transition-colors"
                    >
                        + New Project
                    </Link>
                </div>

                {/* Filters */}
                <div className="flex items-center gap-3 mb-6 flex-wrap">
                    {filters.map((f) => (
                        <button
                            key={f}
                            onClick={() => setActiveFilter(f)}
                            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${activeFilter === f ? "bg-black text-white" : "bg-white border border-slate-200 text-slate-600 hover:border-black"
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                    <div className="flex-1" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search projects..."
                        className="w-64 px-4 py-2 rounded-full bg-white border border-slate-200 text-sm focus:border-black outline-none transition-colors"
                    />
                </div>

                {/* Projects */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filtered.map((project, i) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: i * 0.05 }}
                        >
                            <Link
                                href={project.status === "building" ? "/build" : "/delivery"}
                                className={`block p-6 rounded-2xl border transition-all duration-200 hover:shadow-lg ${project.status === "building"
                                        ? "bg-white border-black/10 ring-1 ring-black/5"
                                        : "bg-white border-slate-200 hover:border-slate-300"
                                    }`}
                            >
                                <div className="flex items-start justify-between mb-3">
                                    <div>
                                        <h3 className="font-bold text-black">{project.name}</h3>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-semibold text-slate-600">{project.stack}</span>
                                            <span className="text-xs text-slate-400">{project.created}</span>
                                        </div>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${project.status === "building"
                                            ? "bg-green-100 text-green-700"
                                            : "bg-blue-100 text-blue-700"
                                        }`}>
                                        {project.status === "building" ? "Building..." : "Delivered"}
                                    </span>
                                </div>

                                {project.status === "building" && (
                                    <div className="mt-4">
                                        <ProgressBar progress={project.progress} variant="thin" />
                                        <div className="flex items-center gap-2 mt-2">
                                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                            <span className="text-xs text-slate-500">Frontend Dev is writing components...</span>
                                        </div>
                                    </div>
                                )}
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </section>
        </main>
    );
}
