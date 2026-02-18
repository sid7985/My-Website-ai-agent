"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoginPage() {
    const [isLampOn, setIsLampOn] = useState(false);
    const [isPulling, setIsPulling] = useState(false);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const toggleLamp = () => {
        setIsPulling(true);
        setTimeout(() => {
            setIsLampOn((prev) => !prev);
            setIsPulling(false);
        }, 200);
    };

    return (
        <div
            className="min-h-screen flex overflow-hidden relative"
            style={{
                background: isLampOn
                    ? "linear-gradient(135deg, #1a2a1a 0%, #0d1a0d 50%, #1a1b1e 100%)"
                    : "#1a1b1e",
                transition: "background 0.8s ease",
            }}
        >
            {/* Ambient glow when lamp is on */}
            <AnimatePresence>
                {isLampOn && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background: "radial-gradient(ellipse at 75% 40%, rgba(134, 239, 172, 0.08) 0%, transparent 60%)",
                        }}
                    />
                )}
            </AnimatePresence>

            {/* Left Side — Login Form */}
            <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-24 z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="max-w-md w-full"
                >
                    <h1
                        className="text-5xl md:text-7xl font-bold mb-12 leading-tight"
                        style={{
                            color: isLampOn ? "#86efac" : "#4ade80",
                            textShadow: isLampOn ? "0 0 40px rgba(134, 239, 172, 0.3)" : "none",
                            transition: "all 0.6s ease",
                        }}
                    >
                        Welcome
                        <br />
                        Back
                    </h1>

                    <div className="space-y-5">
                        {/* Username */}
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full px-6 py-4 rounded-full bg-transparent text-base outline-none transition-all duration-600"
                                style={{
                                    border: `2px solid ${isLampOn ? "rgba(134, 239, 172, 0.6)" : "rgba(74, 222, 128, 0.3)"}`,
                                    color: isLampOn ? "#86efac" : "#6ee7b7",
                                    backgroundColor: isLampOn ? "rgba(134, 239, 172, 0.08)" : "transparent",
                                    boxShadow: isLampOn ? "0 0 20px rgba(134, 239, 172, 0.1), inset 0 0 20px rgba(134, 239, 172, 0.05)" : "none",
                                }}
                            />
                        </div>

                        {/* Password */}
                        <div className="relative">
                            <input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-6 py-4 rounded-full bg-transparent text-base outline-none transition-all duration-600"
                                style={{
                                    border: `2px solid ${isLampOn ? "rgba(134, 239, 172, 0.6)" : "rgba(74, 222, 128, 0.3)"}`,
                                    color: isLampOn ? "#86efac" : "#6ee7b7",
                                    backgroundColor: isLampOn ? "rgba(134, 239, 172, 0.08)" : "transparent",
                                    boxShadow: isLampOn ? "0 0 20px rgba(134, 239, 172, 0.1), inset 0 0 20px rgba(134, 239, 172, 0.05)" : "none",
                                }}
                            />
                        </div>

                        {/* Login Button */}
                        <div className="pt-2">
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className="px-10 py-3.5 rounded-full font-semibold text-base transition-all duration-300 cursor-pointer"
                                style={{
                                    backgroundColor: isLampOn ? "#86efac" : "#4ade80",
                                    color: "#0d1a0d",
                                    boxShadow: isLampOn ? "0 0 30px rgba(134, 239, 172, 0.4)" : "0 4px 12px rgba(74, 222, 128, 0.2)",
                                }}
                                onClick={() => window.location.href = "/"}
                            >
                                Login
                            </motion.button>
                        </div>
                    </div>

                    <p
                        className="mt-8 text-sm transition-colors duration-600"
                        style={{ color: isLampOn ? "rgba(134, 239, 172, 0.5)" : "rgba(74, 222, 128, 0.3)" }}
                    >
                        Don&apos;t have an account?{" "}
                        <span className="underline cursor-pointer hover:text-green-300">Sign up</span>
                    </p>
                </motion.div>
            </div>

            {/* Right Side — Animated Lamp */}
            <div className="flex-1 hidden md:flex items-start justify-center relative pt-0">
                <div className="relative w-full h-full flex flex-col items-center">

                    {/* Lamp cord */}
                    <div
                        className="w-0.5 transition-all duration-500"
                        style={{
                            height: "120px",
                            background: isLampOn
                                ? "linear-gradient(to bottom, #4ade80, #86efac)"
                                : "linear-gradient(to bottom, #4ade8060, #4ade8040)",
                            boxShadow: isLampOn ? "0 0 8px rgba(134, 239, 172, 0.4)" : "none",
                        }}
                    />

                    {/* Lamp body */}
                    <div className="relative">
                        {/* Lamp dome */}
                        <div
                            className="relative transition-all duration-500"
                            style={{
                                width: "220px",
                                height: "120px",
                                borderRadius: "110px 110px 10px 10px",
                                background: isLampOn
                                    ? "linear-gradient(135deg, #86efac 0%, #4ade80 50%, #22c55e 100%)"
                                    : "linear-gradient(135deg, #6ee7b7 0%, #4ade80 50%, #16a34a 100%)",
                                boxShadow: isLampOn
                                    ? "0 0 60px rgba(134, 239, 172, 0.5), 0 0 120px rgba(134, 239, 172, 0.2), inset 0 -10px 30px rgba(0,0,0,0.1)"
                                    : "inset 0 -10px 30px rgba(0,0,0,0.2)",
                            }}
                        >
                            {/* Shine spots */}
                            <div
                                className="absolute top-4 right-12 w-8 h-3 rounded-full transition-opacity duration-500"
                                style={{
                                    background: "rgba(255,255,255,0.5)",
                                    opacity: isLampOn ? 0.7 : 0.3,
                                }}
                            />
                            <div
                                className="absolute top-8 right-8 w-4 h-2 rounded-full transition-opacity duration-500"
                                style={{
                                    background: "rgba(255,255,255,0.3)",
                                    opacity: isLampOn ? 0.6 : 0.2,
                                }}
                            />

                            {/* Face */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/4 flex items-center gap-6">
                                {/* Left eye */}
                                <div
                                    className="w-4 h-5 rounded-full transition-colors duration-500"
                                    style={{ backgroundColor: isLampOn ? "#0d1a0d" : "#1a2a1a" }}
                                />
                                {/* Right eye */}
                                <div
                                    className="w-4 h-5 rounded-full transition-colors duration-500"
                                    style={{ backgroundColor: isLampOn ? "#0d1a0d" : "#1a2a1a" }}
                                />
                            </div>
                            {/* Smile */}
                            <div className="absolute top-[65%] left-1/2 -translate-x-1/2">
                                <svg width="24" height="12" viewBox="0 0 24 12">
                                    <path
                                        d="M4 2 Q12 12 20 2"
                                        fill="none"
                                        stroke={isLampOn ? "#0d1a0d" : "#1a2a1a"}
                                        strokeWidth="2.5"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </div>

                            {/* Lamp rim */}
                            <div
                                className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-2 rounded-full transition-colors duration-500"
                                style={{
                                    width: "240px",
                                    background: isLampOn ? "#a7f3d0" : "#6ee7b7",
                                }}
                            />
                        </div>

                        {/* Pull cord and switch */}
                        <div className="flex flex-col items-center">
                            <div
                                className="w-px transition-all duration-300"
                                style={{
                                    height: isPulling ? "50px" : "30px",
                                    background: isLampOn ? "#a7f3d0" : "#6ee7b790",
                                }}
                            />
                            <motion.div
                                className="cursor-pointer select-none"
                                onClick={toggleLamp}
                                whileHover={{ scale: 1.2 }}
                                whileTap={{ y: 15 }}
                                animate={{ y: isPulling ? 15 : 0 }}
                            >
                                <div
                                    className="w-5 h-5 rounded-full transition-all duration-500"
                                    style={{
                                        background: isLampOn
                                            ? "linear-gradient(135deg, #86efac, #4ade80)"
                                            : "linear-gradient(135deg, #4ade8080, #22c55e80)",
                                        boxShadow: isLampOn ? "0 0 15px rgba(134, 239, 172, 0.5)" : "none",
                                    }}
                                />
                            </motion.div>
                        </div>

                        {/* Light cone */}
                        <AnimatePresence>
                            {isLampOn && (
                                <motion.div
                                    initial={{ opacity: 0, scaleY: 0 }}
                                    animate={{ opacity: 1, scaleY: 1 }}
                                    exit={{ opacity: 0, scaleY: 0 }}
                                    transition={{ duration: 0.6, ease: "easeOut" }}
                                    className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
                                    style={{
                                        top: "120px",
                                        width: "0",
                                        height: "0",
                                        borderLeft: "160px solid transparent",
                                        borderRight: "160px solid transparent",
                                        borderTop: "400px solid rgba(134, 239, 172, 0.06)",
                                        transformOrigin: "top center",
                                        filter: "blur(20px)",
                                    }}
                                />
                            )}
                        </AnimatePresence>

                        {/* Ground glow */}
                        <AnimatePresence>
                            {isLampOn && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.8 }}
                                    className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
                                    style={{
                                        top: "450px",
                                        width: "300px",
                                        height: "40px",
                                        borderRadius: "50%",
                                        background: "radial-gradient(ellipse, rgba(134, 239, 172, 0.15) 0%, transparent 70%)",
                                    }}
                                />
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Click hint */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isLampOn ? 0 : 0.5 }}
                    className="absolute bottom-12 text-green-400/50 text-xs tracking-widest uppercase"
                >
                    Click the lamp switch ↑
                </motion.div>
            </div>
        </div>
    );
}
