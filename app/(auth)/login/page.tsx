"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";

export default function Login() {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail]               = useState("");
    const [password, setPassword]         = useState("");
    const [error, setError]               = useState("");
    const [loading, setLoading]           = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (!email.trim() || !password) {
            setError("Please enter your email and password.");
            return;
        }

        setLoading(true);
        const supabase = createClient();

        const { error } = await supabase.auth.signInWithPassword({
            email: email.trim(),
            password,
        });

        if (error) {
            setError(error.message);
            setLoading(false);
            return;
        }

        router.push("/dashboard");
    };

    return (
        <main className="min-h-screen bg-klare-navy flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-md">

                {/* Logo */}
                <div className="flex items-center gap-2 mb-8">
                    <div className="w-9 h-9 rounded-xl bg-klare-purple flex items-center justify-center">
                        <Image src="/maliiq-icon.png" alt="Klare" width={20} height={20} />
                    </div>
                    <span className="text-klare-white text-lg font-medium tracking-tight">
                        Klar<span className="text-klare-amber">e</span>
                    </span>
                </div>

                {/* Card */}
                <div className="bg-[#13102A] border border-white/8 rounded-2xl p-8">

                    <h1 className="text-klare-white text-2xl font-medium mb-1">
                        Welcome back
                    </h1>
                    <p className="text-[#6B6890] text-sm mb-6">
                        Don&apos;t have an account?{" "}
                        <Link href="/register" className="text-klare-amber hover:opacity-80 transition-opacity">
                            Sign up
                        </Link>
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4" noValidate>

                        {/* Email */}
                        <div>
                            <label className="block text-[11px] font-medium text-[#9896B8] uppercase tracking-wider mb-1.5">
                                Email address
                            </label>
                            <input
                                type="email"
                                placeholder="e.g. john@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-klare-navy border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-klare-white placeholder:text-[#3C3A5C] focus:outline-none focus:border-klare-amber transition-colors"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <label className="block text-[11px] font-medium text-[#9896B8] uppercase tracking-wider">
                                    Password
                                </label>
                                <Link href="/forgot-password" className="text-[11px] text-[#6B6890] hover:text-klare-amber transition-colors">
                                    Forgot password?
                                </Link>
                            </div>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-klare-navy border border-white/10 rounded-xl px-3.5 py-2.5 pr-10 text-sm text-klare-white placeholder:text-[#3C3A5C] focus:outline-none focus:border-klare-amber transition-colors"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B6890] hover:text-[#9896B8] transition-colors"
                                >
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                        {showPassword ? (
                                            <path d="M2 8s2.5-5 6-5 6 5 6 5-2.5 5-6 5-6-5-6-5z M8 10a2 2 0 100-4 2 2 0 000 4z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                                        ) : (
                                            <path d="M2 2l12 12M6.5 6.6A2 2 0 0010 9.5M4.3 4.4C3 5.3 2 6.8 2 8s2.5 5 6 5c1.3 0 2.5-.4 3.5-1M7 3.1C7.3 3 7.7 3 8 3c3.5 0 6 4 6 5 0 .6-.5 1.5-1.3 2.4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                                        )}
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {error && (
                            <p className="text-[12px] text-[#F09595] text-center">{error}</p>
                        )}

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-klare-amber text-[#2A1800] rounded-xl py-3 text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
                        >
                            {loading ? "Signing in..." : "Sign in"}
                        </button>

                        {/* Divider */}
                        <div className="flex items-center gap-3">
                            <div className="flex-1 h-px bg-white/7" />
                            <span className="text-[11px] text-[#3C3A5C]">or continue with</span>
                            <div className="flex-1 h-px bg-white/7" />
                        </div>

                        {/* Google — disabled until OAuth is configured */}
                        <button
                            type="button"
                            disabled
                            className="w-full bg-transparent border border-white/10 rounded-xl py-2.5 text-sm text-[#9896B8] flex items-center justify-center gap-2 opacity-40 cursor-not-allowed"
                        >
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M15.5 8.18c0-.57-.05-1.12-.14-1.64H8v3.1h4.2a3.6 3.6 0 01-1.56 2.36v1.96h2.52C14.67 12.55 15.5 10.54 15.5 8.18z" fill="#4285F4"/>
                                <path d="M8 16c2.1 0 3.87-.7 5.16-1.89l-2.52-1.96c-.7.47-1.6.75-2.64.75-2.03 0-3.75-1.37-4.36-3.21H1.04v2.02A8 8 0 008 16z" fill="#34A853"/>
                                <path d="M3.64 9.69A4.8 4.8 0 013.39 8c0-.59.1-1.16.25-1.69V4.29H1.04A8 8 0 000 8c0 1.29.31 2.51.86 3.59l2.78-1.9z" fill="#FBBC05"/>
                                <path d="M8 3.18c1.14 0 2.17.39 2.97 1.16l2.23-2.23C11.87.79 10.1 0 8 0A8 8 0 001.04 4.29l2.6 2.02C4.25 4.55 5.97 3.18 8 3.18z" fill="#EA4335"/>
                            </svg>
                            Continue with Google
                        </button>

                    </form>
                </div>

                {/* Security note */}
                <div className="flex items-center gap-2 mt-4 px-2">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M7 1.5L2 4v4c0 2.5 2 4.2 5 4.5C10 12.2 12 10.5 12 8V4L7 1.5z" stroke="#6B6890" strokeWidth="1.1" strokeLinejoin="round"/>
                    </svg>
                    <p className="text-[11px] text-[#6B6890]">
                        Your data is encrypted and never sold
                    </p>
                </div>

            </div>
        </main>
    );
}
