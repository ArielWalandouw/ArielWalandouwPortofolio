"use client";

import { ArrowUpRight, FolderGit2, GitBranch } from "lucide-react";
import { projects } from "@/data/content";
import { Container, SectionHeading } from "@/components/ui";
import { StaggerGroup, StaggerItem } from "@/components/motion";

export function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <Container>
        <SectionHeading
          label="Projects"
          title={
            <>
              Things I&apos;ve <span className="text-gradient">built</span>
            </>
          }
          description="A curated selection of projects spanning machine learning, data science, and full stack web development."
        />

        <StaggerGroup className="grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <StaggerItem key={project.title}>
              <article className="card-glow group flex h-full flex-col overflow-hidden rounded-2xl border border-white/5 bg-card/60">
                <div
                  className="relative h-52 overflow-hidden"
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${project.accent}22, transparent 55%), radial-gradient(circle at 20% 20%, ${project.accent}30, transparent 45%)`,
                  }}
                >
                  <div
                    className="absolute inset-0 opacity-40"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)",
                      backgroundSize: "18px 18px",
                    }}
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur">
                    {project.category}
                  </span>
                  <FolderGit2 className="absolute right-4 top-4 h-6 w-6 text-white/40 transition-colors group-hover:text-white" />
                  <div className="absolute bottom-4 left-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-black/30 px-2 py-0.5 text-[10px] font-medium text-white/70 backdrop-blur"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                </div>

                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <h3 className="font-heading text-xl font-bold text-white transition-colors group-hover:text-secondary">
                    {project.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted md:text-base">
                    {project.description}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-5 text-xs font-semibold text-secondary">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        className="inline-flex items-center gap-1 transition-colors hover:text-white"
                      >
                        Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 transition-colors hover:text-white"
                      >
                        <GitBranch className="h-3.5 w-3.5" />
                        Source Code
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}