"use client";

import { motion } from "framer-motion";
import { Cloud, Cpu, Database, Terminal, Wrench } from "lucide-react";
import { skillGroups, toolChips } from "@/data/content";
import { Container, SectionHeading } from "@/components/ui";
import { StaggerGroup, StaggerItem } from "@/components/motion";

const iconMap: Record<string, typeof Terminal> = {
  code: Terminal,
  brain: Cpu,
  database: Database,
  cloud: Cloud,
  mobile: Wrench,
  tool: Wrench,
};

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="font-medium text-white">{name}</span>
        <span className="text-xs font-semibold text-secondary">{level}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-card">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
          style={{ boxShadow: "0 0 12px rgba(59,130,246,0.6)" }}
        />
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <Container>
        <SectionHeading
          label="Skills"
          title={
            <>
              My technical <span className="text-gradient">toolkit</span>
            </>
          }
          description="A versatile set of skills across artificial intelligence, web development, and engineering practices."
        />

        <StaggerGroup className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, gi) => {
            const Icon = iconMap[group.icon] ?? Wrench;
            return (
              <StaggerItem key={group.title}>
                <div className="glass card-glow h-full rounded-2xl p-7">
                  <div className="mb-6 flex items-center gap-3">
                    <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-primary/15 text-secondary shadow-[0_0_18px_rgba(37,99,235,0.3)]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-heading text-lg font-bold text-white">
                      {group.title}
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {group.skills.map((skill, si) => (
                      <SkillBar
                        key={skill.name}
                        name={skill.name}
                        level={skill.level}
                        delay={gi * 0.1 + si * 0.08}
                      />
                    ))}
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        <div className="mt-12">
          <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.25em] text-muted">
            Additional technologies
          </p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-2.5"
          >
            {toolChips.map((tool) => (
              <span
                key={tool}
                className="glass rounded-full px-4 py-2 text-sm font-medium text-muted transition-colors hover:border-primary/40 hover:text-white"
              >
                {tool}
              </span>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}