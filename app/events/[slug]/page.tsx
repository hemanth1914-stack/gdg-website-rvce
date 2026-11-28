import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Clock,
  Globe,
  MapPin,
  Users,
} from "lucide-react";
import { TransitionLink } from "@/components/TransitionLink";
import { Avatar } from "@/components/Avatar";
import {
  events,
  formatDateParts,
  getEventBySlug,
  REFERENCE_DATE,
} from "@/data/events";
import { ACCENT_STYLES, EVENT_TYPE_ACCENT } from "@/lib/styles";

export function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    return { title: "Event not found · GDG RVCE" };
  }

  return {
    title: `${event.title} · GDG RVCE`,
    description: event.shortDescription,
  };
}

async function EventDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  const isPast = event.date < REFERENCE_DATE;
  const dateParts = formatDateParts(event.date);
  const accent = ACCENT_STYLES[EVENT_TYPE_ACCENT[event.type]];

  return (
    <div
      className={`mx-auto max-w-[1152px] px-4 py-10 sm:px-6 sm:py-14 ${
        isPast ? "" : "pb-24 md:pb-14"
      }`}
    >
      <TransitionLink
        href="/events"
        className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-muted transition-colors hover:text-text"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Events</span>
      </TransitionLink>

      {/* Hero header + Banner/Colour strip */}
      <header className="mt-6 space-y-5">
        {event.banner ? (
          <div
            style={{ viewTransitionName: `event-banner-${event.slug}` }}
            className="relative h-56 w-full overflow-hidden rounded-2xl border border-border bg-surface-2 shadow-xs sm:h-72"
          >
            <Image
              src={event.banner}
              alt={`${event.title} banner`}
              fill
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="object-cover"
              priority
            />
          </div>
        ) : (
          <div
            style={{ viewTransitionName: `event-banner-${event.slug}` }}
            className={`flex h-40 w-full flex-col justify-between rounded-2xl border border-border p-6 shadow-xs sm:h-52 sm:p-8 ${accent.bannerBg}`}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 font-mono text-xs font-medium text-text shadow-xs">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                  aria-hidden="true"
                />
                {event.type}
              </span>
              <span className="font-mono text-sm font-medium text-text">
                {dateParts.monthShort} {dateParts.day}, {dateParts.year}
              </span>
            </div>
            <p className="font-mono text-xs tracking-wider text-muted uppercase">
              {event.startTime} – {event.endTime}
            </p>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium ${accent.badge}`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
              aria-hidden="true"
            />
            {event.type}
          </span>
          <span className="rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-xs text-muted">
            {isPast ? "Past event" : "Upcoming"}
          </span>
        </div>

        <h1 className="max-w-3xl font-serif text-4xl leading-[1.12] font-medium tracking-tight text-text sm:text-5xl">
          {event.title}
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {event.shortDescription}
        </p>
      </header>

      {/* Main layout: Content + Info Panel */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Info Panel (shown first on mobile, right sidebar on desktop) */}
        <aside className="lg:order-2 lg:col-span-4">
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-xs">
            <p className="font-mono text-xs tracking-wider text-muted uppercase">
              Event details
            </p>

            <dl className="mt-5 space-y-4">
              <div className="flex items-start gap-3">
                <Calendar
                  className="mt-0.5 h-4 w-4 shrink-0 text-blue"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-mono text-[11px] tracking-wider text-muted uppercase">
                    Date
                  </dt>
                  <dd className="text-sm font-medium text-text">
                    {dateParts.weekdayShort}, {dateParts.full}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-red"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-mono text-[11px] tracking-wider text-muted uppercase">
                    Time
                  </dt>
                  <dd className="text-sm font-medium text-text">
                    {event.startTime} – {event.endTime}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Users
                  className="mt-0.5 h-4 w-4 shrink-0 text-green"
                  aria-hidden="true"
                />
                <div>
                  <dt className="font-mono text-[11px] tracking-wider text-muted uppercase">
                    Mode
                  </dt>
                  <dd className="text-sm font-medium text-text">
                    {event.mode}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                {event.mode === "Online" ? (
                  <Globe
                    className="mt-0.5 h-4 w-4 shrink-0 text-yellow"
                    aria-hidden="true"
                  />
                ) : (
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-yellow"
                    aria-hidden="true"
                  />
                )}
                <div>
                  <dt className="font-mono text-[11px] tracking-wider text-muted uppercase">
                    {event.mode === "Online" ? "Platform" : "Venue"}
                  </dt>
                  <dd className="text-sm font-medium text-text">
                    {event.venue}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-6 border-t border-border pt-5">
              {isPast ? (
                <div className="inline-flex w-full items-center justify-center rounded-xl border border-border bg-surface-2 px-4 py-2.5 text-sm font-medium text-muted">
                  Registration closed
                </div>
              ) : (
                <a
                  href={event.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1A73E8] px-5 py-3 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#155CC0]"
                >
                  <span>Register</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </aside>

        {/* Left Content Column */}
        <div className="space-y-10 lg:order-1 lg:col-span-8">
          {/* Recap (for past events) */}
          {isPast && event.recap && (
            <section
              aria-labelledby="recap-heading"
              className="rounded-2xl border border-border bg-surface-2 p-6 shadow-xs sm:p-8"
            >
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-brand-blue" />
                <span className="h-2 w-2 rounded-full bg-brand-red" />
                <span className="h-2 w-2 rounded-full bg-brand-yellow" />
                <span className="h-2 w-2 rounded-full bg-brand-green" />
              </div>
              <h2
                id="recap-heading"
                className="mt-3 font-serif text-2xl font-medium text-text"
              >
                Session recap
              </h2>
              <p className="mt-3 text-base leading-relaxed text-text">
                {event.recap}
              </p>
            </section>
          )}

          {/* About */}
          <section
            aria-labelledby="about-heading"
            className="rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8"
          >
            <h2
              id="about-heading"
              className="font-serif text-2xl font-medium text-text"
            >
              About
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
              {event.description.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* Agenda */}
          <section
            aria-labelledby="agenda-heading"
            className="rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8"
          >
            <h2
              id="agenda-heading"
              className="font-serif text-2xl font-medium text-text"
            >
              Agenda
            </h2>

            <ol className="relative mt-6 space-y-6 border-l border-border pl-6">
              {event.agenda.map((item) => (
                <li key={`${item.time}-${item.title}`} className="relative">
                  <span
                    className={`absolute top-1.5 -left-[29px] h-2.5 w-2.5 rounded-full ring-4 ring-surface ${accent.dot}`}
                    aria-hidden="true"
                  />
                  <p className="font-mono text-xs font-medium text-blue">
                    {item.time}
                  </p>
                  <p className="mt-1 text-base font-medium text-text">
                    {item.title}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* Speakers */}
          <section
            aria-labelledby="speakers-heading"
            className="rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8"
          >
            <h2
              id="speakers-heading"
              className="font-serif text-2xl font-medium text-text"
            >
              Speakers
            </h2>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {event.speakers.map((speaker) => (
                <div
                  key={speaker.name}
                  className="flex items-center gap-4 rounded-xl border border-border bg-background p-4"
                >
                  <Avatar name={speaker.name} size="md" />
                  <div>
                    <p className="font-serif text-lg font-medium text-text">
                      {speaker.name}
                    </p>
                    <p className="text-xs text-muted">{speaker.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Sticky mobile bottom bar for upcoming events */}
      {!isPast && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface px-4 py-3 shadow-sm md:hidden">
          <div className="mx-auto flex max-w-[1152px] items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate font-serif text-sm font-medium text-text">
                {event.title}
              </p>
              <p className="font-mono text-xs text-muted">
                {dateParts.monthShort} {dateParts.day} · {event.startTime}
              </p>
            </div>
            <a
              href={event.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#1A73E8] px-4 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#155CC0]"
            >
              <span>Register</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1152px] px-4 py-12 text-base text-muted sm:px-6">
          Loading event details…
        </div>
      }
    >
      <EventDetailContent params={params} />
    </Suspense>
  );
}
