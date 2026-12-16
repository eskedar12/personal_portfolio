import { useState, type FormEvent } from "react";
import { Github, Linkedin, Mail, Send, Loader2, CheckCircle2, AlertCircle, Copy, Check } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { sendContactMessage } from "@/lib/api";

type Status = "idle" | "loading" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  function update(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable; mailto link remains directly clickable.
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      setErrorMsg("Please fill in your name, email, and a message.");
      return;
    }

    setStatus("loading");
    setErrorMsg("");
    try {
      await sendContactMessage(form);
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <section id="contact" className="px-6 py-20">
      <div className="mx-auto max-w-6xl grid md:grid-cols-5 gap-12">
        <div className="md:col-span-2">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">
            Contact
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-5">
            Let&apos;s work together.
          </h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Have an open role, freelance project, or question? Send a message or reach out
            directly.
          </p>

          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between gap-2">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors min-w-0"
              >
                <Mail size={16} className="text-foreground shrink-0" />
                <span className="truncate">{siteConfig.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground hover:bg-muted transition-colors shrink-0"
                aria-label="Copy email address"
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github size={16} className="text-foreground shrink-0" />
              <span>{siteConfig.githubHandle}</span>
            </a>

            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Linkedin size={16} className="text-foreground shrink-0" />
              <span className="truncate">{siteConfig.linkedinHandle}</span>
            </a>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="md:col-span-3 rounded-xl border border-border bg-card p-6 md:p-8 space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field
              id="contact-name"
              label="Name"
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={update("name")}
              required
            />
            <Field
              id="contact-email"
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={update("email")}
              required
            />
          </div>

          <Field
            id="contact-subject"
            label="Subject"
            type="text"
            placeholder="Role, project, or inquiry"
            value={form.subject}
            onChange={update("subject")}
          />

          <div>
            <label
              htmlFor="contact-message"
              className="block font-mono text-xs uppercase tracking-wider text-muted-foreground mb-2"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              required
              placeholder="Tell me about the role or project..."
              value={form.message}
              onChange={update("message")}
              className="w-full rounded-md bg-background border border-border px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-foreground transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex items-center gap-2 rounded-md bg-primary text-primary-foreground px-5 py-2.5 text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === "loading" ? (
              <>
                Sending <Loader2 size={15} className="animate-spin" />
              </>
            ) : (
              <>
                Send message <Send size={15} />
              </>
            )}
          </button>

          {status === "success" && (
            <p className="flex items-center gap-2 text-sm text-foreground" role="status">
              <CheckCircle2 size={16} /> Message sent — I&apos;ll get back to you soon.
            </p>
          )}
          {status === "error" && (
            <p className="flex items-center gap-2 text-sm text-red-400" role="alert">
              <AlertCircle size={16} /> {errorMsg}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  type,
  placeholder,
  value,
  onChange,
  required,
}: {
  id: string;
  label: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block font-mono text-xs uppercase tracking-wider text-muted-foreground mb-2"
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full rounded-md bg-background border border-border px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-foreground transition-colors"
      />
    </div>
  );
}
