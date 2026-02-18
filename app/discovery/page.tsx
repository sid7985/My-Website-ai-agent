"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { AGENTS } from "@/lib/agents";

// ─── Types ───────────────────────────────────────────────────
interface ChatMessage {
    id: number;
    role: "user" | "assistant";
    agent?: string;
    text?: string;
    imageUrl?: string;
    time: string;
    isLoading?: boolean;
    provider?: string;
}

type Provider = "deepseek" | "perplexity" | "image";

function getTimeNow() {
    const d = new Date();
    return d.getHours().toString().padStart(2, "0") + ":" + d.getMinutes().toString().padStart(2, "0");
}

// ─── Code Block Renderer ────────────────────────────────────
function renderTextWithCodeBlocks(text: string) {
    const parts = text.split(/(```[\s\S]*?```)/g);
    return parts.map((part, i) => {
        if (part.startsWith("```")) {
            const lines = part.split("\n");
            const lang = lines[0].replace("```", "").trim();
            const code = lines.slice(1, -1).join("\n");
            return (
                <div key={i} className="my-2 rounded-lg overflow-hidden border border-slate-200">
                    {lang && (
                        <div className="flex items-center justify-between px-3 py-1.5 bg-slate-100 border-b border-slate-200">
                            <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">{lang}</span>
                            <button
                                onClick={() => navigator.clipboard.writeText(code)}
                                className="text-[10px] text-slate-400 hover:text-black transition-colors"
                            >
                                Copy
                            </button>
                        </div>
                    )}
                    <pre className="p-3 bg-slate-900 text-green-400 text-xs font-mono overflow-x-auto leading-relaxed">
                        <code>{code}</code>
                    </pre>
                </div>
            );
        }
        // Render inline code
        const inlineParts = part.split(/(`[^`]+`)/g);
        return (
            <span key={i}>
                {inlineParts.map((ip, j) =>
                    ip.startsWith("`") && ip.endsWith("`") ? (
                        <code key={j} className="px-1.5 py-0.5 bg-slate-100 rounded text-[12px] font-mono text-slate-700">{ip.slice(1, -1)}</code>
                    ) : (
                        <span key={j}>{ip}</span>
                    )
                )}
            </span>
        );
    });
}

// ─── Provider Config ─────────────────────────────────────────
const PROVIDERS: { id: Provider; label: string; icon: string; color: string; desc: string }[] = [
    { id: "deepseek", label: "DeepSeek", icon: "🧠", color: "bg-blue-500", desc: "Code & Chat" },
    { id: "perplexity", label: "Perplexity", icon: "🔍", color: "bg-purple-500", desc: "Web Research" },
    { id: "image", label: "Image Gen", icon: "🎨", color: "bg-pink-500", desc: "Create Images" },
];

const welcomeMessages: ChatMessage[] = [
    {
        id: 0,
        role: "assistant",
        agent: "DevForge AI",
        text: "👋 Welcome to DevForge AI! I'm powered by **DeepSeek** for code generation and **Perplexity** for web research.\n\n• Ask me to write code, design architectures, or debug issues\n• Type `/research <query>` for web-grounded research\n• Type `/image <description>` to generate images\n• I have **contextual memory** — I remember our full conversation!",
        time: getTimeNow(),
        provider: "system",
    },
];

// ─── Main Component ──────────────────────────────────────────
export default function DiscoveryPage() {
    const [messages, setMessages] = useState<ChatMessage[]>(welcomeMessages);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [activeProvider, setActiveProvider] = useState<Provider>("deepseek");
    const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);
    const chatRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const nextId = useRef(1);

    const scrollToBottom = useCallback(() => {
        if (chatRef.current) {
            chatRef.current.scrollTop = chatRef.current.scrollHeight;
        }
    }, []);

    useEffect(() => { scrollToBottom(); }, [messages, scrollToBottom]);
    useEffect(() => { inputRef.current?.focus(); }, []);

    // Build message history for API (contextual memory)
    function buildHistory(): { role: "user" | "assistant"; content: string }[] {
        return messages
            .filter((m) => m.role && m.text && !m.isLoading && m.id !== 0)
            .map((m) => ({ role: m.role, content: m.text! }));
    }

    async function callApi(provider: Provider, prompt: string, history?: { role: string; content: string }[]) {
        const res = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                prompt,
                provider,
                messages: history,
            }),
        });
        return res.json();
    }

    function addMessage(msg: Partial<ChatMessage> & { role: "user" | "assistant" }): number {
        const id = nextId.current++;
        setMessages((prev) => [...prev, { id, time: getTimeNow(), ...msg } as ChatMessage]);
        return id;
    }

    function removeMessage(id: number) {
        setMessages((prev) => prev.filter((m) => m.id !== id));
    }

    async function handleSend() {
        const message = input.trim();
        if (!message || isLoading) return;

        // Determine provider from message
        let provider = activeProvider;
        let cleanPrompt = message;

        if (message.toLowerCase().startsWith("/research ")) {
            provider = "perplexity";
            cleanPrompt = message.substring(10).trim();
        } else if (message.toLowerCase().startsWith("/image ")) {
            provider = "image";
            cleanPrompt = message.substring(7).trim();
        }

        // Add user message
        addMessage({ role: "user", text: message });
        setInput("");
        setIsLoading(true);

        // Loading indicator
        const agentName = provider === "perplexity" ? "Perplexity" : provider === "image" ? "Image Generator" : "DeepSeek";
        const loadingText = provider === "image" ? "Generating image..." : provider === "perplexity" ? "Searching the web..." : "Thinking...";
        const loadingId = addMessage({ role: "assistant", agent: agentName, text: loadingText, isLoading: true, provider });

        try {
            if (provider === "image") {
                const data = await callApi("image", cleanPrompt);
                removeMessage(loadingId);
                if (data.status === "success" && data.imageUrl) {
                    addMessage({ role: "assistant", agent: "Image Generator", imageUrl: data.imageUrl, provider: "image" });
                } else {
                    addMessage({ role: "assistant", agent: "DevForge AI", text: "Sorry, I couldn't generate that image. Please try again.", provider: "error" });
                }
            } else {
                // Build history for contextual memory
                const history = buildHistory();
                history.push({ role: "user", content: cleanPrompt });

                const data = await callApi(provider, cleanPrompt, history);
                removeMessage(loadingId);

                if (data.status === "success") {
                    const responseText = data.text?.trim() || "";

                    // Check if DeepSeek wants to generate an image
                    if (responseText.toLowerCase().startsWith("/image")) {
                        const imageDesc = responseText.substring(responseText.toLowerCase().indexOf("/image") + 6).trim();
                        const imgLoadId = addMessage({ role: "assistant", agent: "Image Generator", text: "Generating image...", isLoading: true, provider: "image" });
                        const imageData = await callApi("image", imageDesc);
                        removeMessage(imgLoadId);
                        if (imageData.status === "success" && imageData.imageUrl) {
                            addMessage({ role: "assistant", agent: "Image Generator", imageUrl: imageData.imageUrl, provider: "image" });
                        } else {
                            addMessage({ role: "assistant", agent: "DevForge AI", text: "Image generation failed. Try `/image` followed by your description.", provider: "error" });
                        }
                    } else {
                        addMessage({ role: "assistant", agent: agentName, text: responseText, provider });
                    }
                } else {
                    addMessage({ role: "assistant", agent: "DevForge AI", text: data.message || "Something went wrong. Please try again.", provider: "error" });
                }
            }
        } catch {
            removeMessage(loadingId);
            addMessage({ role: "assistant", agent: "DevForge AI", text: "Connection error. Please check your network and try again.", provider: "error" });
        } finally {
            setIsLoading(false);
            inputRef.current?.focus();
        }
    }

    function handleKeyDown(e: React.KeyboardEvent) {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    }

    const providerBadge = input.toLowerCase().startsWith("/research")
        ? { label: "🔍 Research", cls: "bg-purple-100 text-purple-700" }
        : input.toLowerCase().startsWith("/image")
            ? { label: "🎨 Image", cls: "bg-pink-100 text-pink-700" }
            : null;

    return (
        <main className="bg-white min-h-screen flex flex-col selection:bg-black selection:text-white">
            <Navbar variant="app" currentStep={4} totalSteps={7} stepLabel="Discovery" showProgress />

            <div className="flex flex-1 overflow-hidden">
                {/* ─── Left Sidebar ─── */}
                <aside className="hidden lg:flex flex-col w-72 border-r border-slate-100 p-6 bg-slate-50/50">
                    <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6">Your AI Squad</h2>
                    <div className="space-y-3">
                        {AGENTS.map((agent, i) => (
                            <motion.div
                                key={agent.id}
                                initial={{ opacity: 0, x: -12 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3, delay: i * 0.05 }}
                                className="flex items-center gap-3 p-3 rounded-xl hover:bg-white transition-colors"
                            >
                                <div className={`w-2 h-2 rounded-full ${i < 4 ? "bg-green-500" : "bg-slate-300"}`} />
                                <div className="flex-1">
                                    <span className="text-sm font-semibold text-black">{agent.title}</span>
                                    <p className="text-xs text-slate-400">{i < 4 ? "Active" : "Standby"}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Model Selector */}
                    <div className="mt-6 pt-6 border-t border-slate-200">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">AI Model</h3>
                        <div className="space-y-2">
                            {PROVIDERS.map((p) => (
                                <button
                                    key={p.id}
                                    onClick={() => setActiveProvider(p.id)}
                                    className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-left transition-all text-sm ${activeProvider === p.id
                                        ? "bg-white border border-slate-200 shadow-sm"
                                        : "hover:bg-white/60"
                                        }`}
                                >
                                    <span className="text-base">{p.icon}</span>
                                    <div className="flex-1">
                                        <span className="font-semibold text-black text-xs">{p.label}</span>
                                        <p className="text-[10px] text-slate-400">{p.desc}</p>
                                    </div>
                                    {activeProvider === p.id && (
                                        <div className={`w-1.5 h-1.5 rounded-full ${p.color}`} />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Tips */}
                    <div className="mt-auto pt-6">
                        <div className="p-4 rounded-xl bg-white border border-slate-200">
                            <div className="flex items-center gap-2 mb-2">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>
                                <span className="text-xs font-bold text-black">Commands</span>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] text-slate-500"><code className="px-1 py-0.5 bg-slate-100 rounded font-mono">/research</code> — Web search</p>
                                <p className="text-[10px] text-slate-500"><code className="px-1 py-0.5 bg-slate-100 rounded font-mono">/image</code> — Generate image</p>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* ─── Chat Area ─── */}
                <div className="flex-1 flex flex-col">
                    <div ref={chatRef} className="flex-1 p-6 overflow-y-auto space-y-4 chat-scroll">
                        <AnimatePresence>
                            {messages.map((msg) => (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    transition={{ duration: 0.3 }}
                                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                                >
                                    <div className={`max-w-2xl ${msg.role === "user" ? "order-2" : ""}`}>
                                        {msg.role === "assistant" && (
                                            <div className="flex items-center gap-2 mb-1.5">
                                                <div className={`w-6 h-6 rounded-full text-white text-xs flex items-center justify-center font-bold ${msg.provider === "perplexity" ? "bg-purple-600"
                                                    : msg.provider === "image" ? "bg-pink-500"
                                                        : "bg-black"
                                                    }`}>
                                                    {msg.provider === "perplexity" ? "🔍" : msg.provider === "image" ? "🎨" : "D"}
                                                </div>
                                                <span className="text-xs font-bold text-black">{msg.agent}</span>
                                                {msg.provider && msg.provider !== "system" && msg.provider !== "error" && (
                                                    <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${msg.provider === "perplexity" ? "bg-purple-50 text-purple-600"
                                                        : msg.provider === "image" ? "bg-pink-50 text-pink-600"
                                                            : "bg-blue-50 text-blue-600"
                                                        }`}>{msg.provider === "deepseek" ? "DeepSeek" : msg.provider === "perplexity" ? "Perplexity" : "Pico"}</span>
                                                )}
                                                <span className="text-xs text-slate-400">{msg.time}</span>
                                            </div>
                                        )}

                                        {/* Image */}
                                        {msg.imageUrl && (
                                            <div
                                                className="relative w-64 h-64 rounded-2xl overflow-hidden border border-slate-200 cursor-pointer group shadow-sm hover:shadow-md transition-shadow"
                                                onClick={() => setLightboxUrl(msg.imageUrl!)}
                                            >
                                                <img src={msg.imageUrl} alt="Generated" className="w-full h-full object-cover" />
                                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                                    <span className="opacity-0 group-hover:opacity-100 transition-opacity text-white text-xs font-semibold bg-black/50 px-3 py-1.5 rounded-full">Click to expand</span>
                                                </div>
                                            </div>
                                        )}

                                        {/* Text */}
                                        {msg.text && (
                                            <div className={`p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${msg.role === "user"
                                                ? "bg-black text-white rounded-br-md"
                                                : "bg-slate-50 text-slate-700 border border-slate-100 rounded-bl-md"
                                                } ${msg.isLoading ? "animate-pulse" : ""}`}>
                                                {msg.role === "assistant" ? renderTextWithCodeBlocks(msg.text) : msg.text}
                                            </div>
                                        )}

                                        {msg.role === "user" && (
                                            <div className="flex justify-end mt-1">
                                                <span className="text-xs text-slate-400">{msg.time}</span>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="flex gap-1.5 px-4 py-3 rounded-2xl bg-slate-50 border border-slate-100 rounded-bl-md">
                                    <span className="w-2 h-2 bg-slate-400 rounded-full typing-dot" style={{ animationDelay: "0ms" }} />
                                    <span className="w-2 h-2 bg-slate-400 rounded-full typing-dot" style={{ animationDelay: "150ms" }} />
                                    <span className="w-2 h-2 bg-slate-400 rounded-full typing-dot" style={{ animationDelay: "300ms" }} />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* ─── Input ─── */}
                    <div className="p-4 border-t border-slate-100">
                        <div className="flex items-center gap-3 max-w-4xl mx-auto">
                            <div className="relative flex-1">
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    placeholder={isLoading ? "Waiting for response..." : `Message ${activeProvider === "perplexity" ? "Perplexity" : activeProvider === "image" ? "Image Gen" : "DeepSeek"}...`}
                                    disabled={isLoading}
                                    className="w-full px-5 py-3 rounded-full bg-slate-50 border border-slate-200 focus:border-black outline-none text-sm transition-colors disabled:opacity-50 pr-24"
                                />
                                {providerBadge && (
                                    <span className={`absolute right-14 top-1/2 -translate-y-1/2 text-[10px] px-2 py-0.5 rounded-full font-semibold ${providerBadge.cls}`}>
                                        {providerBadge.label}
                                    </span>
                                )}
                            </div>
                            <button
                                onClick={handleSend}
                                disabled={isLoading || !input.trim()}
                                className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:bg-slate-800 transition-colors cursor-pointer flex-shrink-0 disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
                            </button>
                        </div>
                        <div className="flex items-center justify-center gap-3 mt-2">
                            <span className="text-[10px] text-slate-400">
                                🧠 DeepSeek · 🔍 /research · 🎨 /image · Memory: <span className="text-green-500 font-semibold">ON</span>
                            </span>
                        </div>
                    </div>

                    {/* ─── Bottom Nav ─── */}
                    <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100">
                        <Link href="/brief" className="text-sm font-medium text-slate-500 hover:text-black transition-colors flex items-center gap-2">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
                            Back to Brief
                        </Link>
                        <Link href="/resources" className="px-8 py-3 rounded-full bg-black text-white text-sm font-semibold hover:bg-slate-800 transition-colors shadow-lg shadow-black/10">
                            Continue to Resources
                        </Link>
                    </div>
                </div>
            </div>

            {/* ─── Lightbox ─── */}
            <AnimatePresence>
                {lightboxUrl && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
                        onClick={() => setLightboxUrl(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ type: "spring", damping: 25 }}
                            className="relative max-w-3xl max-h-[85vh]"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img src={lightboxUrl} alt="Generated" className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl" />
                            <button
                                onClick={() => setLightboxUrl(null)}
                                className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white text-black flex items-center justify-center shadow-lg hover:bg-slate-100 transition-colors"
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M18 6L6 18M6 6l12 12" /></svg>
                            </button>
                            <a
                                href={lightboxUrl}
                                download="devforge-generated-image.png"
                                onClick={(e) => e.stopPropagation()}
                                className="absolute bottom-4 left-1/2 -translate-x-1/2 px-5 py-2.5 rounded-full bg-white text-black text-sm font-semibold shadow-lg hover:bg-slate-100 transition-colors flex items-center gap-2"
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                                Download
                            </a>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    );
}
