"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { profile, socials } from "@/data/content";
import { GithubIcon, LinkedinIcon, MailIcon } from "@/components/SocialIcons";
import { Container, SectionHeading } from "@/components/ui";

const socialLinks = [
  { label: "GitHub", href: socials.github, Icon: GithubIcon },
  { label: "LinkedIn", href: socials.linkedin, Icon: LinkedinIcon },
  { label: "Email", href: `mailto:${socials.email}`, Icon: MailIcon },
];

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative py-28">
      <Container>
        <SectionHeading
          label="Contact"
          title={
            <>
              Let&apos;s build something <span className="text-gradient">great</span>
            </>
          }
          description="Have a project in mind, or just want to say hi? My inbox is always open."
          center
        />

        <div className="glass relative mx-auto max-w-4xl overflow-hidden rounded-3xl p-8 md:p-12">
          <div
            className="animate-drift absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/20 blur-3xl"
          />
          <div className="relative grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="font-heading text-2xl font-bold text-white">
                Get in touch
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted">
                I&apos;m currently open to new opportunities and collaborations in AI, data science, and web development.
              </p>

              <div className="mt-7 space-y-3">
                <a
                  href={`mailto:${socials.email}`}
                  className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-secondary" />
                  {socials.email}
                </a>
                <div className="flex items-center gap-3 text-sm text-muted">
                  <MapPin className="h-4 w-4 text-secondary" />
                  {profile.location}
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  Available for work
                </span>
              </div>

              <div className="mt-8 flex gap-3">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="glass grid h-11 w-11 place-items-center rounded-xl text-muted transition-all hover:border-primary/50 hover:text-white hover:shadow-[0_0_18px_rgba(37,99,235,0.4)]"
                  >
                    <s.Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4"
            >
              <div className="group">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                  Your name
                </label>
                <input
                  required
                  className="w-full rounded-xl border border-white/10 bg-card/70 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-primary/60"
                  placeholder="John Doe"
                />
              </div>
              <div className="group">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                  Email
                </label>
                <input
                  required
                  type="email"
                  className="w-full rounded-xl border border-white/10 bg-card/70 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-primary/60"
                  placeholder="you@example.com"
                />
              </div>
              <div className="group">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                  Message
                </label>
                <textarea
                  required
                  rows={3}
                  className="w-full resize-none rounded-xl border border-white/10 bg-card/70 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-primary/60"
                  placeholder="Tell me about your project..."
                />
              </div>
              <motion.button
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgba(37,99,235,0.9)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-6px_rgba(59,130,246,0.9)]"
              >
                {sent ? "Message sent!" : "Send message"}
                <Send className="h-4 w-4" />
              </motion.button>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}