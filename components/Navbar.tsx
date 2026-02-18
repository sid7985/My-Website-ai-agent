"use client";
import Link from "next/link";

interface NavbarProps {
    variant?: "landing" | "app";
    currentStep?: number;
    totalSteps?: number;
    stepLabel?: string;
    showProgress?: boolean;
    progressPercent?: number;
}

export function Navbar({
    variant = "landing",
    currentStep,
    totalSteps = 7,
    stepLabel,
    showProgress,
    progressPercent,
}: NavbarProps) {
    if (variant === "app") {
        return (
            <nav className="w-full px-6 py-4 lg:px-12 flex items-center justify-between border-b border-slate-100 sticky top-0 z-50 bg-white/80 backdrop-blur-md">
                <Link href="/" className="flex items-center gap-3">
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                        <path d="M8 8C8 8 12 4 16 8C20 12 24 8 24 8" stroke="black" strokeWidth="3" strokeLinecap="round" />
                        <path d="M8 16C8 16 12 12 16 16C20 20 24 16 24 16" stroke="black" strokeWidth="3" strokeLinecap="round" />
                        <path d="M8 24C8 24 12 20 16 24C20 28 24 24 24 24" stroke="black" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                    <span className="text-xl font-bold tracking-tight text-black">DevForge AI</span>
                </Link>

                {showProgress && currentStep && (
                    <div className="hidden md:flex items-center gap-4 flex-1 max-w-md mx-8">
                        <span className="text-xs font-semibold uppercase tracking-widest text-slate-500 whitespace-nowrap">
                            Step {currentStep} of {totalSteps}{stepLabel ? `: ${stepLabel}` : ""}
                        </span>
                        <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-black rounded-full transition-all duration-500"
                                style={{ width: `${((currentStep) / totalSteps) * 100}%` }}
                            />
                        </div>
                        {progressPercent !== undefined && (
                            <span className="text-xs text-slate-400">{progressPercent}%</span>
                        )}
                    </div>
                )}

                <div className="flex items-center gap-4">
                    <Link href="/dashboard" className="text-sm font-medium text-slate-600 hover:text-black transition-colors">Dashboard</Link>
                    <Link href="/dashboard" className="text-sm font-medium text-slate-600 hover:text-black transition-colors">Projects</Link>
                    <Link href="/pricing" className="text-sm font-medium text-slate-600 hover:text-black transition-colors">Settings</Link>
                    <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                        </svg>
                    </div>
                </div>
            </nav>
        );
    }

    return (
        <nav className="w-full px-6 py-4 lg:px-12 flex items-center justify-between border-b border-slate-100 sticky top-0 z-50 bg-white/80 backdrop-blur-md">
            <Link href="/" className="flex items-center gap-3">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <rect width="28" height="28" x="2" y="2" rx="6" stroke="black" strokeWidth="2" />
                    <path d="M10 11h4l4 10h-4l-4-10z" fill="black" />
                    <path d="M18 11h4l-4 10h-4l4-10z" fill="black" />
                </svg>
                <span className="text-xl font-bold tracking-tight text-black">DevForge AI</span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
                <Link href="/how-it-works" className="text-sm font-medium text-slate-600 hover:text-black transition-colors">Features</Link>
                <Link href="/pricing" className="text-sm font-medium text-slate-600 hover:text-black transition-colors">Pricing</Link>
                <Link href="/how-it-works" className="text-sm font-medium text-slate-600 hover:text-black transition-colors">Docs</Link>
            </div>

            <div className="flex items-center gap-4">
                <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-black transition-colors">Log in</Link>
                <Link
                    href="/platform"
                    className="px-6 py-2 rounded-full bg-black text-white text-sm font-semibold hover:bg-slate-800 transition-all duration-200"
                >
                    Start Building
                </Link>
            </div>
        </nav>
    );
}
