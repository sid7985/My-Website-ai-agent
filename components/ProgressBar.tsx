"use client";
import { motion } from "framer-motion";

interface ProgressBarProps {
    progress: number;
    showLabel?: boolean;
    variant?: "thin" | "thick";
    color?: string;
}

export function ProgressBar({
    progress,
    showLabel = true,
    variant = "thin",
    color = "bg-black",
}: ProgressBarProps) {
    const height = variant === "thin" ? "h-1" : "h-6";

    return (
        <div className="w-full flex items-center gap-4">
            <div className={`flex-1 ${height} bg-slate-100 rounded-full overflow-hidden`}>
                <motion.div
                    className={`h-full ${color} rounded-full`}
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(progress, 100)}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                />
            </div>
            {showLabel && (
                <span className="text-sm font-semibold text-slate-600 tabular-nums min-w-[3ch]">
                    {Math.round(progress)}%
                </span>
            )}
        </div>
    );
}
