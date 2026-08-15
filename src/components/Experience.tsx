"use client";

import Image from "next/image";
import { Briefcase, Calendar } from "lucide-react";
import { experience } from "@/data/content";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/motion";

export function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <Container>
        <SectionHeading
          label="Experience"
          title={
            <>
              My <span className="text-gradient">experience</span>
            </>
          }
          description="The roles and projects I have worked on."
        />

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-[18px] top-0 h-full w-px bg-gradient-to-b from-primary/60 via-secondary/30 to-transparent md:left-1/2" />

          <div className="space-y-10">
            {experience.map((exp, i) => (
              <Reveal key={exp.company} delay={i * 0.08}>
                <div
                  className={`relative flex flex-col gap-4 pl-12 md:w-1/2 md:pl-0 ${
                    i % 2 === 0
                      ? "md:pr-12 md:text-right"
                      : "md:ml-auto md:pl-12"
                  }`}
                >
                  <span
                    className={`absolute left-0 top-1 grid h-9 w-9 place-items-center rounded-full border border-primary/40 bg-card shadow-[0_0_18px_rgba(37,99,235,0.4)] ${
                      i % 2 === 0
                        ? "md:left-auto md:-right-[18px]"
                        : "md:-left-[18px]"
                    }`}
                  >
                    <Briefcase className="h-4 w-4 text-secondary" />
                  </span>

                  <div className="glass card-glow rounded-2xl p-6 md:p-7">
                    <div
                      className={`mb-1 flex flex-wrap items-center gap-2 text-xs font-medium text-secondary ${
                        i % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      {exp.period}
                      <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5">
                        {exp.type}
                      </span>
                    </div>
                    {exp.logo && exp.logoLayout === "block" ? (
                      <div
                        className={`flex items-center gap-2.5 ${
                          i % 2 === 0 ? "md:justify-end" : ""
                        }`}
                      >
                        {exp.logoSide !== "right" && <Logo exp={exp} />}
                        <div className="min-w-0">
                          <h3 className="whitespace-nowrap font-heading text-xl font-bold text-white">
                            {exp.role}
                          </h3>
                          <p className="text-sm font-medium text-secondary">
                            {exp.company}
                          </p>
                        </div>
                        {exp.logoSide === "right" && <Logo exp={exp} />}
                      </div>
                    ) : (
                      <>
                        <h3
                          className={`font-heading text-xl font-bold text-white ${
                            exp.logo ? "flex items-center gap-2.5" : ""
                          } ${exp.logo && i % 2 === 0 ? "md:justify-end" : ""}`}
                        >
                          {exp.logo && exp.logoSide !== "right" && (
                            <Logo exp={exp} />
                          )}
                          <span>{exp.role}</span>
                          {exp.logo && exp.logoSide === "right" && (
                            <Logo exp={exp} />
                          )}
                        </h3>
                        <p className="text-sm font-medium text-secondary">
                          {exp.company}
                        </p>
                      </>
                    )}
                    <ul
                      className={`mt-4 list-inside space-y-2 text-sm leading-relaxed text-muted ${
                        i % 2 === 0 ? "md:list-none md:pr-0" : "list-disc"
                      }`}
                    >
                      {exp.description.map((d, j) => (
                        <li key={j}>{d}</li>
                      ))}
                    </ul>
                    <div
                      className={`mt-5 flex flex-wrap gap-2 ${
                        i % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-card px-2.5 py-1 text-xs font-medium text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function Logo({ exp }: { exp: (typeof experience)[number] }) {
  const block = exp.logoLayout === "block";
  const size = block
    ? "h-11 md:h-12"
    : exp.logoSide === "right"
      ? "h-12 md:h-14"
      : "h-11 md:h-15";
  const negMargin =
    exp.logoSide !== "right"
      ? block
        ? "-ml-2"
        : "-ml-1 translate-x-1 md:-ml-4 md:translate-x-2"
      : "";
  return (
    <Image
      src={exp.logo!}
      alt={`${exp.company} logo`}
      width={exp.logoWidth ?? 64}
      height={exp.logoHeight ?? 64}
      className={`w-auto shrink-0 object-contain ${size} ${negMargin}`}
    />
  );
}
