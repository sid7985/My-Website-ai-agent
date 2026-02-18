"use client";
import Link from "next/link";

interface InvertButtonProps {
    children: React.ReactNode;
    href?: string;
    onClick?: () => void;
    variant?: "primary" | "outline";
    size?: "sm" | "md" | "lg";
    className?: string;
}

export function InvertButton({
    children,
    href,
    onClick,
    variant = "primary",
    size = "md",
    className = "",
}: InvertButtonProps) {
    const sizeClasses = {
        sm: "px-4 py-2 text-xs",
        md: "px-8 py-3 text-sm",
        lg: "px-10 py-4 text-base",
    };

    const variantClasses = {
        primary: `bg-black text-white hover:bg-white hover:text-black border border-black`,
        outline: `bg-transparent text-black hover:bg-black hover:text-white border border-slate-200 hover:border-black`,
    };

    const cls = `
    inline-flex items-center justify-center gap-2 font-semibold
    uppercase tracking-[0.12em] cursor-pointer select-none
    transition-all duration-0 rounded-full
    ${sizeClasses[size]}
    ${variantClasses[variant]}
    ${className}
  `.trim();

    if (href) {
        return (
            <Link href={href} className={cls}>
                {children}
            </Link>
        );
    }

    return (
        <button onClick={onClick} className={cls}>
            {children}
        </button>
    );
}
