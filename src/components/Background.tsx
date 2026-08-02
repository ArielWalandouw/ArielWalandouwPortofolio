"use client";

import { useMemo } from "react";

const COLORS = ["#3b82f6", "#60a5fa", "#93c5fd", "#2563eb"];

function rand(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function StarField() {
  const stars = useMemo(
    () =>
      Array.from({ length: 60 }).map((_, i) => ({
        id: i,
        left: rand(i + 1) * 100,
        top: rand(i + 2) * 100,
        size: rand(i + 3) * 2.4 + 1,
        duration: rand(i + 4) * 6 + 5,
        delay: rand(i + 5) * 5,
      })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0">
      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            background: "rgba(147,197,253,0.7)",
            boxShadow: "0 0 8px rgba(96,165,250,0.8)",
            animation: `drift ${s.duration}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function GlowBlobs() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="animate-blob absolute -top-24 -left-24 h-[34rem] w-[34rem] rounded-full bg-blue-600/20 blur-[120px]"
        style={{ backgroundColor: "#1d4ed899" }}
      />
      <div
        className="animate-blob absolute top-1/3 -right-32 h-[36rem] w-[36rem] rounded-full bg-primary/20 blur-[130px]"
        style={{ backgroundColor: "#2563eb66", animationDelay: "4s" }}
      />
      <div
        className="animate-blob absolute bottom-0 left-1/4 h-[30rem] w-[30rem] rounded-full blur-[120px]"
        style={{ backgroundColor: "#3b82f622", animationDelay: "8s" }}
      />
    </div>
  );
}

export function BackgroundGrid() {
  return (
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.35]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(59,130,246,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.06) 1px, transparent 1px)",
        backgroundSize: "56px 56px",
        maskImage:
          "radial-gradient(ellipse 80% 60% at 50% 0%, black 20%, transparent 70%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 80% 60% at 50% 0%, black 20%, transparent 70%)",
      }}
    />
  );
}

export function ParticleField({ seeded }: { seeded?: number }) {
  const particles = useMemo(
    () =>
      Array.from({ length: seeded ?? 26 }).map((_, i) => ({
        id: i,
        left: rand(i + 10) * 100,
        top: rand(i + 20) * 100,
        size: rand(i + 30) * 5 + 3,
        dur: rand(i + 40) * 10 + 8,
        delay: rand(i + 50) * 8,
        color: COLORS[i % COLORS.length],
      })),
    [seeded]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full opacity-40"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
            animation: `float ${p.dur}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

export function SiteBackground() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0 bg-background">
        <GlowBlobs />
        <StarField />
      </div>
    </>
  );
}