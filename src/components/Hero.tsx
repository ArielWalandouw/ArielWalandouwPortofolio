"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, User } from "lucide-react";
import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { heroBadges, profile } from "@/data/content";
import { Button } from "@/components/ui";

const floatPositions = [
  { label: "Python", top: "6%", left: "-4%", delay: "0s", color: "#2b5b84" },
  { label: "Laravel", top: "-6%", left: "34%", delay: "1.2s", color: "#ff2d20" },
  { label: "Machine Learning", top: "18%", right: "-6%", delay: "0.6s", color: "#9333ea" },
  { label: "OpenAI", bottom: "20%", left: "-8%", delay: "1.8s", color: "#10a37f" },
  { label: "TensorFlow", bottom: "-8%", left: "40%", delay: "0.2s", color: "#ff6f00" },
  { label: "Pandas", top: "45%", right: "-2%", delay: "2.2s", color: "#3776ab" },
  { label: "Scikit Learn", bottom: "4%", right: "2%", delay: "1s", color: "#f5b301" },
  { label: "MySQL", top: "60%", left: "2%", delay: "2.5s", color: "#00758f" },
  { label: "GitHub", bottom: "-4%", right: "30%", delay: "1.4s", color: "#8b949e" },
  { label: "Docker", top: "40%", left: "-6%", delay: "0.9s", color: "#2496ed" },
];

function TechCard({ item }: { item: (typeof floatPositions)[number] }) {
  const position: CSSProperties = {
    top: item.top,
    left: item.left,
    right: item.right,
    bottom: item.bottom,
    animationDelay: item.delay,
  };
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: parseFloat(item.delay) + 0.8, type: "spring" }}
      className="animate-float absolute z-20"
      style={position}
    >
      <div
        className="glass rounded-xl px-3.5 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.35)]"
        style={{ borderColor: `${item.color}55` }}
      >
        <span className="mr-2 inline-block h-2 w-2 rounded-full" style={{ background: item.color, boxShadow: `0 0 10px ${item.color}` }} />
        {item.label}
      </div>
    </motion.div>
  );
}

function HeroVisual() {
  const [photoState, setPhotoState] = useState<"pending" | "ok" | "error">(
    "pending"
  );

  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[480px] items-center justify-center">
      <div className="animate-blob absolute h-[82%] w-[82%] rounded-full bg-secondary/25 blur-3xl" />
      <div
        className="animate-spin-slow absolute inset-[6%] rounded-full border border-dashed border-secondary/30"
        style={{
          borderRadius: "50%",
        }}
      />
      <div
        className="animate-spin-reverse absolute inset-[14%] rounded-full border border-primary/25"
        style={{ borderRadius: "50%" }}
      />

      {/* gradient ring */}
      <div className="animate-spin-slow absolute inset-[10%] rounded-full bg-[conic-gradient(from_0deg,#2563eb,#3b82f6,#60a5fa,transparent_60%,#2563eb)] opacity-40 blur-md" style={{ animationDuration: "14s" }} />

      {/* concentric static circles */}
      <div className="absolute inset-0 rounded-full border border-white/5" />
      <div className="absolute inset-[22%] rounded-full border border-secondary/20" />

      {/* photo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 h-[62%] w-[62%] overflow-hidden rounded-full border-[6px] border-primary/40 shadow-[0_0_60px_rgba(37,99,235,0.5)]"
      >
        {photoState === "ok" ? (
          <Image
            src={profile.photo}
            alt={profile.name}
            fill
            sizes="(max-width: 480px) 62vw, 300px"
            onError={() => setPhotoState("error")}
            onLoad={() => setPhotoState("ok")}
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-primary/40 via-card to-secondary/30">
            {photoState === "error" && (
              <User className="h-20 w-20 text-white/40" />
            )}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 via-transparent to-secondary/20 mix-blend-overlay" />
      </motion.div>

      {/* small place highlight */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="glass absolute bottom-[2%] left-1/2 z-30 -translate-x-1/2 rounded-full px-4 py-1.5 text-xs font-medium text-white"
      >
        <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
        Open to work
      </motion.div>

      {floatPositions.map((item) => (
        <TechCard key={item.label} item={item} />
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20"
    >
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-14 px-6 md:grid-cols-2 md:px-10 lg:gap-8">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-secondary"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Build • Learn • Scale
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-heading text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m
            <span className="block text-gradient glow-text">{profile.name}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="font-heading mt-6 text-lg font-semibold text-secondary sm:text-xl"
          >
            {profile.roles.join("  •  ")}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Button href="#projects" icon={<ArrowRight className="h-4 w-4" />} className="px-8">
              View My Projects
            </Button>
            <Button href="#contact" variant="secondary">
              Contact Me
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex flex-wrap gap-2"
          >
            {heroBadges.map((b) => (
              <span
                key={b}
                className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-primary/40 hover:text-white"
              >
                <svg className="h-3 w-3 text-secondary" viewBox="0 0 24 24" fill="none">
                  <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {b}
              </span>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <HeroVisual />
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-muted/60 transition-colors hover:text-secondary md:block"
        aria-label="Scroll to about"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="text-2xl"
        >
          ↓
        </motion.div>
      </a>
    </section>
  );
}