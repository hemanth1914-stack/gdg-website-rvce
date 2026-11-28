import { ArrowLeft, CalendarX2 } from "lucide-react";
import { TransitionLink } from "@/components/TransitionLink";

export default function EventNotFound() {
  return (
    <div className="mx-auto max-w-[1152px] px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-xl rounded-2xl border border-border bg-surface p-8 text-center shadow-xs sm:p-10">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-surface-2 text-muted">
          <CalendarX2 className="h-6 w-6" aria-hidden="true" />
        </span>

        <p className="mt-5 font-mono text-xs tracking-widest text-muted uppercase">
          404 · Event not found
        </p>
        <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-text sm:text-4xl">
          We couldn&apos;t find that event.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          The link may have changed, or that session hasn&apos;t been posted
          yet. Browse all upcoming and past events below.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <TransitionLink
            href="/events"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1A73E8] px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#155CC0]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to all events</span>
          </TransitionLink>
          <TransitionLink
            href="/"
            className="inline-flex items-center justify-center rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-medium text-text transition-colors hover:bg-surface-2"
          >
            Go home
          </TransitionLink>
        </div>
      </div>
    </div>
  );
}
