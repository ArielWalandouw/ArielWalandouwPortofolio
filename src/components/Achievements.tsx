"use client";

import { Award, Medal, Star, Target, Trophy, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { achievements } from "@/data/content";
import { Container, SectionHeading } from "@/components/ui";
import { StaggerGroup, StaggerItem } from "@/components/motion";

const iconMap: Record<string, LucideIcon> = {
  award: Award,
  trophy: Trophy,
  star: Star,
  medal: Medal,
  target: Target,
  users: Users,
};

export function Achievements() {
  return (
    <section id="achievements" className="relative py-28">
      <Container>
        <SectionHeading
          label="Achievements"
          title={
            <>
              Milestones &amp; <span className="text-gradient">recognition</span>
            </>
          }
          description="Key achievements that reflect dedication, competition, and community contribution."
        />

        <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a, i) => {
            const Icon = iconMap[a.icon] ?? Award;
            return (
              <StaggerItem key={a.title}>
                <div className="group card-glow glass relative h-full overflow-hidden rounded-2xl p-6">
                  <div className="absolute -right-4 -top-6 font-heading text-7xl font-black text-white/5 transition-colors group-hover:text-primary/10">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white shadow-[0_0_18px_rgba(37,99,235,0.5)]">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div className="mt-5 flex items-center gap-2">
                    <h3 className="font-heading text-base font-bold text-white">
                      {a.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {a.description}
                  </p>
                  <span className="mt-4 inline-block rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold text-secondary">
                    {a.year}
                  </span>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}