"use client";

import { motion } from "framer-motion";
import { User } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { profile } from "@/data/content";
import { Button } from "@/components/ui";

function HeroVisual() {
  const [photoState, setPhotoState] = useState<"pending" | "ok" | "error">(
    "pending"
  );

  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      {/* portrait */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="group relative z-10 mx-auto aspect-[3/4] w-full max-w-[440px]"
      >
        <div className="relative h-full w-full overflow-hidden rounded-[2rem] border border-white/10">
          {photoState === "error" ? (
            <div className="absolute inset-0 grid place-items-center rounded-[2rem] bg-card">
              <User className="h-20 w-20 text-white/40" />
            </div>
          ) : (
            <Image
              src={profile.photo}
              alt={profile.name}
              fill
              sizes="(max-width: 768px) 80vw, 440px"
              onError={() => setPhotoState("error")}
              onLoad={() => setPhotoState("ok")}
              className="object-cover"
              priority
            />
          )}
        </div>
      </motion.div>

      {/* open to work pill */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="glass absolute bottom-[4%] left-1/2 z-30 -translate-x-1/2 rounded-full px-4 py-1.5 text-xs font-medium text-white"
      >
        <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
        Open to work
      </motion.div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20"
    >
      <div className="mx-auto grid w-full max-w-[1280px] items-center gap-14 px-6 md:grid-cols-2 md:px-10 lg:grid-cols-[9fr_11fr] lg:gap-8">
        <div className="relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-heading text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m
            <span className="block text-gradient">{profile.name}</span>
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
            <Button href="#contact" variant="secondary">
              Contact Me
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative w-full max-w-[520px] justify-self-center md:scale-90 lg:scale-100"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
