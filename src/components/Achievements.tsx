"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Award, ChevronLeft, ChevronRight, Medal, Star, Target, Trophy, Users, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { achievements } from "@/data/content";
import type { Achievement } from "@/data/content";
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
  const [active, setActive] = useState<Achievement | null>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [ratios, setRatios] = useState<Record<string, string>>({});

  const trackRatio =
    (src: string) =>
    (e: React.SyntheticEvent<HTMLImageElement>) => {
      const { naturalWidth, naturalHeight } = e.currentTarget;
      if (naturalWidth && naturalHeight) {
        setRatios((prev) => ({
          ...prev,
          [src]: `${naturalWidth} / ${naturalHeight}`,
        }));
      }
    };

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  useEffect(() => {
    if (!active || lightbox === null) return;
    const count = active.photos?.length ?? 0;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightbox(null);
      } else if (e.key === "ArrowRight") {
        setLightbox((i) => (i === null ? i : (i + 1) % count));
      } else if (e.key === "ArrowLeft") {
        setLightbox((i) => (i === null ? i : (i - 1 + count) % count));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, lightbox]);

  const lightboxSrc =
    active && lightbox !== null ? active.photos?.[lightbox] : undefined;
  const ratioParts = lightboxSrc
    ? (ratios[lightboxSrc] ?? "4 / 3")
        .split("/")
        .map((s) => Number(s.trim()))
    : null;
  const fitW = 1600;
  const fitH = ratioParts
    ? Math.round((fitW * ratioParts[1]) / ratioParts[0])
    : 1200;

  return (
    <section id="achievements" className="relative py-28">
      <Container>
        <SectionHeading
          label="Achievements"
          title={
            <>
              Achievements <span className="text-gradient">&amp; awards</span>
            </>
          }
          description="A few things I am proud of."
        />

        <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a, i) => {
            const Icon = iconMap[a.icon] ?? Award;
            const card = (
              <>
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
                <div className="mt-4 flex items-center justify-between">
                  <span className="inline-block rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold text-secondary">
                    {a.year}
                  </span>
                  {a.photos && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary">
                      <Image
                        src={a.photos[0]}
                        alt=""
                        width={24}
                        height={18}
                        className="h-5 w-7 rounded object-cover"
                      />
                      {a.photos.length} photos
                    </span>
                  )}
                </div>
              </>
            );
            return (
              <StaggerItem key={a.title}>
                {a.photos ? (
                  <button
                    type="button"
                    onClick={() => setActive(a)}
                    className="group card-glow glass relative h-full w-full cursor-pointer overflow-hidden rounded-2xl p-6 text-left transition-transform hover:-translate-y-1"
                  >
                    {card}
                  </button>
                ) : (
                  <div className="group card-glow glass relative h-full overflow-hidden rounded-2xl p-6">
                    {card}
                  </div>
                )}
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </Container>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setActive(null)}
          >
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong relative flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
                <div>
                  <h3 className="font-heading text-lg font-bold text-white">
                    {active.title}
                  </h3>
                  <p className="text-xs text-muted">
                    {active.photos?.length} photos
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  aria-label="Close photos"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-card text-muted transition-colors hover:border-primary/40 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="columns-1 gap-4 overflow-y-auto p-6 sm:columns-2 lg:columns-3">
                {active.photos?.map((src, j) => (
                  <motion.div
                    key={src}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: j * 0.04, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="mb-4 break-inside-avoid"
                  >
                    <button
                      type="button"
                      onClick={() => setLightbox(j)}
                      aria-label={`Open ${active.title} photo ${j + 1}`}
                      className="group relative block w-full overflow-hidden rounded-xl border border-white/10 bg-card text-left"
                      style={{ aspectRatio: ratios[src] ?? "4 / 3" }}
                    >
                      <Image
                        src={src}
                        alt={`${active.title} photo ${j + 1}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        onLoad={trackRatio(src)}
                      />
                      <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/60 via-black/10 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <span className="text-xs font-medium text-white/90">
                          {String(j + 1).padStart(2, "0")}
                        </span>
                      </div>
                    </button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {active && lightbox !== null && lightboxSrc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightbox(null)}
          >
            <div className="absolute inset-0 bg-black/85 backdrop-blur-md" />

            <motion.div
              key={lightboxSrc}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex flex-col items-center"
            >
              <div className="flex items-center justify-center">
                <Image
                  src={lightboxSrc}
                  alt={`${active.title} photo ${(lightbox ?? 0) + 1}`}
                  width={fitW}
                  height={fitH}
                  className="h-auto max-h-[78vh] w-auto max-w-[92vw] rounded-2xl object-contain"
                  onLoad={trackRatio(lightboxSrc)}
                />
              </div>

              <p className="mt-4 text-sm font-medium text-white/80">
                {(lightbox ?? 0) + 1} / {active.photos?.length}
              </p>
            </motion.div>

            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close photo"
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-card text-white transition-colors hover:border-primary/40"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((i) =>
                  i === null ? i : (i - 1 + (active.photos?.length ?? 1)) % (active.photos?.length ?? 1),
                );
              }}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-card text-white transition-colors hover:border-primary/40 sm:left-4"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((i) =>
                  i === null ? i : (i + 1) % (active.photos?.length ?? 1),
                );
              }}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-card text-white transition-colors hover:border-primary/40 sm:right-4"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}