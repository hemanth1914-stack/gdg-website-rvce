import type { Metadata } from "next";
import { EventsBrowser } from "@/components/EventsBrowser";
import { Reveal } from "@/components/Reveal";
import { getPastEvents, getUpcomingEvents } from "@/data/events";

export const metadata: Metadata = {
  title: "Events · GDG RVCE",
  description:
    "Explore upcoming and past workshops, study jams, talks, hackathons, and meetups at GDG RVCE.",
};

export default function EventsPage() {
  const upcomingEvents = getUpcomingEvents();
  const pastEvents = getPastEvents();

  return (
    <div className="mx-auto max-w-[1152px] space-y-10 px-4 py-12 sm:px-6 sm:py-16">
      <Reveal variant="fade-up">
        <header className="max-w-2xl space-y-3">
          <p className="font-mono text-xs tracking-widest text-muted uppercase">
            Sessions &amp; Recaps
          </p>
          <h1 className="font-serif text-4xl font-medium tracking-tight text-text sm:text-5xl">
            Events
          </h1>
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            Join upcoming hands-on sessions around campus or browse recaps from
            recent workshops, talks, and meetups.
          </p>
        </header>
      </Reveal>

      <EventsBrowser
        upcomingEvents={upcomingEvents}
        pastEvents={pastEvents}
      />
    </div>
  );
}
