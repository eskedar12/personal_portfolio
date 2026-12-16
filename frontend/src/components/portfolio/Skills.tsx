import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiTailwindcss,
  SiGit,
  SiJsonwebtokens,
  SiSocketdotio,
  SiDocker,
  SiPostman,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";

const skillGroups = [
  {
    title: "Frontend",
    subtitle: "Interfaces & client state",
    items: [
      { name: "React", Icon: SiReact },
      { name: "TypeScript", Icon: SiTypescript },
      { name: "JavaScript", Icon: SiJavascript },
      { name: "Tailwind CSS", Icon: SiTailwindcss },
    ],
  },
  {
    title: "Backend & Data",
    subtitle: "APIs & database modeling",
    items: [
      { name: "Node.js", Icon: SiNodedotjs },
      { name: "Express", Icon: SiExpress },
      { name: "PostgreSQL", Icon: SiPostgresql },
      { name: "MongoDB", Icon: SiMongodb },
      { name: "REST APIs", Icon: TbApi },
    ],
  },
  {
    title: "Auth, Real-Time & Tools",
    subtitle: "Security, sockets & workflow",
    items: [
      { name: "Socket.io", Icon: SiSocketdotio },
      { name: "JWT", Icon: SiJsonwebtokens },
      { name: "Git", Icon: SiGit },
      { name: "Docker", Icon: SiDocker },
      { name: "Postman", Icon: SiPostman },
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="border-b border-border px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">
            Tech stack
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Skills &amp; Tools
          </h2>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="py-7 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start"
            >
              <div className="md:col-span-4">
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {group.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">{group.subtitle}</p>
              </div>

              <div className="md:col-span-8 flex flex-wrap gap-2.5">
                {group.items.map(({ name, Icon }) => (
                  <span
                    key={name}
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-3.5 py-2 text-sm text-foreground hover:border-neutral-600 transition-colors"
                  >
                    <Icon size={15} className="text-muted-foreground shrink-0" />
                    <span>{name}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
