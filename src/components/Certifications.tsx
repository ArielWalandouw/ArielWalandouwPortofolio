"use client";

import { Award, BadgeCheck, Cloud, Code, Grid3x3, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { certifications } from "@/data/content";
import { Container, SectionHeading } from "@/components/ui";
import { StaggerGroup, StaggerItem } from "@/components/motion";

const iconMap: Record<string, LucideIcon> = {
  brain: BadgeCheck,
  tensor: Grid3x3,
  chart: TrendingUp,
  web: Code,
  cloud: Cloud,
  code: Code,
};

export function Certifications() {
  return (
    <section id="certifications" className="relative py-28">
      <Container>
        <SectionHeading
          label="Certifications"
          title={
            <>
              Verified <span className="text-gradient">credentials</span>
            </>
          }
          description="Professional certifications that reinforce my expertise across AI, data science, and development."
        />

        <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => {
            const Icon = iconMap[cert.icon] ?? Award;
            return (
              <StaggerItem key={cert.title}>
                <div className="glass card-glow relative h-full rounded-2xl p-6">
                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/15 text-secondary shadow-[0_0_18px_rgba(37,99,235,0.3)]">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-bold text-secondary">
                      {cert.year}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-base font-bold leading-snug text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{cert.issuer}</p>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-secondary">
                    <BadgeCheck className="h-4 w-4" />
                    <span>
                      {cert.credential ? "View credential" : "Verified"}
                    </span>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}