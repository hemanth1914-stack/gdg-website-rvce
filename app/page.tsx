import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Clock,
  Cloud,
  Code2,
  Compass,
  Globe,
  MapPin,
  MoonStar,
  Presentation,
  Rocket,
  Sparkles,
  Terminal,
  Users,
  Wrench,
} from "lucide-react";
import { SocialIcon } from "@/components/SocialIcon";
import { EventCountdown } from "@/components/EventCountdown";
import { Reveal } from "@/components/Reveal";
import { StaggerGroup } from "@/components/StaggerGroup";
import { HeroHeadlineScroll } from "@/components/HeroHeadlineScroll";
import { HeroDotField } from "@/components/HeroDotField";
import { TransitionLink } from "@/components/TransitionLink";
import { TiltCard } from "@/components/TiltCard";
import {
  formatDateParts,
  getPastEvents,
  getUpcomingEvents,
} from "@/data/events";
import {
  type BentoPillar,
  siteConfig,
  type WhatWeDoTile,
} from "@/data/site";
import {
  ACCENT_STYLES,
  CARD_LIFT_CLASS,
  EVENT_TYPE_ACCENT,
} from "@/lib/styles";

const PILLAR_ICONS: Record<BentoPillar["icon"], typeof Wrench> = {
  wrench: Wrench,
  book: BookOpen,
  moon: MoonStar,
  terminal: Terminal,
  rocket: Rocket,
  presentation: Presentation,
};

const WHAT_WE_DO_ICONS: Record<WhatWeDoTile["icon"], typeof Code2> = {
  code: Code2,
  cloud: Cloud,
  sparkles: Sparkles,
  users: Users,
  compass: Compass,
};

export default function Home() {
  const upcomingEvents = getUpcomingEvents();
  const nextEvent = upcomingEvents[0];
  const pastEvents = getPastEvents();
  const latestRecap = pastEvents[0];

  return (
    <div className="relative w-full">
      {/* 1. HERO - Full screen width with edge-to-edge dot field background */}
      <section
        aria-labelledby="hero-heading"
        className="relative w-full overflow-hidden pt-12 pb-10 sm:pt-16 sm:pb-12"
      >
        <HeroDotField />

        <div className="mx-auto max-w-[1152px] px-4 sm:px-6 grid gap-10 lg:grid-cols-12 lg:items-center py-2">
          <HeroHeadlineScroll id="hero-headline-block" className="relative z-10 space-y-6 lg:col-span-6">
            <p className="font-mono text-xs tracking-wider text-muted">
              {siteConfig.hero.label}
            </p>

            <h1
              id="hero-heading"
              className="font-serif text-4xl leading-[1.1] font-medium tracking-tight text-text sm:text-5xl lg:text-[3.35rem]"
            >
              {siteConfig.hero.headline}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {siteConfig.hero.subline}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={siteConfig.joinUrl}
                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#1A73E8] px-5 py-3 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#155CC0]"
              >
                {siteConfig.hero.primaryCta}
              </a>
              <TransitionLink
                href="/events"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-medium text-text shadow-xs transition-colors hover:bg-surface-2"
              >
                <span>{siteConfig.hero.secondaryCta}</span>
                <ArrowRight className="h-4 w-4 text-muted" aria-hidden="true" />
              </TransitionLink>
            </div>
          </HeroHeadlineScroll>

          <div className="relative z-10 lg:col-span-6">
            <h2 className="sr-only">Community Pillars</h2>
            <StaggerGroup
              variant="zoom-in"
              className="grid grid-cols-1 gap-3.5 sm:grid-cols-2"
            >
              {siteConfig.heroPillars.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.icon];
                const accent = ACCENT_STYLES[pillar.accent];

                return (
                  <TiltCard
                    key={pillar.title}
                    maxTilt={8}
                    accent={pillar.accent}
                    className="h-full rounded-2xl border border-border bg-surface p-5 shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`tilt-layer-2 inline-flex h-9 w-9 items-center justify-center rounded-xl ${accent.badge}`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span
                        className={`tilt-layer-2 h-2.5 w-2.5 rounded-full ${accent.dot}`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="tilt-layer-1 mt-4 font-serif text-xl font-medium text-text">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-base leading-relaxed text-muted">
                      {pillar.description}
                    </p>
                  </TiltCard>
                );
              })}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* REST OF PAGE CONTENT */}
      <div className="mx-auto max-w-[1152px] space-y-20 px-4 pb-12 sm:space-y-24 sm:px-6 sm:pb-16 pt-10 sm:pt-12">

      {/* 2. FEATURED EVENT */}
      <section aria-labelledby="featured-event-heading" className="space-y-5">
        <Reveal variant="fade-up">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs tracking-widest text-muted uppercase">
                Next up
              </p>
              <h2
                id="featured-event-heading"
                className="mt-1.5 font-serif text-3xl font-medium tracking-tight text-text"
              >
                Featured upcoming event
              </h2>
            </div>
            <TransitionLink
              href="/events"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-medium text-blue hover:underline"
            >
              <span>View all events</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </TransitionLink>
          </div>
        </Reveal>

        {nextEvent ? (
          (() => {
            const dateParts = formatDateParts(nextEvent.date);
            const typeAccent = ACCENT_STYLES[EVENT_TYPE_ACCENT[nextEvent.type]];

            return (
              <Reveal variant="zoom-in">
                <article
                  className={`rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8 ${CARD_LIFT_CLASS}`}
                >
                  <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                      <div
                        style={{
                          viewTransitionName: `event-banner-${nextEvent.slug}`,
                        }}
                        className="flex w-20 shrink-0 flex-col items-center justify-center rounded-2xl border border-border bg-surface-2 px-3 py-3 text-center"
                      >
                        <span className="font-mono text-xs font-medium tracking-wider text-blue">
                          {dateParts.monthShort}
                        </span>
                        <span className="font-serif text-3xl leading-none font-medium text-text">
                          {dateParts.day}
                        </span>
                        <span className="mt-1 font-mono text-[11px] text-muted">
                          {dateParts.weekdayShort}
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-xs font-medium ${typeAccent.badge}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${typeAccent.dot}`}
                              aria-hidden="true"
                            />
                            {nextEvent.type}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-2 px-2.5 py-0.5 font-mono text-xs text-muted">
                            {nextEvent.mode === "Online" ? (
                              <Globe className="h-3 w-3" aria-hidden="true" />
                            ) : (
                              <MapPin className="h-3 w-3" aria-hidden="true" />
                            )}
                            {nextEvent.mode}
                          </span>
                          <EventCountdown
                            date={nextEvent.date}
                            startTime={nextEvent.startTime}
                            endTime={nextEvent.endTime}
                          />
                        </div>

                        <h3 className="font-serif text-2xl font-medium tracking-tight text-text sm:text-3xl">
                          <TransitionLink
                            href={`/events/${nextEvent.slug}`}
                            isSharedTransition
                            className="rounded-sm hover:text-blue"
                          >
                            {nextEvent.title}
                          </TransitionLink>
                        </h3>

                        <p className="max-w-2xl text-base leading-relaxed text-muted">
                          {nextEvent.shortDescription}
                        </p>

                        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm text-muted">
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-4 w-4 text-muted" aria-hidden="true" />
                            {nextEvent.startTime} – {nextEvent.endTime}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            {nextEvent.mode === "Online" ? (
                              <Globe className="h-4 w-4 text-muted" aria-hidden="true" />
                            ) : (
                              <MapPin className="h-4 w-4 text-muted" aria-hidden="true" />
                            )}
                            {nextEvent.venue}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <a
                        href={nextEvent.registrationUrl}
                        className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-[#1A73E8] px-5 py-3 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#155CC0] md:w-auto"
                      >
                        Register
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })()
        ) : (
          <Reveal variant="zoom-in">
            <div className="rounded-2xl border border-border bg-surface p-8 shadow-xs">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-2 text-muted">
                  <Calendar className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="space-y-2">
                  <p className="text-base text-text">
                    Nothing is scheduled right now. Check back soon, or look at
                    past events below.
                  </p>
                  <a
                    href="#latest-recap"
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-blue hover:underline"
                  >
                    <span>Jump to latest recap</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </section>

      {/* 3. WHAT WE DO */}
      <section aria-labelledby="what-we-do-heading" className="space-y-5">
        <Reveal variant="fade-up">
          <div>
            <p className="font-mono text-xs tracking-widest text-muted uppercase">
              What we do
            </p>
            <h2
              id="what-we-do-heading"
              className="mt-1.5 font-serif text-3xl font-medium tracking-tight text-text"
            >
              Calm spaces to learn by making
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {siteConfig.whatWeDo.map((tile, index) => {
            const Icon = WHAT_WE_DO_ICONS[tile.icon];
            const accent = ACCENT_STYLES[tile.accent];
            const spanClasses =
              tile.span === "wide"
                ? index === siteConfig.whatWeDo.length - 1
                  ? "md:col-span-2 lg:col-span-2"
                  : "lg:col-span-2"
                : "";
            const maxTilt = tile.span === "wide" ? 5 : 8;

            return (
              <Reveal
                key={tile.title}
                variant="zoom-in"
                delay={index * 40}
                className={`h-full ${spanClasses}`}
              >
                <TiltCard
                  maxTilt={maxTilt}
                  accent={tile.accent}
                  className="flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-6 shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`tilt-layer-2 inline-flex h-10 w-10 items-center justify-center rounded-xl ${accent.badge}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span
                      className={`tilt-layer-2 h-2.5 w-2.5 rounded-full ${accent.dot}`}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-6 space-y-2">
                    <h3 className="tilt-layer-1 font-serif text-xl font-medium text-text">
                      {tile.title}
                    </h3>
                    <p className="text-base leading-relaxed text-muted">
                      {tile.description}
                    </p>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 4. LATEST RECAP */}
      {latestRecap && (
        <section
          id="latest-recap"
          aria-labelledby="latest-recap-heading"
          className="space-y-5"
        >
          <Reveal variant="fade-up">
            <div>
              <p className="font-mono text-xs tracking-widest text-muted uppercase">
                Latest recap
              </p>
              <h2
                id="latest-recap-heading"
                className="mt-1.5 font-serif text-3xl font-medium tracking-tight text-text"
              >
                From our recent session
              </h2>
            </div>
          </Reveal>

          <Reveal variant="zoom-out">
            <article className="group grid overflow-hidden rounded-2xl border border-border bg-surface shadow-xs transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.015] hover:border-blue/40 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:scale-100 md:grid-cols-[260px_1fr] dark:hover:border-blue/50">
              <div
                style={{
                  viewTransitionName: `event-banner-${latestRecap.slug}`,
                }}
                className="flex flex-col justify-between border-b border-border bg-surface-2 p-6 transition-colors duration-300 group-hover:bg-surface-2/80 md:border-r md:border-b-0"
              >
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-brand-blue transition-transform duration-300 group-hover:scale-110" />
                  <span className="h-2.5 w-2.5 rounded-full bg-brand-red transition-transform duration-300 delay-75 group-hover:scale-110" />
                  <span className="h-2.5 w-2.5 rounded-full bg-brand-yellow transition-transform duration-300 delay-100 group-hover:scale-110" />
                  <span className="h-2.5 w-2.5 rounded-full bg-brand-green transition-transform duration-300 delay-150 group-hover:scale-110" />
                </div>

                <div className="mt-8 space-y-1">
                  <p className="font-mono text-xs tracking-wider text-muted uppercase">
                    {latestRecap.type}
                  </p>
                  <p className="font-serif text-xl font-medium text-text">
                    {formatDateParts(latestRecap.date).full}
                  </p>
                  <p className="text-xs text-muted">{latestRecap.venue}</p>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-5 p-6 sm:p-8">
                <div className="space-y-2.5">
                  <h3 className="font-serif text-2xl font-medium tracking-tight text-text transition-colors duration-200 group-hover:text-blue sm:text-3xl">
                    {latestRecap.title}
                  </h3>
                  <p className="line-clamp-2 text-base leading-relaxed text-muted">
                    {latestRecap.recap}
                  </p>
                </div>

                <div>
                  <TransitionLink
                    href={`/events/${latestRecap.slug}`}
                    isSharedTransition
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-blue/10 px-4 py-2 text-sm font-medium text-blue transition-all duration-200 hover:bg-blue/15 group-hover:bg-blue/15 dark:bg-blue/15 dark:hover:bg-blue/25"
                  >
                    <span>Read the recap</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </TransitionLink>
                </div>
              </div>
            </article>
          </Reveal>
        </section>
      )}

      {/* 5. COMMUNITY LINKS */}
      <section aria-labelledby="community-links-heading" className="space-y-5">
        <Reveal variant="fade-up">
          <div>
            <p className="font-mono text-xs tracking-widest text-muted uppercase">
              Community links
            </p>
            <h2
              id="community-links-heading"
              className="mt-1.5 font-serif text-3xl font-medium tracking-tight text-text"
            >
              Find us online
            </h2>
          </div>
        </Reveal>

        <StaggerGroup
          variant="zoom-in"
          className="grid grid-cols-1 gap-3.5 sm:grid-cols-3"
        >
          {siteConfig.homeCommunityLinks.map((link) => {
            const isExternal = link.href.startsWith("http");
            return (
              <a
                key={link.name}
                href={link.href}
                aria-label={link.label}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className={`group flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4 shadow-xs transition-colors hover:bg-surface-2 ${CARD_LIFT_CLASS}`}
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-text">
                    <SocialIcon name={link.name} className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-text">{link.name}</p>
                    <p className="font-mono text-xs text-muted">{link.handle}</p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-blue"
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </StaggerGroup>
      </section>

      {/* 6. FINAL CTA */}
      <Reveal variant="zoom-in">
        <section
          aria-labelledby="final-cta-heading"
          className="group rounded-2xl border border-border bg-brand-blue/[0.06] p-8 shadow-xs transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.015] hover:border-blue/40 hover:bg-brand-blue/[0.09] hover:shadow-md motion-reduce:transition-none motion-reduce:hover:scale-100 sm:p-12 dark:bg-brand-blue/[0.1] dark:hover:border-blue/50 dark:hover:bg-brand-blue/[0.14]"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl space-y-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-brand-blue transition-transform duration-300 group-hover:scale-125" />
                <span className="h-2 w-2 rounded-full bg-brand-red transition-transform duration-300 delay-75 group-hover:scale-125" />
                <span className="h-2 w-2 rounded-full bg-brand-yellow transition-transform duration-300 delay-100 group-hover:scale-125" />
                <span className="h-2 w-2 rounded-full bg-brand-green transition-transform duration-300 delay-150 group-hover:scale-125" />
              </div>
              <h2
                id="final-cta-heading"
                className="font-serif text-3xl font-medium tracking-tight text-text sm:text-4xl"
              >
                {siteConfig.finalCta.headline}
              </h2>
              <p className="text-base leading-relaxed text-muted">
                {siteConfig.finalCta.description}
              </p>
            </div>

            <a
              href={siteConfig.joinUrl}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#1A73E8] px-6 py-3 text-sm font-medium text-white shadow-xs transition-all duration-200 hover:scale-[1.03] hover:bg-[#155CC0] hover:shadow-sm active:scale-[0.98] group-hover:shadow-sm"
            >
              <span>{siteConfig.finalCta.buttonLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </section>
      </Reveal>
      </div>
    </div>
  );
}
