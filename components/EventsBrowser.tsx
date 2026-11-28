"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  Check,
  Globe,
  MapPin,
  Search,
  X,
} from "lucide-react";
import { TransitionLink } from "@/components/TransitionLink";
import {
  type CommunityEvent,
  type EventType,
  formatDateParts,
} from "@/data/events";
import {
  ACCENT_STYLES,
  CARD_LIFT_CLASS,
  EVENT_TYPE_ACCENT,
} from "@/lib/styles";
import { Reveal } from "@/components/Reveal";
import { StaggerGroup } from "@/components/StaggerGroup";

const EVENT_TYPES: Array<"All" | EventType> = [
  "All",
  "Workshop",
  "Study Jam",
  "Talk",
  "Hackathon",
  "Meetup",
];

interface EventsBrowserProps {
  upcomingEvents: CommunityEvent[];
  pastEvents: CommunityEvent[];
}

export function EventsBrowser({
  upcomingEvents,
  pastEvents,
}: EventsBrowserProps) {
  const defaultTab = upcomingEvents.length > 0 ? "upcoming" : "past";
  const [timeframe, setTimeframe] = useState<"upcoming" | "past">(defaultTab);
  const [selectedType, setSelectedType] = useState<"All" | EventType>("All");
  const [query, setQuery] = useState("");

  const activeList = timeframe === "upcoming" ? upcomingEvents : pastEvents;

  const filteredEvents = useMemo(() => {
    const trimmed = query.trim().toLowerCase();

    return activeList.filter((event) => {
      if (selectedType !== "All" && event.type !== selectedType) {
        return false;
      }

      if (!trimmed) return true;

      const haystack = [
        event.title,
        event.shortDescription,
        ...event.description,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(trimmed);
    });
  }, [activeList, query, selectedType]);

  function clearFilters() {
    setQuery("");
    setSelectedType("All");
  }

  return (
    <div className="space-y-8">
      {/* Controls */}
      <Reveal variant="fade-up">
        <div className="space-y-4 rounded-2xl border border-border bg-surface p-5 shadow-xs sm:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            {/* Search input with visible label and clear button */}
            <div className="w-full md:max-w-md">
              <label
                htmlFor="event-search"
                className="block font-mono text-xs tracking-wider text-muted uppercase"
              >
                Search events
              </label>
              <div className="relative mt-2">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <input
                  id="event-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by title or topic..."
                  className="min-h-11 w-full rounded-xl border border-border bg-background py-2.5 pr-12 pl-10 text-base text-text placeholder:text-muted focus:border-blue focus:outline-2 focus:outline-offset-2 focus:outline-blue"
                />
                {query.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-0.5 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-text"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Segmented control: Upcoming / Past */}
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs tracking-wider text-muted uppercase">
                Timeframe
              </span>
              <div
                role="group"
                aria-label="Event timeframe"
                className="inline-flex rounded-xl border border-border bg-surface-2 p-1"
              >
                {(["upcoming", "past"] as const).map((option) => {
                  const isActive = timeframe === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setTimeframe(option)}
                      className={`min-h-11 cursor-pointer rounded-lg px-4 py-2 text-sm font-medium capitalize transition-colors ${
                        isActive
                          ? "bg-surface text-text shadow-xs"
                          : "text-muted hover:text-text"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Type filter chips */}
          <div className="space-y-2 border-t border-border pt-4">
            <span className="block font-mono text-xs tracking-wider text-muted uppercase">
              Filter by type
            </span>
            <div
              role="group"
              aria-label="Filter events by type"
              className="flex flex-wrap gap-2"
            >
              {EVENT_TYPES.map((type) => {
                const isSelected = selectedType === type;
                const accent =
                  type === "All"
                    ? ACCENT_STYLES.blue
                    : ACCENT_STYLES[EVENT_TYPE_ACCENT[type]];

                return (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedType(type)}
                    className={`inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                      isSelected
                        ? `${accent.badge} font-semibold shadow-xs`
                        : "border-border bg-background text-muted hover:bg-surface-2 hover:text-text"
                    }`}
                  >
                    {isSelected ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <span
                        className={`h-2 w-2 rounded-full ${
                          type === "All" ? "bg-muted" : accent.dot
                        }`}
                        aria-hidden="true"
                      />
                    )}
                    <span>{type}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </Reveal>

      {/* Count line */}
      <p className="font-mono text-xs tracking-wider text-muted uppercase">
        Showing {filteredEvents.length}{" "}
        {filteredEvents.length === 1 ? "event" : "events"}
      </p>

      {/* Grid or Empty State */}
      {filteredEvents.length > 0 ? (
        <StaggerGroup
          variant="zoom-in"
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredEvents.map((event) => {
            const accent = ACCENT_STYLES[EVENT_TYPE_ACCENT[event.type]];
            const dateParts = formatDateParts(event.date);

            return (
              <TransitionLink
                key={event.slug}
                href={`/events/${event.slug}`}
                isSharedTransition
                className={`group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-xs ${CARD_LIFT_CLASS}`}
              >
                {event.banner ? (
                  <div
                    style={{ viewTransitionName: `event-banner-${event.slug}` }}
                    className="relative h-36 w-full overflow-hidden border-b border-border bg-surface-2"
                  >
                    <Image
                      src={event.banner}
                      alt={`${event.title} banner`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div
                    style={{ viewTransitionName: `event-banner-${event.slug}` }}
                    className={`flex h-32 flex-col justify-between border-b border-border p-5 ${accent.bannerBg}`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-0.5 font-mono text-xs font-medium text-text shadow-xs`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                          aria-hidden="true"
                        />
                        {event.type}
                      </span>
                      <span className="font-mono text-xs font-medium text-text">
                        {dateParts.monthShort} {dateParts.day}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] tracking-wider text-muted uppercase">
                      {event.startTime} – {event.endTime}
                    </p>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                  <div className="space-y-2.5">
                    {event.banner && (
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-xs font-medium ${accent.badge}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                            aria-hidden="true"
                          />
                          {event.type}
                        </span>
                      </div>
                    )}

                    <p className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{dateParts.full}</span>
                    </p>

                    <h2 className="font-serif text-xl leading-snug font-medium text-text transition-colors group-hover:text-blue">
                      {event.title}
                    </h2>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-border pt-4 text-xs text-muted">
                    <span className="inline-flex items-center gap-1.5 truncate">
                      {event.mode === "Online" ? (
                        <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span className="truncate">
                        {event.mode === "Online" ? "Online" : event.venue}
                      </span>
                    </span>

                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-blue motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </TransitionLink>
            );
          })}
        </StaggerGroup>
      ) : (
        <div className="rounded-2xl border border-border bg-surface p-10 text-center shadow-xs">
          <p className="font-serif text-2xl font-medium text-text">
            No matching events found
          </p>
          <p className="mx-auto mt-2 max-w-md text-base leading-relaxed text-muted">
            {timeframe === "upcoming" && upcomingEvents.length === 0
              ? "There are no upcoming sessions scheduled yet—try switching to Past events."
              : "No events match your current search or type filter."}
          </p>
          <button
            type="button"
            onClick={() => {
              clearFilters();
              if (activeList.length === 0) {
                setTimeframe(timeframe === "upcoming" ? "past" : "upcoming");
              }
            }}
            className="mt-5 inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl bg-[#1A73E8] px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#155CC0]"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
