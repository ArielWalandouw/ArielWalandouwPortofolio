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
              My <span className="text-gradient">certifications</span>
            </>
          }
          description="Courses and certifications I have completed."
        />

        <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => {
            const Icon = iconMap[cert.icon] ?? Award;
            const cardClass =
              "glass card-glow relative block h-full rounded-2xl p-6 transition-transform";
            const inner = (
              <>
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
              </>
            );
            const itemKey = `${cert.title}-${cert.issuer}-${cert.year}`;
            return (
              <StaggerItem key={itemKey}>
                {cert.credential ? (
                  <a
                    href={cert.credential}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${cardClass} hover:-translate-y-1 hover:border-primary/40`}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={cardClass}>{inner}</div>
                )}
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>
    </section>
  );
}