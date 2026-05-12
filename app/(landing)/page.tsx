"use client";

import React, { useState } from 'react'
import {Orbs} from "@/components/ui/orbs";
import {Counter} from "@/components/ui/counter";
import {FeatureCard} from "@/components/ui/feature-card";

const navLinks = [
    { href: "#home",      label: "Home" },
    { href: "#features",  label: "Features" },
    { href: "#tax",       label: "Tax" },
    { href: "#whoitsfor", label: "Why" },
    { href: "#contact",   label: "Contact" },
];

export default function Landing ()  {
    const [menuOpen, setMenuOpen] = useState(false);
    const closeMenu = () => setMenuOpen(false);

    return (
        <div>
            <Orbs/>
            <nav className="sticky top-0 z-50 backdrop-blur-md bg-[#1a1a2e]/80 border-b border-klare-border/40">
                {/* Main bar */}
                <div className="flex items-center justify-between px-4 py-2">
                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <img src="/maliiq-icon.png" alt="logo" className="w-9 h-9" />
                        <h1 style={{ color: "#EAE8F5", fontSize:"18px", fontFamily:"'DM Sans', system-ui, sans-serif", margin:0 }}>
                            Klar<span style={{ color: "#FAC775" }}>e</span>
                        </h1>
                    </div>

                    {/* Desktop links */}
                    <ul className="hidden md:flex gap-6 list-none m-0 p-0">
                        {navLinks.map(l => (
                            <li key={l.href}>
                                <a href={l.href} className="text-klare-white hover:text-klare-amber transition-colors text-sm">{l.label}</a>
                            </li>
                        ))}
                    </ul>

                    {/* Desktop auth */}
                    <div className="hidden md:flex gap-3">
                        <button onClick={() => window.location.href = "/login"} className="text-klare-white border border-klare-white/20 rounded-lg px-4 py-2 text-sm hover:border-klare-white/50 transition-colors">
                            Sign in
                        </button>
                        <button onClick={() => window.location.href = "/register"} className="bg-klare-amber text-klare-navy rounded-lg px-4 py-2 text-sm font-semibold hover:opacity-90 transition-opacity">
                            Register
                        </button>
                    </div>

                    {/* Hamburger */}
                    <button
                        className="md:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5"
                        onClick={() => setMenuOpen(o => !o)}
                        aria-label="Toggle menu"
                    >
                        <span className={`block h-0.5 w-6 bg-klare-white rounded transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
                        <span className={`block h-0.5 w-6 bg-klare-white rounded transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
                        <span className={`block h-0.5 w-6 bg-klare-white rounded transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
                    </button>
                </div>

                {/* Mobile drawer */}
                <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-96 border-t border-klare-border/40" : "max-h-0"}`}>
                    <div className="flex flex-col px-4 py-4 gap-1">
                        {navLinks.map(l => (
                            <a key={l.href} href={l.href} onClick={closeMenu}
                               className="text-klare-white/80 hover:text-klare-amber transition-colors py-2.5 text-sm border-b border-klare-border/30 last:border-0">
                                {l.label}
                            </a>
                        ))}
                        <div className="flex gap-3 pt-4">
                            <button onClick={() => window.location.href = "/login"} className="flex-1 text-klare-white border border-klare-white/20 rounded-lg px-4 py-2.5 text-sm hover:border-klare-white/50 transition-colors">
                                Sign in
                            </button>
                            <button onClick={() => window.location.href = "/register"} className="flex-1 bg-klare-amber text-klare-navy rounded-lg px-4 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity">
                                Register
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-28 pb-20 max-w-4xl mx-auto" id="home">
                <h1 className="font-bold text-klare-white leading-tight mb-6" style={{fontSize:"clamp(42px,7vw,88px)"}}>
                    Financial intelligence<br />
                    for every <span className="text-klare-amber">Kenyan.</span>
                </h1>
                <p className="text-klare-white/70 max-w-2xl leading-relaxed mb-10" style={{fontSize:"clamp(16px,2vw,20px)"}}>
                    Track your spending, grow your wealth, and file your KRA taxes confidently — all in one app that actually understands M-Pesa, SACCOs, and the Kenyan tax system.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                    <button onClick={() => window.location.href = "/register"} className="bg-klare-amber text-klare-navy font-semibold rounded-xl px-8 py-3 text-base hover:opacity-90 transition-opacity">
                        Start for free
                    </button>
                    <button onClick={() => window.location.href = "#features"} className="text-klare-white border border-klare-white/20 rounded-xl px-8 py-3 text-base hover:border-klare-white/50 transition-colors">
                        See how it works
                    </button>
                </div>
            </section>

            {/* Phone mockup */}
            <div className="hero-mockup">
              <div className="mockup-phone">
                <div className="mockup-notch" />
                <div className="mockup-body">
                  <p className="mockup-greeting">Good morning,</p>
                  <p className="mockup-name">Amara 👋</p>
                  <div className="mockup-balance-card">
                    <p className="mockup-balance-label">Available to spend</p>
                    <p className="mockup-balance-amount">KES 34,820</p>
                    <p className="mockup-balance-sub">of KES 69,770 take-home · April</p>
                  </div>
                  <div className="mockup-stats">
                    <div className="mockup-stat">
                      <p className="mockup-stat-label">Spent</p>
                      <p className="mockup-stat-val" style={{color:"#F09595"}}>KES 34,950</p>
                    </div>
                    <div className="mockup-stat">
                      <p className="mockup-stat-label">Net worth</p>
                      <p className="mockup-stat-val" style={{color:"#5DCAA5"}}>KES 487K</p>
                    </div>
                  </div>
                  <div className="mockup-tax-strip">
                    <p className="mockup-tax-label">iTax deadline</p>
                    <p className="mockup-tax-val">68 days · ready ✓</p>
                  </div>
                </div>
              </div>
              <div className="mockup-glow" />
            </div>

            {/* Stats bar */}
            <div className="relative z-10 w-full pb-16">
              <div className="flex flex-wrap justify-around items-center bg-klare-card border-y border-klare-border px-8 py-8">
                <div className="basis-1/2 md:basis-auto flex flex-col items-center text-center py-4 md:py-0">
                  <div className="font-extrabold text-klare-amber tracking-tight leading-none mb-2" style={{fontSize:"clamp(32px,4vw,48px)"}}>
                    <Counter to={12} suffix="+" />
                  </div>
                  <p className="text-sm text-klare-white/50 leading-relaxed max-w-[130px]">KRA tax reliefs tracked automatically</p>
                </div>
                <div className="w-px h-10 bg-klare-border hidden md:block" />
                <div className="basis-1/2 md:basis-auto flex flex-col items-center text-center py-4 md:py-0">
                  <div className="font-extrabold text-klare-amber tracking-tight leading-none mb-2" style={{fontSize:"clamp(32px,4vw,48px)"}}>
                    <Counter to={4} />
                  </div>
                  <p className="text-sm text-klare-white/50 leading-relaxed max-w-[130px]">Income profiles — salaried to business</p>
                </div>
                <div className="w-px h-10 bg-klare-border hidden md:block" />
                <div className="basis-1/2 md:basis-auto flex flex-col items-center text-center py-4 md:py-0">
                  <div className="font-extrabold text-klare-amber tracking-tight leading-none mb-2" style={{fontSize:"clamp(32px,4vw,48px)"}}>
                    <Counter to={100} suffix="%" />
                  </div>
                  <p className="text-sm text-klare-white/50 leading-relaxed max-w-[130px]">Built for the Kenyan financial system</p>
                </div>
                <div className="w-px h-10 bg-klare-border hidden md:block" />
                <div className="basis-1/2 md:basis-auto flex flex-col items-center text-center py-4 md:py-0">
                  <div className="font-extrabold text-klare-amber tracking-tight leading-none mb-2" style={{fontSize:"clamp(32px,4vw,48px)"}}>
                    <Counter to={0} prefix="KES " suffix=" to start" />
                  </div>
                  <p className="text-sm text-klare-white/50 leading-relaxed max-w-[130px]">Free to get started, always</p>
                </div>
              </div>
            </div>

            {/* Section divider */}
            <div className="relative z-10 w-full max-w-4xl mx-auto mb-16 h-px"
                 style={{background: "linear-gradient(90deg, transparent, #2a2a4a 30%, #2a2a4a 70%, transparent)"}} />

            {/* Features */}
            <section className="relative z-10 px-6 pb-24 max-w-6xl mx-auto w-full" id="features">
              <div className="text-center mb-14">
                <p className="text-xs font-semibold uppercase tracking-widest text-klare-teal mb-4">Everything you need</p>
                <h2 className="font-bold text-klare-white leading-tight mb-5" style={{fontSize:"clamp(32px,4vw,52px)"}}>
                  Your whole financial life, <em className="not-italic text-klare-amber">understood.</em>
                </h2>
                <p className="text-klare-white/60 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                  From tracking M-Pesa spends to growing your NSE portfolio to filing your iTax return — Klare connects every piece of your financial picture.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <FeatureCard
                  delay="0s"
                  accent="rgba(250,199,117,0.15)"
                  icon={<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M3 16l4.5-5 3 3 5-6.5 3 2.5" stroke="#FAC775" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><rect x="2" y="2" width="18" height="18" rx="3" stroke="#FAC775" strokeWidth="1.5" opacity="0.3"/></svg>}
                  title="Smart budgeting"
                  desc="Set limits by category, track M-Pesa and bank spending in real time, and get alerted before you overspend — not after."
                />
                <FeatureCard
                  delay="0.08s"
                  accent="rgba(93,202,165,0.15)"
                  icon={<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M4 18L8 12L11 15L15 7L19 11" stroke="#5DCAA5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/><circle cx="15" cy="6" r="2.5" fill="#5DCAA5" opacity="0.4"/></svg>}
                  title="Wealth tracking"
                  desc="Track NSE stocks, SACCOs, unit trusts, T-bills, and savings accounts. See your net worth grow with monthly and yearly gain calculations."
                />
                <FeatureCard
                  delay="0.16s"
                  accent="rgba(175,169,236,0.15)"
                  icon={<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M11 2L14 8H20L15 12L17 18L11 14.5L5 18L7 12L2 8H8L11 2Z" stroke="#AFA9EC" strokeWidth="1.5" strokeLinejoin="round"/></svg>}
                  title="KRA tax intelligence"
                  desc="Live PAYE breakdown, deduction flagging, iTax deadline alerts, and a one-tap annual report — built around Kenya's actual tax laws."
                />
                <FeatureCard
                  delay="0.24s"
                  accent="rgba(240,149,149,0.12)"
                  icon={<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><rect x="3" y="5" width="16" height="13" rx="2.5" stroke="#F09595" strokeWidth="1.5"/><path d="M7 5V4a4 4 0 018 0v1" stroke="#F09595" strokeWidth="1.5" strokeLinecap="round"/></svg>}
                  title="M-Pesa sync"
                  desc="Connect via Daraja API for real-time transaction sync. Import your full M-Pesa PDF statement to populate months of history instantly."
                />
                <FeatureCard
                  delay="0.32s"
                  accent="rgba(133,183,235,0.12)"
                  icon={<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M11 2C11 2 15 7 15 11.5C15 14 13.5 16 11.5 16.8C11.9 15.5 11.8 14 11 13C10.2 15 8 16.5 6 16C3 15 2 12.5 3 9.5C4 6.5 6 4.5 6 4.5C6 7 7.5 8.5 9 9C8.5 7 9 4.5 11 2Z" fill="#FAC775" opacity="0.8"/></svg>}
                  title="Streaks & goals"
                  desc="Build the savings habit with daily logging streaks, monthly budget challenges, and achievement badges that reward financial discipline."
                />
                <FeatureCard
                  delay="0.4s"
                  accent="rgba(93,202,165,0.12)"
                  icon={<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><circle cx="11" cy="9" r="4" stroke="#5DCAA5" strokeWidth="1.5"/><path d="M5 20c0-4.4 2.7-8 6-8s6 3.6 6 8" stroke="#5DCAA5" strokeWidth="1.5" strokeLinecap="round"/></svg>}
                  title="Daily financial tips"
                  desc="Kenya-specific tips on M-Pesa Lock savings, SACCO benefits, NSE investing, and tax reliefs — rotating daily, always relevant."
                />
              </div>
            </section>

            {/* Section divider */}
            <div className="relative z-10 w-full max-w-4xl mx-auto mb-16 h-px"
                 style={{background: "linear-gradient(90deg, transparent, #2a2a4a 30%, #2a2a4a 70%, transparent)"}} />

            {/* Tax section */}
            <section className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-24 flex flex-col lg:flex-row gap-14 items-start" id="tax">

              {/* Left — copy + checklist */}
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold uppercase tracking-widest text-klare-teal mb-4">KRA Tax Engine</p>
                <h2 className="font-bold text-klare-white leading-tight mb-5" style={{fontSize:"clamp(32px,4vw,52px)"}}>
                  The only app that <em className="not-italic text-klare-amber">really</em> understands your taxes.
                </h2>
                <p className="text-klare-white/60 text-base sm:text-lg leading-relaxed mb-8">
                  We built a complete KRA rules engine — PAYE bands, levy calculations, relief tracking, and iTax export — that adapts to your exact income profile. Not generic tax advice. Actual Kenyan tax law.
                </p>
                <div className="flex flex-col gap-3">
                  {[
                    "PAYE calculated live as you type your salary",
                    "NHIF, NSSF, and Housing Levy tracked monthly",
                    "Insurance and pension reliefs flagged automatically",
                    "iTax annual report generated in one tap",
                    "Freelance instalment tax reminders every quarter",
                    "VAT threshold monitoring for growing businesses",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <div className="w-[18px] h-[18px] shrink-0 mt-0.5 rounded-full flex items-center justify-center"
                           style={{background:"rgba(93,202,165,0.15)", border:"1px solid rgba(93,202,165,0.3)"}}>
                        <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                          <path d="M1.5 4.5l2 2 4-4" stroke="#5DCAA5" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <span className="text-sm text-klare-white/60 leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right — tax card */}
              <div className="w-full lg:w-[360px] shrink-0 bg-klare-card border border-klare-border rounded-2xl overflow-hidden">
                <div className="flex items-center justify-between px-5 py-4 border-b border-klare-border">
                  <span className="text-sm font-semibold text-klare-white">Tax snapshot — April 2026</span>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
                        style={{background:"rgba(93,202,165,0.12)", color:"#5DCAA5", border:"1px solid rgba(93,202,165,0.25)"}}>
                    KRA Tracked
                  </span>
                </div>
                <div className="divide-y divide-klare-border">
                  {[
                    { label:"Gross salary",            val:"KES 85,000",   color:"#EAE8F5" },
                    { label:"PAYE this month",          val:"− KES 11,175", color:"#F09595" },
                    { label:"NHIF + NSSF + Levy",       val:"− KES 4,055",  color:"#F09595" },
                    { label:"Personal relief applied",  val:"+ KES 2,400",  color:"#5DCAA5" },
                    { label:"Pension relief flagged",   val:"+ KES 2,000",  color:"#5DCAA5" },
                    { label:"iTax deadline",            val:"68 days · Ready ✓", color:"#5DCAA5" },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between px-5 py-3.5">
                      <span className="text-klare-white/50" style={{fontSize:"13px"}}>{row.label}</span>
                      <span className="font-semibold" style={{fontSize:"13px", color: row.color}}>{row.val}</span>
                    </div>
                  ))}
                  {/* Take-home highlighted row */}
                  <div className="flex items-center justify-between px-5 py-3.5"
                       style={{background:"rgba(250,199,117,0.05)"}}>
                    <span className="text-klare-white/50" style={{fontSize:"13px"}}>Take-home</span>
                    <span className="font-semibold text-klare-amber" style={{fontSize:"13px"}}>KES 69,770</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Section divider */}
            <div className="relative z-10 w-full max-w-4xl mx-auto mb-16 h-px"
                 style={{background: "linear-gradient(90deg, transparent, #2a2a4a 30%, #2a2a4a 70%, transparent)"}} />

            {/* Who it's for */}
            <section className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-24 text-center" id="whoitsfor">
              <p className="text-xs font-semibold uppercase tracking-widest text-klare-teal mb-4">Built for every Kenyan earner</p>
              <h2 className="font-bold text-klare-white leading-tight mb-5" style={{fontSize:"clamp(32px,4vw,52px)"}}>
                Your income type, <em className="not-italic text-klare-amber">your rules.</em>
              </h2>
              <p className="text-klare-white/60 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-12">
                Klare adapts to how you earn. Only collect the data that&apos;s relevant to you — nothing extra, nothing unnecessary.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                {[
                  { icon:"💼", name:"Salaried",       desc:"PAYE tracking, deduction flagging, employer levy monitoring",        accent:"rgba(38,33,92,0.6)" },
                  { icon:"⏰", name:"Freelance",      desc:"Quarterly instalment tax reminders, business expense deductions",    accent:"rgba(15,58,42,0.6)" },
                  { icon:"🏢", name:"Business",       desc:"Turnover tax at 1.5%, VAT threshold monitoring, receipt tracking",  accent:"rgba(26,26,46,0.6)" },
                  { icon:"🏠", name:"Rental income",  desc:"Monthly rent tax at 10%, property income declaration",              accent:"rgba(42,18,18,0.6)" },
                  { icon:"📈", name:"Investments",    desc:"WHT on dividends and interest, capital gains tracking from NSE",    accent:"rgba(13,30,56,0.6)" },
                ].map((p) => (
                  <div key={p.name}
                       className="group flex flex-col items-center text-center gap-3 p-6 rounded-2xl border border-klare-border hover:border-klare-amber/40 hover:-translate-y-1.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-all duration-300 cursor-default"
                       style={{background: p.accent}}>
                    <div className="w-12 h-12 rounded-2xl bg-klare-card border border-klare-border group-hover:border-klare-amber/30 flex items-center justify-center text-2xl transition-colors duration-300">
                      {p.icon}
                    </div>
                    <p className="text-klare-white font-semibold" style={{fontSize:"15px"}}>{p.name}</p>
                    <p className="text-klare-white/50 text-xs leading-relaxed group-hover:text-klare-white/70 transition-colors duration-300">{p.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section divider */}
            <div className="relative z-10 w-full max-w-4xl mx-auto mb-16 h-px"
                 style={{background: "linear-gradient(90deg, transparent, #2a2a4a 30%, #2a2a4a 70%, transparent)"}} />

            {/* Testimonials */}
            <section className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-24 text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-klare-teal mb-4">Early users</p>
              <h2 className="font-bold text-klare-white leading-tight mb-14" style={{fontSize:"clamp(32px,4vw,52px)"}}>
                What Kenyans are <em className="not-italic text-klare-amber">saying.</em>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {[
                  { quote: "I had no idea I was missing an <b>insurance relief</b> for three years. Klare flagged it in my first week. That's real money back.", name:"Brian M.", role:"Software engineer, Nairobi", initials:"BM", color:"#26215C" },
                  { quote: "Filing iTax used to take me half a day. Now Klare generates the report and I upload it in <b>under 10 minutes</b>.", name:"Cynthia A.", role:"Accountant, Mombasa", initials:"CA", color:"#0F3A2A" },
                  { quote: "As a freelancer I always missed the <b>instalment tax deadlines</b>. The quarterly reminders alone are worth everything.", name:"David K.", role:"Consultant, Nairobi", initials:"DK", color:"#1E1A38" },
                ].map((t) => (
                  <div key={t.name}
                       className="flex flex-col justify-between gap-6 p-6 rounded-2xl bg-klare-card border border-klare-border text-left hover:border-klare-amber/30 hover:-translate-y-1 transition-all duration-300">
                    <p className="text-klare-white/70 leading-relaxed" style={{fontSize:"15px"}}
                       dangerouslySetInnerHTML={{__html: `“${t.quote.replace(/<b>/g, '<b style="color:#EAE8F5;font-weight:600">')}”`}} />
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-klare-white shrink-0"
                           style={{background: t.color}}>
                        {t.initials}
                      </div>
                      <div>
                        <p className="text-klare-white font-semibold leading-tight" style={{fontSize:"13px"}}>{t.name}</p>
                        <p className="text-klare-white/40 mt-0.5" style={{fontSize:"11px"}}>{t.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section divider */}
            <div className="relative z-10 w-full max-w-4xl mx-auto mb-16 h-px"
                 style={{background: "linear-gradient(90deg, transparent, #2a2a4a 30%, #2a2a4a 70%, transparent)"}} />

            {/* CTA / Contact */}
            <section className="relative z-10 w-full max-w-4xl mx-auto px-6 pb-32" id="contact">
              <div className="relative rounded-3xl overflow-hidden text-center px-8 py-16 sm:px-16"
                   style={{
                     background: "linear-gradient(135deg, #26215C 0%, #1e1a4a 60%, #2a2060 100%)",
                     boxShadow: "0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06), 0 -1px 0 rgba(255,255,255,0.08) inset",
                   }}>

                {/* Inner glow */}
                <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-[200px] pointer-events-none"
                     style={{background: "radial-gradient(ellipse, rgba(250,199,117,0.12) 0%, transparent 70%)", filter: "blur(30px)"}} />

                <h2 className="relative text-4xl sm:text-5xl font-bold text-klare-white leading-tight mb-5">
                  I'ts time to get <em className="not-italic text-klare-amber">Klare!</em>
                </h2>
                <p className="relative text-klare-white/60 text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-10">
                  Join Kenyans who are budgeting smarter, growing wealth faster, and filing taxes with total confidence.
                </p>

                <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a href="/register"
                     className="flex items-center gap-2 bg-klare-amber text-klare-navy font-semibold rounded-xl px-8 py-3 text-base hover:opacity-90 transition-opacity">
                    Get started free
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </a>
                  <a href="/login"
                     className="rounded-xl px-8 py-3 text-base border transition-colors hover:border-klare-white/30"
                     style={{borderColor:"rgba(255,255,255,0.15)", color:"rgba(255,255,255,0.7)"}}>
                    Sign in
                  </a>
                </div>
              </div>
            </section>

            {/* Footer */}
            <footer className="relative z-10 w-full border-t border-klare-border px-6 py-8">
              <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">

                <a href="/" className="flex items-center gap-2 group">
                  <div className="w-7 h-7 rounded-lg bg-klare-card border border-klare-border flex items-center justify-center group-hover:border-klare-purple transition-colors">
                    <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                      <path d="M3 15L7 9L10 12L14 5L17 8" stroke="#AFA9EC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <circle cx="14" cy="4.5" r="2" fill="#FAC775"/>
                    </svg>
                  </div>
                  <span className="text-klare-white font-semibold" style={{fontSize:"16px"}}>
                    Klar<span className="text-klare-amber">e</span>
                  </span>
                </a>

                <p className="text-klare-white/40" style={{fontSize:"13px"}}>© 2026 Klare · Made in Nairobi 🇰🇪</p>

                <div className="flex items-center gap-5">
                  {["Privacy", "Terms", "Contact"].map((link) => (
                    <a key={link} href="#"
                       className="text-klare-white/40 text-xs hover:text-klare-white/70 transition-colors">
                      {link}
                    </a>
                  ))}
                </div>

              </div>
            </footer>
        </div>
    )
}

