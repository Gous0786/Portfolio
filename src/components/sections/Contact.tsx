"use client";

import { useEffect, useRef, useState } from "react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { content } from "@/data/content";
import { cn } from "@/lib/utils";

const COPY_RESET_MS = 1600;

const MAIL_SUBJECT = "Let's build something";
const MAIL_BODY =
  "Hi,\n\nI came across your portfolio and wanted to get in touch about...\n\n";

function buildMailHref(email: string): string {
  const params = `subject=${encodeURIComponent(MAIL_SUBJECT)}&body=${encodeURIComponent(
    MAIL_BODY,
  )}`;
  return `mailto:${email}?${params}`;
}

/** Renders the current local time, filled in after mount to avoid hydration mismatch. */
function useLocalTime(): string | null {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      setTime(`${hh}:${mm}`);
    };

    update();
    const interval = setInterval(update, 60_000);
    return () => clearInterval(interval);
  }, []);

  return time;
}

/** Mono copy-to-clipboard control. Swaps its own label and announces the change. */
function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), COPY_RESET_MS);
    } catch {
      // Clipboard access can be denied or unavailable — fail silently, no
      // destructive fallback needed for a convenience action.
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className="label inline-flex shrink-0 items-center gap-2 border border-line-strong px-3 py-2 text-fg-dim transition-colors duration-300 hover:border-accent hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

export function Contact() {
  const { email, socials, resumeUrl } = content.profile;
  const mailHref = buildMailHref(email);
  const localTime = useLocalTime();

  return (
    <Section id="contact" eyebrow="06 / CONTACT">
      <div className="flex flex-col gap-14 md:gap-20">
        <Reveal>
          <h2 className="display-xl max-w-4xl text-balance text-fg">
            Let&rsquo;s build something
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
            <a
              href={mailHref}
              className="group relative inline-block max-w-full break-all display-lg text-fg transition-colors duration-300 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {email}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -bottom-1 h-[2px] origin-right scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:origin-left group-hover:scale-x-100"
              />
            </a>
            <CopyEmailButton email={email} />
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <nav
            aria-label="Social links"
            className="flex flex-wrap items-center gap-x-8 gap-y-4 font-mono text-xs uppercase tracking-[0.18em] sm:text-sm"
          >
            {socials.map((social, i) => {
              const isMail = social.href.startsWith("mailto:");
              return (
                <a
                  key={social.label}
                  href={social.href}
                  {...(!isMail ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                  className={cn(
                    "group inline-flex items-center gap-1.5 text-fg-dim transition-colors duration-300 hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                    i > 0 && "border-l border-line pl-8",
                  )}
                >
                  {social.label}
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    ↗
                  </span>
                </a>
              );
            })}
          </nav>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="flex flex-wrap items-center gap-6 border-t border-line pt-8">
            {resumeUrl && (
              <a
                href={resumeUrl}
                className="inline-flex items-center gap-3 border border-line-strong px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-fg transition-colors duration-300 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Download resume
              </a>
            )}
            <span className="label ml-auto">Local — {localTime ?? "--:--"}</span>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
