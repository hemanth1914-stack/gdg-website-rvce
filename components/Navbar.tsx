"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { LogoPlaceholder } from "@/components/LogoPlaceholder";
import { ThemeToggle } from "@/components/ThemeToggle";
import { TransitionLink } from "@/components/TransitionLink";
import { siteConfig } from "@/data/site";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/team", label: "Team" },
];

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header
      id="site-navbar"
      className="sticky top-0 z-40 border-b border-border bg-background"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <TransitionLink
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex min-h-11 items-center gap-3 rounded-lg text-text"
        >
          <LogoPlaceholder />
          <span className="font-sans text-base font-medium tracking-tight sm:text-lg">
            {siteConfig.name}
          </span>
        </TransitionLink>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {navLinks.map((link) => {
            const active = isActivePath(pathname, link.href);
            return (
              <TransitionLink
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex min-h-11 items-center rounded-sm px-1 text-sm font-medium transition-colors ${
                  active
                    ? "text-text underline decoration-blue decoration-2 underline-offset-8"
                    : "text-muted hover:text-text"
                }`}
              >
                {link.label}
              </TransitionLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={siteConfig.joinUrl}
            className="hidden min-h-11 items-center justify-center rounded-xl bg-[#1A73E8] px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#155CC0] md:inline-flex"
          >
            Join us
          </a>

          <ThemeToggle />

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface text-text shadow-xs transition-colors hover:bg-surface-2 md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-panel"
          className="w-full border-t border-border bg-background px-4 py-4 sm:px-6 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const active = isActivePath(pathname, link.href);
              return (
                <TransitionLink
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-11 items-center rounded-xl px-3 py-2.5 text-base font-medium transition-colors ${
                    active
                      ? "bg-surface text-text underline decoration-blue decoration-2 underline-offset-6"
                      : "text-muted hover:bg-surface-2 hover:text-text"
                  }`}
                >
                  {link.label}
                </TransitionLink>
              );
            })}
            <a
              href={siteConfig.joinUrl}
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[#1A73E8] px-4 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#155CC0]"
            >
              Join us
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
