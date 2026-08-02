"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { aboutParagraphs, aboutSkills, stats } from "@/data/content";
import { Container, Counter, SectionHeading } from "@/components/ui";
import { FadeIn, Reveal } from "@/components/motion";

export function About() {
  return (
    <section id="about" className="relative py-28">
      <Container>
        <SectionHeading
          label="About Me"
          title={
            <>
              Turning ideas into <span className="text-gradient">intelligent products</span>
            </>
          }
          description="A focused journey through computer science, machine learning, and full stack engineering."
        />

        <div className="grid gap-10 lg:grid-cols-5">
          <FadeIn className="glass card-glow rounded-3xl p-8 md:p-10 lg:col-span-3">
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-secondary">
              <GraduationCap className="h-4 w-4" />
              B.Sc. Informatics Engineering — Sam Ratulangi University
            </div>
            <p className="text-lg font-semibold text-white">
              Predicate: <span className="text-gradient">Cum Laude</span>
            </p>
            <div className="mt-5 space-y-5 text-base leading-relaxed text-muted">
              {aboutParagraphs.map((p, i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {aboutSkills.map((s, i) => (
                <Reveal key={s} delay={i * 0.05}>
                  <div className="flex items-center gap-3 rounded-xl border border-white/5 bg-card/60 p-3.5 transition-colors hover:border-primary/30">
                    <span className="grid h-8 w-8 flex-none place-items-center rounded-lg bg-primary/15 text-sm font-bold text-secondary">
                      {i + 1}
                    </span>
                    <span className="text-sm font-medium text-white">{s}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </FadeIn>

          <div className="lg:col-span-2">
            <div className="glass grid h-full grid-cols-2 gap-4 rounded-3xl p-6 md:p-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.6 }}
                  className="card-glow flex flex-col items-center justify-center rounded-2xl border border-white/5 bg-card/70 p-8 text-center"
                >
                  <span className="font-heading text-5xl font-bold text-gradient">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="mt-3 text-sm font-medium uppercase tracking-wide text-muted">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}