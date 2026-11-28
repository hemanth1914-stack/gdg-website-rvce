import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { TeamGrid } from "@/components/TeamGrid";
import { teamMembers } from "@/data/team";
import { Reveal } from "@/components/Reveal";
import { TransitionLink } from "@/components/TransitionLink";

export const metadata: Metadata = {
  title: "Team · GDG RVCE",
  description:
    "Meet the student leads and organisers behind GDG RVCE at RV College of Engineering.",
};

export default function TeamPage() {
  return (
    <div className="mx-auto max-w-[1152px] space-y-12 px-4 py-12 sm:px-6 sm:py-16">
      <Reveal variant="fade-up">
        <header className="max-w-2xl space-y-3">
          <p className="font-mono text-xs tracking-widest text-muted uppercase">
            Organisers
          </p>
          <h1 className="font-serif text-4xl font-medium tracking-tight text-text sm:text-5xl">
            Team
          </h1>
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            Meet the student leads behind GDG RVCE who host workshops, write
            beginner guides, and keep campus sessions welcoming.
          </p>
        </header>
      </Reveal>

      <TeamGrid members={teamMembers} />

      <Reveal variant="zoom-in">
        <section
          aria-labelledby="join-team-heading"
          className="rounded-2xl border border-border bg-brand-green/[0.06] p-8 shadow-xs sm:p-10 dark:bg-brand-green/[0.1]"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-brand-blue" />
                <span className="h-2 w-2 rounded-full bg-brand-red" />
                <span className="h-2 w-2 rounded-full bg-brand-yellow" />
                <span className="h-2 w-2 rounded-full bg-brand-green" />
              </div>
              <h2
                id="join-team-heading"
                className="font-serif text-2xl font-medium tracking-tight text-text sm:text-3xl"
              >
                Want to join the team? Come to an event and say hi.
              </h2>
            </div>

            <TransitionLink
              href="/events"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#1A73E8] px-5 py-3 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#155CC0]"
            >
              <span>See events</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </TransitionLink>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
