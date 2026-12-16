import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import profilePic from "@/assets/profile.webp";
import { siteConfig } from "@/lib/siteConfig";

export function Hero() {
  return (
    <section id="top" className="border-b border-border px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl flex flex-col-reverse md:flex-row items-center md:items-start justify-between gap-12">
        <div className="flex-1 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-5">
            {siteConfig.role} · Available for work
          </p>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground">
            {siteConfig.name}
          </h1>

          <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">
            I design and build full-stack web applications from clean frontend interfaces to
            secure APIs and relational databases. Currently working with React, TypeScript,
            Node.js, Express, and PostgreSQL.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:opacity-90 transition-opacity"
            >
              View projects
              <ArrowRight size={16} />
            </a>
            <a
              href={siteConfig.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-muted transition-colors"
            >
              <Download size={16} />
              Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-muted transition-colors"
            >
              Get in touch
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-md border border-border text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <Github size={18} />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-md border border-border text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label="Email"
              className="p-2.5 rounded-md border border-border text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="shrink-0">
          <div className="size-56 sm:size-64 md:size-72 rounded-full overflow-hidden border border-border bg-card">
            <img
              src={profilePic}
              alt={siteConfig.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
