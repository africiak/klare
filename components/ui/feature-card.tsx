"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

interface FeatureCardProps {
  delay: string;
  accent: string;
  icon: ReactNode;
  title: string;
  desc: string;
}

export function FeatureCard({ delay, accent, icon, title, desc }: FeatureCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? delay : "0s" }}
      className={`flex flex-col gap-4 p-6 rounded-2xl bg-klare-card border border-klare-border transition-all duration-500 hover:border-white/10 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}
    >
      <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: accent }}>
        {icon}
      </div>
      <div>
        <h3 className="text-klare-white font-semibold mb-1.5" style={{fontSize:"17px"}}>{title}</h3>
        <p className="text-klare-white/50 leading-relaxed" style={{fontSize:"14px"}}>{desc}</p>
      </div>
    </div>
  );
}
