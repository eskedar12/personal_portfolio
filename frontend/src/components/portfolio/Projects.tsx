import { ExternalLink, Github } from "lucide-react";
import studyHive from "@/assets/project-study-hive.jpg";
import lebeza from "@/assets/project-lebeza.jpg";
import regebeya from "@/assets/project-regebeya.jpg";
import leaveManagement from "@/assets/project-leave-management.jpg";

const projects = [
  {
    title: "StudyHive",
    tag: "Collaborative Learning Platform",
    image: studyHive,
    description:
      "Full-stack resource-sharing platform where students discover, share, and collaborate on study materials with real-time discussions, media uploads, and a community feed.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "JWT"],
    demo: "https://studyhive-app.onrender.com",
    github: "https://github.com/eskedar12/studyhive-resource_sharing",
  },
  {
    title: "Lebeza",
    tag: "Psychiatry Website Redesign",
    image: lebeza,
    description:
      "Redesigned and rebuilt the Lebeza Psychiatry Hospital website with a structured, accessible interface so patients can easily navigate services, doctors, and hospital information.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    demo: "https://lebeza-website.onrender.com",
    github: "https://github.com/eskedar12/Healthcare_website",
  },
  {
    title: "ReGebeya",
    tag: "Used Goods Marketplace",
    image: regebeya,
    description:
      "Full-stack second-hand marketplace built for Ethiopia featuring product listings, search and category filtering, buyer-seller messaging, favorites, and online payments.",
    tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "PostgreSQL"],
    demo: "https://regebeya.onrender.com/",
    github: "https://github.com/eskedar12/marketplace",
  },
  {
    title: "Leave Management System",
    tag: "Employee Leave Tracker",
    image: leaveManagement,
    description:
      "Bilingual (English/Amharic) employee leave management system with Ethiopian calendar support, role-based access control, approval workflows, and balance tracking.",
    tech: ["React", "Node.js", "Express", "Sequelize", "MySQL", "JWT"],
    demo: "https://lms-frontend-bkom.onrender.com",
    github: "https://github.com/eskedar12/leave-management-system",
  },
];

export function Projects() {
  return (
    <section id="projects" className="border-b border-border px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">
              Selected work
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Projects
            </h2>
          </div>
          <p className="text-xs text-muted-foreground">
            Live demos are hosted on Render free tier and may take ~30s to wake up.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <article
              key={p.title}
              className="rounded-xl border border-border bg-card overflow-hidden flex flex-col hover:border-neutral-600 transition-colors"
            >
              <div className="relative aspect-[16/10] bg-surface border-b border-border overflow-hidden">
                <img
                  src={p.image}
                  alt={`${p.title} screenshot`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="mb-2">
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground mb-1">
                    {p.tag}
                  </span>
                  <h3 className="font-display text-xl font-bold text-foreground">{p.title}</h3>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {p.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-surface border border-border text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-primary text-primary-foreground px-3.5 py-1.5 text-xs font-medium hover:opacity-90 transition-opacity"
                  >
                    <ExternalLink size={13} />
                    Live Demo
                  </a>
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-border px-3.5 py-1.5 text-xs font-medium text-foreground hover:bg-muted transition-colors"
                  >
                    <Github size={13} />
                    Source Code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
