const highlights = [
  { value: "2+ yrs", label: "Full-stack development" },
  { value: "4 live", label: "Deployed web applications" },
  { value: "SQL & NoSQL", label: "PostgreSQL, MySQL, MongoDB" },
];

export function About() {
  return (
    <section id="about" className="border-b border-border px-6 py-20">
      <div className="mx-auto max-w-6xl grid md:grid-cols-5 gap-10 items-start">
        <div className="md:col-span-2">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">
            About
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Building complete web apps from start to finish.
          </h2>
        </div>

        <div className="md:col-span-3 space-y-5 text-muted-foreground text-base md:text-lg leading-relaxed">
          <p>
            I'm a <span className="text-foreground font-medium">Full-Stack Developer</span> focused
            on turning real-world requirements into clean, maintainable web applications. I care
            about clear UI hierarchy, predictable APIs, and dependable data models.
          </p>
          <p>
            My work spans React and TypeScript on the frontend through Node.js, Express, JWT
            authentication, WebSockets, and PostgreSQL, MySQL, or MongoDB on the backend.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-border bg-card p-4"
              >
                <div className="font-display text-2xl font-bold text-foreground">
                  {item.value}
                </div>
                <div className="text-xs text-muted-foreground mt-1">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
