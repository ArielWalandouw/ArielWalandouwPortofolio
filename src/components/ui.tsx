"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1280px] px-6 md:px-10 ${className}`}>
      {children}
    </div>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
      <span className="h-1.5 w-1.5 rounded-full bg-secondary shadow-[0_0_8px_#3b82f6]" />
      {children}
    </span>
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
      {children}
    </h2>
  );
}

export function SectionHeading({
  label,
  title,
  description,
  center = false,
}: {
  label: string;
  title: ReactNode;
  description?: string;
  center?: boolean;
}) {
  return (
    <div className={`mb-16 ${center ? "text-center" : ""}`}>
      <SectionLabel>{label}</SectionLabel>
      <h2 className="mt-5 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg ${
            center ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  icon?: ReactNode;
  className?: string;
  onClick?: () => void;
};

export function Button({
  children,
  href,
  variant = "primary",
  icon,
  className = "",
  onClick,
}: ButtonProps) {
  const base =
    "group relative inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold transition-all duration-300 focus:outline-none";
  const styles: Record<string, string> = {
    primary:
      "bg-primary text-white shadow-[0_10px_30px_-8px_rgba(37,99,235,0.9)] hover:shadow-[0_16px_40px_-6px_rgba(59,130,246,0.9)] hover:-translate-y-0.5",
    secondary:
      "glass text-white hover:border-primary/50 hover:shadow-[0_0_24px_rgba(37,99,235,0.35)] hover:-translate-y-0.5",
    ghost: "text-muted hover:text-white",
  };
  const cls = `${base} ${styles[variant]} ${className}`;

  const content = (
    <>
      {children}
      {icon && <span className="transition-transform duration-300 group-hover:translate-x-1">{icon}</span>}
    </>
  );

  return href ? (
    <a href={href} className={cls} onClick={onClick}>
      {content}
    </a>
  ) : (
    <button className={cls} onClick={onClick}>
      {content}
    </button>
  );
}

export function Counter({
  value,
  suffix = "",
  duration = 1600,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}