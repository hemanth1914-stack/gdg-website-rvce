import { TransitionLink } from "@/components/TransitionLink";
import { LogoPlaceholder } from "@/components/LogoPlaceholder";
import { SocialIcon } from "@/components/SocialIcon";
import { siteConfig } from "@/data/site";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/team", label: "Team" },
];

export function Footer() {
  return (
    <footer id="site-footer" className="border-t border-border bg-surface">
      <div className="grid h-1 w-full grid-cols-4" aria-hidden="true">
        <div className="bg-brand-blue" />
        <div className="bg-brand-red" />
        <div className="bg-brand-yellow" />
        <div className="bg-brand-green" />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <LogoPlaceholder />
              <span className="font-sans text-lg font-medium tracking-tight text-text">
                {siteConfig.name}
              </span>
            </div>
            <p className="max-w-xs text-base leading-relaxed text-muted">
              {siteConfig.shortIntro}
            </p>
          </div>

          <div>
            <p className="font-mono text-xs tracking-wider text-muted uppercase">
              Quick links
            </p>
            <ul className="mt-2 space-y-0.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <TransitionLink
                    href={link.href}
                    className="inline-flex min-h-11 items-center rounded-sm text-base text-text transition-colors hover:text-blue"
                  >
                    {link.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs tracking-wider text-muted uppercase">
              Connect
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {siteConfig.communityLinks.map((social) => {
                const isExternal = social.href.startsWith("http");
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    aria-label={social.label}
                    title={social.name}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-muted transition-colors hover:bg-surface-2 hover:text-text"
                  >
                    <SocialIcon name={social.name} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 space-y-2 border-t border-border pt-6 text-xs leading-relaxed text-muted">
          <p>
            GDG RVCE is an independent community group. Its activities and
            opinions are its own and are not an official Google product.
          </p>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <p>Sample content for the UI Design Challenge.</p>
            <p className="font-mono">
              Fonts: Newsreader, Inter, JetBrains Mono (Google Fonts). Icons:
              Lucide.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
