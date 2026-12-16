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
    description: "Responsive interfaces, state management, and type-safe UI components.",
    items: [
      { name: "React", Icon: SiReact },
      { name: "TypeScript", Icon: SiTypescript },
      { name: "JavaScript", Icon: SiJavascript },
      { name: "Tailwind CSS", Icon: SiTailwindcss },
    ],
  },
  {
    title: "Backend & Databases",
    description: "REST API design, relational schemas, and document data modeling.",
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
    description: "Authentication, WebSocket communication, containers, and workflow.",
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
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">
            Tech stack
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Skills &amp; Tools
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-border bg-card p-6 flex flex-col"
            >
              <h3 className="font-display text-lg font-bold text-foreground">{group.title}</h3>
              <p className="text-sm text-muted-foreground mt-1.5 mb-6 leading-relaxed">
                {group.description}
              </p>

              <ul className="space-y-2.5 mt-auto">
                {group.items.map(({ name, Icon }) => (
                  <li
                    key={name}
                    className="flex items-center gap-3 rounded-md border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground"
                  >
                    <Icon size={16} className="text-muted-foreground shrink-0" />
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
