import { content } from "@/data/content";

/**
 * Server component. Big editorial sign-off, a mono column of socials, and a
 * bottom meta bar. Purely content-driven from `content.profile`.
 */
export function Footer() {
  const { profile } = content;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="container-x py-20 md:py-28">
        <div className="flex flex-col gap-4">
          <span className="label">Say hello</span>
          <a
            href={`mailto:${profile.email}`}
            // display-lg, not display-xl: the hero's giant size is tuned for
            // single short words, and a full name at 11vw overruns the gutter.
            // Wrapping rather than truncating, so a longer name never gets
            // silently clipped to an ellipsis.
            className="display-lg block text-balance text-fg transition-colors hover:text-fg-dim focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
          >
            {profile.name}
          </a>
        </div>

        <nav aria-label="Social links" className="mt-16 border-t border-line md:mt-24">
          <ul>
            {profile.socials.map((social) => {
              const isExternal = social.href.startsWith("http");
              return (
                <li key={social.label} className="border-b border-line">
                  <a
                    href={social.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noreferrer noopener" : undefined}
                    className="group flex items-center justify-between gap-6 py-4 font-mono text-sm text-fg-dim transition-colors hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
                  >
                    <span className="uppercase tracking-[0.1em]">{social.label}</span>
                    <span className="flex items-center gap-2 text-fg-muted transition-colors group-hover:text-fg">
                      {social.handle}
                      {isExternal && <span aria-hidden="true">↗</span>}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-16 flex flex-col gap-2 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
          <p className="label">
            © {year} {profile.name}
          </p>
          <p className="label">{profile.location}</p>
          <p className="label">Built with Next.js</p>
        </div>
      </div>
    </footer>
  );
}
