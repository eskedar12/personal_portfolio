import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const updateActive = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActive("#contact");
        return;
      }

      const offset = 120;
      let current = "";
      for (const l of links) {
        const el = document.querySelector(l.href);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = l.href;
        }
      }
      setActive(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-xs">
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <a href="#top" className="font-display text-lg font-bold tracking-tight text-foreground">
          Eskedar<span className="text-muted-foreground">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm">
          {links.map((l) => {
            const isActive = active === l.href;
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={isActive ? "location" : undefined}
                  className={
                    isActive
                      ? "text-foreground font-medium transition-colors"
                      : "text-muted-foreground hover:text-foreground transition-colors"
                  }
                >
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={siteConfig.resumeUrl}
            download
            className="inline-flex items-center rounded-md border border-border px-3.5 py-1.5 text-sm font-medium text-foreground hover:bg-muted transition-colors"
          >
            Resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-md bg-primary text-primary-foreground px-3.5 py-1.5 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Hire me
          </a>
        </div>

        <button
          type="button"
          className="md:hidden p-2 -mr-2 text-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background px-6 py-4 flex flex-col gap-3">
          {links.map((l) => {
            const isActive = active === l.href;
            return (
              <a
                key={l.href}
                href={l.href}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setOpen(false)}
                className={
                  isActive
                    ? "py-1 text-sm text-foreground font-medium"
                    : "py-1 text-sm text-muted-foreground hover:text-foreground"
                }
              >
                {l.label}
              </a>
            );
          })}
          <div className="flex items-center gap-3 pt-2 border-t border-border">
            <a
              href={siteConfig.resumeUrl}
              download
              onClick={() => setOpen(false)}
              className="inline-flex items-center rounded-md border border-border px-3.5 py-1.5 text-sm font-medium text-foreground"
            >
              Resume
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="inline-flex items-center rounded-md bg-primary text-primary-foreground px-3.5 py-1.5 text-sm font-medium"
            >
              Hire me
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
