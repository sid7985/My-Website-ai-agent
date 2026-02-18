"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";

const plans = [
    {
        name: "Starter",
        price: { monthly: 0, yearly: 0 },
        description: "Perfect for trying DevForge AI",
        cta: "Get Started Free",
        features: [
            "1 build per month",
            "Basic tech stacks",
            "ZIP download",
            "Community support",
            "Standard agents",
        ],
        highlighted: false,
    },
    {
        name: "Pro",
        price: { monthly: 29, yearly: 24 },
        description: "For serious builders and freelancers",
        cta: "Go Pro",
        features: [
            "10 builds per month",
            "All tech stacks",
            "GitHub push + Live preview",
            "Priority support",
            "Advanced agents + revisions",
            "Custom API credentials",
        ],
        highlighted: true,
    },
    {
        name: "Agency",
        price: { monthly: 99, yearly: 79 },
        description: "For teams and agencies at scale",
        cta: "Contact Sales",
        features: [
            "Unlimited builds",
            "All tech stacks + custom",
            "White-label delivery",
            "Dedicated support",
            "Team collaboration",
            "SLA guarantee",
            "Custom agent training",
        ],
        highlighted: false,
    },
];

export default function PricingPage() {
    const [isYearly, setIsYearly] = useState(false);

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
                    Choose Your Forge Power
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.06 }}
                    className="text-lg text-slate-500 mb-10"
                >
                    Scale your builds. Scale your business.
                </motion.p>

                {/* Toggle */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.12 }}
                    className="flex items-center justify-center gap-4 mb-16"
                >
                    <span className={`text-sm font-medium ${!isYearly ? "text-black" : "text-slate-400"}`}>Monthly</span>
                    <button
                        onClick={() => setIsYearly(!isYearly)}
                        className="relative w-12 h-6 rounded-full bg-slate-200 transition-colors cursor-pointer"
                        style={{ backgroundColor: isYearly ? "#000" : "#e2e8f0" }}
                    >
                        <div
                            className="absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-200"
                            style={{ left: isYearly ? "28px" : "4px" }}
                        />
                    </button>
                    <span className={`text-sm font-medium ${isYearly ? "text-black" : "text-slate-400"}`}>
                        Yearly <span className="text-green-600 text-xs font-semibold">Save 20%</span>
                    </span>
                </motion.div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {plans.map((plan, i) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: i * 0.06 }}
                            className={`relative flex flex-col p-8 rounded-2xl border transition-all duration-300 ${plan.highlighted
                                    ? "bg-black text-white border-black shadow-2xl shadow-black/20 scale-105"
                                    : "bg-white border-slate-200 hover:border-slate-300 hover:shadow-lg"
                                }`}
                        >
                            {plan.highlighted && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-white text-black text-xs font-bold uppercase tracking-wider">
                                    Most Popular
                                </div>
                            )}

                            <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                            <p className={`text-sm mb-6 ${plan.highlighted ? "text-slate-400" : "text-slate-500"}`}>{plan.description}</p>

                            <div className="flex items-baseline gap-1 mb-6">
                                <span className="text-4xl font-bold">
                                    ${isYearly ? plan.price.yearly : plan.price.monthly}
                                </span>
                                <span className={`text-sm ${plan.highlighted ? "text-slate-400" : "text-slate-500"}`}>/month</span>
                            </div>

                            <Link
                                href="/platform"
                                className={`w-full py-3 rounded-full text-sm font-semibold text-center transition-all duration-200 ${plan.highlighted
                                        ? "bg-white text-black hover:bg-slate-100"
                                        : "bg-black text-white hover:bg-slate-800"
                                    }`}
                            >
                                {plan.cta}
                            </Link>

                            <div className={`mt-8 pt-6 border-t ${plan.highlighted ? "border-white/10" : "border-slate-100"}`}>
                                <ul className="space-y-3 text-left">
                                    {plan.features.map((f) => (
                                        <li key={f} className={`flex items-center gap-3 text-sm ${plan.highlighted ? "text-slate-300" : "text-slate-600"}`}>
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={plan.highlighted ? "#4ade80" : "#000"} strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg>
                                            {f}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Trust */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-16 text-sm text-slate-400"
                >
                    Trusted by 2,400+ developers worldwide · 14-day money-back guarantee
                </motion.p>
            </section>
        </main>
    );
}
