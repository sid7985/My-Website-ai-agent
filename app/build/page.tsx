"use client";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { ProgressBar } from "@/components/ProgressBar";
import {
    AGENTS,
    MOCK_FRONTEND_CODE,
    MOCK_BACKEND_CODE,
    MOCK_TEST_RESULTS,
    MOCK_DEVOPS_LOGS,
    MOCK_SECURITY_CHECKS,
    MOCK_USER_STORY,
    MOCK_KANBAN,
    MOCK_BUILD_LOGS,
} from "@/lib/agents";
import Link from "next/link";

/* ── Agent Window Component ────────────────────────────── */
function AgentWindow({
    agent,
    status,
    delay,
}: {
    agent: (typeof AGENTS)[0];
    status: "active" | "waiting" | "done";
    delay: number;
}) {
    const [lines, setLines] = useState<string[]>([]);
    const [charIdx, setCharIdx] = useState(0);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Get content based on agent role
    const getContent = () => {
        switch (agent.id) {
            case "frontend_dev":
                return MOCK_FRONTEND_CODE;
            case "backend_dev":
                return MOCK_BACKEND_CODE;
            case "devops":
                return MOCK_DEVOPS_LOGS;
            default:
                return null;
        }
    };

    const codeContent = getContent();

    // Typewriter effect for code agents
    useEffect(() => {
        if (status !== "active" || !codeContent) return;

        const fullText = codeContent.join("\n");
        const timer = setInterval(() => {
            setCharIdx((prev) => {
                if (prev >= fullText.length) {
                    clearInterval(timer);
                    return prev;
                }
                return prev + 1;
            });
        }, 18);

        return () => clearInterval(timer);
    }, [status, codeContent]);

    useEffect(() => {
        if (codeContent) {
            const fullText = codeContent.join("\n");
            setLines(fullText.substring(0, charIdx).split("\n"));
        }
    }, [charIdx, codeContent]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [lines]);

    const statusColor = {
        active: "bg-green-500",
        waiting: "bg-yellow-500",
        done: "bg-blue-500",
    };

    const statusLabel = {
        active: "ACTIVE",
        waiting: "WAITING",
        done: "DONE",
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay }}
            className="flex flex-col bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow duration-300"
        >
            {/* Terminal Chrome */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 border-b border-slate-100">
                <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                    </div>
                    <span className="text-xs font-bold text-slate-700 ml-2">{agent.title}</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${statusColor[status]} ${status === "active" ? "animate-pulse" : ""}`} />
                    <span className="text-[10px] font-bold tracking-wider text-slate-500">{statusLabel[status]}</span>
                </div>
            </div>

            {/* Content */}
            <div ref={scrollRef} className="flex-1 p-3 min-h-[180px] max-h-[220px] overflow-y-auto no-scrollbar bg-white">
                {/* Code agents */}
                {codeContent && (
                    <pre className="text-[11px] leading-relaxed font-mono text-slate-700 whitespace-pre-wrap">
                        {lines.map((line, i) => (
                            <div key={i} className="flex">
                                <span className="text-slate-300 select-none mr-3 w-4 text-right">{i + 1}</span>
                                <span>{line}</span>
                            </div>
                        ))}
                        {status === "active" && <span className="inline-block w-1.5 h-4 bg-black animate-pulse ml-1" />}
                    </pre>
                )}

                {/* QA Engineer */}
                {agent.id === "qa_engineer" && (
                    <div className="space-y-2">
                        {MOCK_TEST_RESULTS.map((t, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: status !== "waiting" ? 1 : 0.3, x: 0 }}
                                transition={{ delay: i * 0.15 }}
                                className="flex items-center gap-2 text-xs"
                            >
                                {t.status === "pass" && <span className="text-green-500">✓</span>}
                                {t.status === "warn" && <span className="text-yellow-500">⚠</span>}
                                {t.status === "pending" && <span className="text-slate-400">◌</span>}
                                <span className={t.status === "pass" ? "text-green-700" : t.status === "warn" ? "text-yellow-700" : "text-slate-500"}>
                                    {t.name}
                                </span>
                                <span className="ml-auto text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                    {t.status}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                )}

                {/* Security */}
                {agent.id === "security" && (
                    <div className="space-y-2">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-3">Security Scan</div>
                        {MOCK_SECURITY_CHECKS.map((s, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: i * 0.2 }}
                                className="flex items-center gap-2 text-xs"
                            >
                                {s.status === "pass" && <span className="w-4 h-4 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-[10px]">✓</span>}
                                {s.status === "checking" && <span className="w-4 h-4 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center animate-spin text-[10px]">↻</span>}
                                {s.status === "pending" && <span className="w-4 h-4 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center text-[10px]">·</span>}
                                <span className="text-slate-700">{s.name}</span>
                            </motion.div>
                        ))}
                    </div>
                )}

                {/* Business Analyst */}
                {agent.id === "business_analyst" && (
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
                        <div className="text-[10px] font-bold text-black mb-1">USER STORY {MOCK_USER_STORY.id}</div>
                        <p className="text-xs text-slate-600 mb-2">
                            <em>{MOCK_USER_STORY.persona}</em> {MOCK_USER_STORY.want} {MOCK_USER_STORY.so}
                        </p>
                        <div className="text-[10px] font-bold text-slate-400 mb-1 mt-3">ACCEPTANCE CRITERIA</div>
                        {MOCK_USER_STORY.criteria.map((c, i) => (
                            <div key={i} className="flex items-center gap-1.5 text-xs text-slate-600">
                                <span className="text-green-500 text-[10px]">✓</span> {c}
                            </div>
                        ))}
                    </div>
                )}

                {/* Product Manager — Kanban */}
                {agent.id === "product_manager" && (
                    <div className="grid grid-cols-3 gap-2">
                        {(["todo", "inProgress", "done"] as const).map((col) => (
                            <div key={col} className="space-y-1.5">
                                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 pb-1 border-b border-slate-100">
                                    {col === "todo" ? "TODO" : col === "inProgress" ? "IN PROGRESS" : "DONE"}
                                </div>
                                {MOCK_KANBAN[col].map((item) => (
                                    <div key={item} className="p-2 rounded-md bg-slate-50 border border-slate-100 text-[11px] text-slate-700 font-medium">
                                        {item}
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                )}

                {/* Architect */}
                {agent.id === "architect" && (
                    <div className="flex flex-col items-center gap-2 py-3">
                        <div className="px-3 py-1.5 rounded-md bg-blue-50 border border-blue-200 text-[11px] font-bold text-blue-700">Client App</div>
                        <div className="w-px h-4 bg-slate-300" />
                        <div className="px-3 py-1.5 rounded-md bg-green-50 border border-green-200 text-[11px] font-bold text-green-700">API Gateway</div>
                        <div className="flex gap-4 items-start">
                            <div className="flex flex-col items-center">
                                <div className="w-px h-4 bg-slate-300" />
                                <div className="px-2 py-1 rounded bg-purple-50 border border-purple-200 text-[10px] font-bold text-purple-700">Auth</div>
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="w-px h-4 bg-slate-300" />
                                <div className="px-2 py-1 rounded bg-orange-50 border border-orange-200 text-[10px] font-bold text-orange-700">Orders</div>
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="w-px h-4 bg-slate-300" />
                                <div className="px-2 py-1 rounded bg-cyan-50 border border-cyan-200 text-[10px] font-bold text-cyan-700">Users</div>
                            </div>
                        </div>
                        <div className="w-px h-4 bg-slate-300" />
                        <div className="px-3 py-1.5 rounded-md bg-yellow-50 border border-yellow-200 text-[11px] font-bold text-yellow-700">PostgreSQL</div>
                    </div>
                )}
            </div>
        </motion.div>
    );
}

/* ── Build Page ────────────────────────────────────────── */
export default function BuildPage() {
    const [progress, setProgress] = useState(0);
    const [elapsed, setElapsed] = useState(0);
    const [logs, setLogs] = useState<typeof MOCK_BUILD_LOGS>([]);
    const logRef = useRef<HTMLDivElement>(null);

    // Progress simulation
    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((p) => {
                if (p >= 100) { clearInterval(timer); return 100; }
                return p + 0.5;
            });
        }, 300);
        return () => clearInterval(timer);
    }, []);

    // Elapsed timer
    useEffect(() => {
        const timer = setInterval(() => setElapsed((e) => e + 1), 1000);
        return () => clearInterval(timer);
    }, []);

    // Stream build logs
    useEffect(() => {
        MOCK_BUILD_LOGS.forEach((log, i) => {
            setTimeout(() => {
                setLogs((prev) => [...prev, log]);
            }, i * 2000);
        });
    }, []);

    useEffect(() => {
        if (logRef.current) {
            logRef.current.scrollTop = logRef.current.scrollHeight;
        }
    }, [logs]);

    const formatTime = (secs: number) => {
        const m = Math.floor(secs / 60).toString().padStart(2, "0");
        const s = (secs % 60).toString().padStart(2, "0");
        return `${m}:${s}`;
    };

    const getStatus = (i: number): "active" | "waiting" | "done" => {
        if (progress >= 100) return "done";
        if (i <= Math.floor(progress / 12)) return "active";
        if (i <= Math.floor(progress / 12) + 1) return "waiting";
        return "waiting";
    };

    return (
        <main className="bg-slate-50 min-h-screen flex flex-col selection:bg-black selection:text-white">
            <Navbar variant="app" currentStep={6} totalSteps={7} stepLabel="Building" showProgress progressPercent={Math.round(progress)} />

            {/* Header */}
            <div className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-black">Agent Workspace</h1>
                    <p className="text-sm text-slate-500">Your AI team is building your project</p>
                </div>
                <div className="flex items-center gap-6">
                    <div className="text-right">
                        <div className="text-xs text-slate-400 uppercase tracking-widest">Elapsed</div>
                        <div className="text-lg font-bold font-mono text-black tabular-nums">{formatTime(elapsed)}</div>
                    </div>
                    <div className="text-right">
                        <div className="text-xs text-slate-400 uppercase tracking-widest">Progress</div>
                        <div className="text-lg font-bold font-mono text-black tabular-nums">{Math.round(progress)}%</div>
                    </div>
                    {progress < 100 ? (
                        <button className="px-5 py-2 rounded-full border-2 border-red-300 text-red-500 text-xs font-bold uppercase tracking-wider hover:bg-red-50 transition-colors cursor-pointer">
                            Abort
                        </button>
                    ) : (
                        <Link
                            href="/build/complete"
                            className="px-5 py-2 rounded-full bg-black text-white text-xs font-bold uppercase tracking-wider hover:bg-slate-800 transition-colors"
                        >
                            View Results →
                        </Link>
                    )}
                </div>
            </div>

            {/* Global Progress */}
            <div className="w-full max-w-7xl mx-auto px-6 mb-6">
                <ProgressBar progress={progress} showLabel={false} variant="thin" />
            </div>

            {/* Agent Grid */}
            <div className="w-full max-w-7xl mx-auto px-6 pb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {AGENTS.map((agent, i) => (
                        <AgentWindow key={agent.id} agent={agent} status={getStatus(i)} delay={i * 0.06} />
                    ))}
                </div>
            </div>

            {/* System Build Log */}
            <div className="w-full max-w-7xl mx-auto px-6 pb-8">
                <div className="rounded-xl border border-slate-200 bg-[#1a1b1e] overflow-hidden">
                    <div className="flex items-center justify-between px-4 py-2.5 bg-[#111] border-b border-white/5">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">System Build Log</span>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-[10px] text-slate-500">LIVE</span>
                        </div>
                    </div>
                    <div ref={logRef} className="p-4 max-h-[200px] overflow-y-auto terminal-scroll font-mono text-xs space-y-1">
                        {logs.map((log, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex gap-3"
                            >
                                <span className="text-slate-600">{log.time}</span>
                                <span className={`font-bold ${log.color} min-w-[80px]`}>[{log.agent}]</span>
                                <span className="text-slate-300">{log.text}</span>
                            </motion.div>
                        ))}
                        {progress < 100 && <span className="inline-block w-1.5 h-4 bg-green-500 animate-pulse" />}
                    </div>
                </div>
            </div>
        </main>
    );
}
