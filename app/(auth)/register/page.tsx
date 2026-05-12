"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export default function Register() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [agreed, setAgreed] = useState(false);
    const [password, setPassword] = useState("");

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName]   = useState("");
    const [phone, setPhone]         = useState("");
    const [email, setEmail]         = useState("");

    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
    const [submitError, setSubmitError] = useState("");
    const [loading, setLoading]         = useState(false);

    const getStrength = () => {
        if (password.length === 0) return 0;
        if (password.length < 6)  return 1;
        if (password.length < 10) return 2;
        return 3;
    };

    const strengthLabels = ["", "Weak", "Medium", "Strong"];
    const strengthColors = ["", "#F09595", "#FAC775", "#5DCAA5"];
    const strength = getStrength();

    const validate = (): Record<string, string> => {
        const e: Record<string, string> = {};
        const nameRegex = /^[a-zA-Z\s\-']+$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        // Kenyan numbers: +254 followed by 7XX or 1XX then 8 more digits
        const phoneRegex = /^\+254[17]\d{8}$/;

        if (!firstName.trim())
            e.firstName = "First name is required";
        else if (!nameRegex.test(firstName.trim()))
            e.firstName = "First name can only contain letters";
        else if (firstName.trim().length < 2)
            e.firstName = "Must be at least 2 characters";

        if (!lastName.trim())
            e.lastName = "Last name is required";
        else if (!nameRegex.test(lastName.trim()))
            e.lastName = "Last name can only contain letters";
        else if (lastName.trim().length < 2)
            e.lastName = "Must be at least 2 characters";

        if (!phone.trim())
            e.phone = "Phone number is required";
        else if (!phoneRegex.test(phone.trim()))
            e.phone = "Use format +254712345678 (13 digits total)";

        if (!email.trim())
            e.email = "Email is required";
        else if (!emailRegex.test(email.trim()))
            e.email = "Enter a valid email address";

        if (!password)
            e.password = "Password is required";
        else if (password.length < 8)
            e.password = "Must be at least 8 characters";
        else if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password))
            e.password = "Must include at least one letter and one number";

        return e;
    };

    const clearError = (field: string) =>
        setFieldErrors(prev => {
            const next = { ...prev };
            delete next[field];
            return next;
        });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitError("");

        const errors = validate();
        if (Object.keys(errors).length > 0) {
            setFieldErrors(errors);
            return;
        }

        setLoading(true);
        const supabase = createClient();

        const { error } = await supabase.auth.signUp({
            email: email.trim(),
            password,
            options: {
                data: {
                    first_name: firstName.trim(),
                    last_name:  lastName.trim(),
                    phone:      phone.trim(),
                },
            },
        });

        if (error) {
            setSubmitError(error.message);
            setLoading(false);
            return;
        }

        router.push("/login");
    };

    const inputClass = (field: string) =>
        `w-full bg-klare-navy border rounded-xl px-3.5 py-2.5 text-sm text-klare-white placeholder:text-[#3C3A5C] focus:outline-none transition-colors ${
            fieldErrors[field]
                ? "border-[#F09595]/60 focus:border-[#F09595]"
                : "border-white/10 focus:border-klare-amber"
        }`;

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
                        Create your account
                    </h1>
                    <p className="text-[#6B6890] text-sm mb-6">
                        Already have one?{" "}
                        <Link href="/login" className="text-klare-amber hover:opacity-80 transition-opacity">
                            Sign in
                        </Link>
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4" noValidate>

                        {/* Name row */}
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-[11px] font-medium text-[#9896B8] uppercase tracking-wider mb-1.5">
                                    First name
                                </label>
                                <input
                                    type="text"
                                    placeholder="e.g. John"
                                    value={firstName}
                                    onChange={(e) => { setFirstName(e.target.value); clearError("firstName"); }}
                                    className={inputClass("firstName")}
                                />
                                {fieldErrors.firstName && (
                                    <p className="text-[11px] text-[#F09595] mt-1">{fieldErrors.firstName}</p>
                                )}
                            </div>
                            <div>
                                <label className="block text-[11px] font-medium text-[#9896B8] uppercase tracking-wider mb-1.5">
                                    Last name
                                </label>
                                <input
                                    type="text"
                                    placeholder="e.g. Doe"
                                    value={lastName}
                                    onChange={(e) => { setLastName(e.target.value); clearError("lastName"); }}
                                    className={inputClass("lastName")}
                                />
                                {fieldErrors.lastName && (
                                    <p className="text-[11px] text-[#F09595] mt-1">{fieldErrors.lastName}</p>
                                )}
                            </div>
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="block text-[11px] font-medium text-[#9896B8] uppercase tracking-wider mb-1.5">
                                Phone number
                            </label>
                            <input
                                type="tel"
                                placeholder="+254712345678"
                                value={phone}
                                onChange={(e) => { setPhone(e.target.value); clearError("phone"); }}
                                className={inputClass("phone")}
                            />
                            {fieldErrors.phone ? (
                                <p className="text-[11px] text-[#F09595] mt-1">{fieldErrors.phone}</p>
                            ) : (
                                <p className="text-[11px] text-[#6B6890] mt-1">
                                    Used for M-Pesa sync and account recovery
                                </p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-[11px] font-medium text-[#9896B8] uppercase tracking-wider mb-1.5">
                                Email address
                            </label>
                            <input
                                type="email"
                                placeholder="e.g. john@example.com"
                                value={email}
                                onChange={(e) => { setEmail(e.target.value); clearError("email"); }}
                                className={inputClass("email")}
                            />
                            {fieldErrors.email && (
                                <p className="text-[11px] text-[#F09595] mt-1">{fieldErrors.email}</p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-[11px] font-medium text-[#9896B8] uppercase tracking-wider mb-1.5">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Min. 8 characters"
                                    value={password}
                                    onChange={(e) => { setPassword(e.target.value); clearError("password"); }}
                                    className={`${inputClass("password")} pr-10`}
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
                            {fieldErrors.password ? (
                                <p className="text-[11px] text-[#F09595] mt-1">{fieldErrors.password}</p>
                            ) : (
                                password.length > 0 && (
                                    <div className="mt-2">
                                        <div className="flex gap-1">
                                            {[1, 2, 3, 4].map((i) => (
                                                <div
                                                    key={i}
                                                    className="flex-1 h-1 rounded-full transition-colors"
                                                    style={{
                                                        background: i <= strength ? strengthColors[strength] : "rgba(255,255,255,0.08)",
                                                    }}
                                                />
                                            ))}
                                        </div>
                                        <p className="text-[11px] mt-1" style={{ color: strengthColors[strength] }}>
                                            {strengthLabels[strength]}
                                        </p>
                                    </div>
                                )
                            )}
                        </div>

                        {/* Terms */}
                        <div className="flex items-start gap-2.5">
                            <button
                                type="button"
                                onClick={() => setAgreed(!agreed)}
                                className="w-4 h-4 rounded flex-shrink-0 mt-0.5 flex items-center justify-center border transition-colors"
                                style={{
                                    background: agreed ? "#FAC775" : "#0D0B1A",
                                    borderColor: agreed ? "#FAC775" : "rgba(255,255,255,0.15)",
                                }}
                            >
                                {agreed && (
                                    <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                                        <path d="M1.5 4.5l2 2 4-4" stroke="#2A1800" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                )}
                            </button>
                            <p className="text-[12px] text-[#6B6890] leading-relaxed">
                                I agree to the{" "}
                                <Link href="/terms" className="text-[#9896B8] hover:text-klare-amber transition-colors">
                                    Terms of Service
                                </Link>{" "}
                                and{" "}
                                <Link href="/privacy" className="text-[#9896B8] hover:text-klare-amber transition-colors">
                                    Privacy Policy
                                </Link>
                            </p>
                        </div>

                        {/* Divider */}
                        <div className="flex items-center gap-3">
                            <div className="flex-1 h-px bg-white/7" />
                            <span className="text-[11px] text-[#3C3A5C]">or continue with</span>
                            <div className="flex-1 h-px bg-white/7" />
                        </div>

                        {/* Google */}
                        <button
                            type="button"
                            className="w-full bg-transparent border border-white/10 rounded-xl py-2.5 text-sm text-[#9896B8] flex items-center justify-center gap-2 hover:border-white/20 transition-colors"
                        >
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M15.5 8.18c0-.57-.05-1.12-.14-1.64H8v3.1h4.2a3.6 3.6 0 01-1.56 2.36v1.96h2.52C14.67 12.55 15.5 10.54 15.5 8.18z" fill="#4285F4"/>
                                <path d="M8 16c2.1 0 3.87-.7 5.16-1.89l-2.52-1.96c-.7.47-1.6.75-2.64.75-2.03 0-3.75-1.37-4.36-3.21H1.04v2.02A8 8 0 008 16z" fill="#34A853"/>
                                <path d="M3.64 9.69A4.8 4.8 0 013.39 8c0-.59.1-1.16.25-1.69V4.29H1.04A8 8 0 000 8c0 1.29.31 2.51.86 3.59l2.78-1.9z" fill="#FBBC05"/>
                                <path d="M8 3.18c1.14 0 2.17.39 2.97 1.16l2.23-2.23C11.87.79 10.1 0 8 0A8 8 0 001.04 4.29l2.6 2.02C4.25 4.55 5.97 3.18 8 3.18z" fill="#EA4335"/>
                            </svg>
                            Continue with Google
                        </button>

                        {submitError && (
                            <p className="text-[12px] text-[#F09595] text-center pb-1">
                                {submitError}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={!agreed || loading}
                            className="w-full bg-klare-amber text-[#2A1800] rounded-xl py-3 text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
                        >
                            {loading ? "Creating account..." : "Create account"}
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
