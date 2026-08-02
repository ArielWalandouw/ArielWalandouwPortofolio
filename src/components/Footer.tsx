import { Heart } from "lucide-react";
import { GithubIcon, LinkedinIcon, MailIcon } from "@/components/SocialIcons";
import { navItems, profile, socials } from "@/data/content";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/5 py-12">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-8 px-6 md:px-10">
        <div className="font-heading flex items-center gap-2 text-lg font-bold text-white">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary text-sm text-white">
            {profile.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
          </span>
          {profile.name}
        </div>

        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted transition-colors hover:text-secondary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex gap-3">
          {[
            { href: socials.github, Icon: GithubIcon },
            { href: socials.linkedin, Icon: LinkedinIcon },
            { href: `mailto:${socials.email}`, Icon: MailIcon },
          ].map((s, i) => (
            <a
              key={i}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label="social link"
              className="glass grid h-10 w-10 place-items-center rounded-xl text-muted transition-all hover:border-primary/50 hover:text-white"
            >
              <s.Icon className="h-4 w-4" />
            </a>
          ))}
        </div>

        <p className="flex items-center gap-1.5 text-center text-sm text-muted">
          © {year} {profile.name}. Crafted with
          <Heart className="h-4 w-4 fill-primary text-primary" />
          and a lot of coffee.
        </p>
      </div>
    </footer>
  );
}