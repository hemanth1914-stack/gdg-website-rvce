"use client";

import { useState } from "react";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import { Avatar } from "@/components/Avatar";
import { SocialIcon } from "@/components/SocialIcon";
import { Reveal } from "@/components/Reveal";
import { StaggerGroup } from "@/components/StaggerGroup";
import { TiltCard } from "@/components/TiltCard";
import { TEAM_GROUPS, type TeamGroup, type TeamMember } from "@/data/team";
import {
  ACCENT_STYLES,
  TEAM_GROUP_ACCENT,
} from "@/lib/styles";

const FILTER_OPTIONS: Array<"All" | TeamGroup> = ["All", ...TEAM_GROUPS];

function MemberCard({
  member,
  featured = false,
}: {
  member: TeamMember;
  featured?: boolean;
}) {
  const [expanded, setExpanded] = useState(false);
  const accent = ACCENT_STYLES[TEAM_GROUP_ACCENT[member.group]];
  const moreId = `member-more-${member.slug}`;

  const socialItems = [
    {
      platform: "LinkedIn" as const,
      href: member.links.linkedin,
      label: `LinkedIn profile of ${member.name}`,
    },
    {
      platform: "GitHub" as const,
      href: member.links.github,
      label: `GitHub profile of ${member.name}`,
    },
    {
      platform: "Instagram" as const,
      href: member.links.instagram,
      label: `Instagram profile of ${member.name}`,
    },
  ];

  return (
    <TiltCard
      as="article"
      accent={TEAM_GROUP_ACCENT[member.group]}
      maxTilt={featured ? 5 : 8}
      disabled={expanded}
      className={`flex h-full flex-col justify-between rounded-2xl border border-border bg-surface shadow-xs transition-colors ${accent.interactiveBorder} ${
        featured ? "p-7 sm:p-8" : "p-6"
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="tilt-layer-2">
            <Avatar
              name={member.name}
              photo={member.photo}
              size={featured ? "lg" : "md"}
            />
          </div>
          <span className="font-mono text-xs text-muted">{member.tag}</span>
        </div>

        <div className="mt-4 space-y-2">
          <h3
            className={`tilt-layer-1 font-serif font-normal tracking-tight text-text ${
              featured ? "text-2xl sm:text-3xl" : "text-[1.35rem]"
            }`}
          >
            {member.name}
          </h3>

          <span
            className={`tilt-layer-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-xs font-medium ${accent.badge}`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
              aria-hidden="true"
            />
            {member.role}
          </span>
        </div>

        <p className="mt-4 text-base leading-relaxed text-muted">{member.bio}</p>

        {expanded && (
          <p
            id={moreId}
            className="mt-3 rounded-xl border border-border bg-surface-2 p-3.5 text-base leading-relaxed text-text"
          >
            {member.moreNote}
          </p>
        )}
      </div>

      <div className="relative z-20 mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
        <div className="flex items-center gap-2">
          {socialItems.map((item) => (
            <a
              key={item.platform}
              href={item.href}
              aria-label={item.label}
              title={item.platform}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-muted transition-colors hover:bg-surface-2 hover:text-text"
            >
              <SocialIcon name={item.platform} className="h-4 w-4" />
            </a>
          ))}
        </div>

        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={moreId}
          aria-label={`${expanded ? "Show less" : "Show more"} bio for ${member.name}`}
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-xl border border-border bg-background px-3.5 py-2 font-mono text-xs font-medium text-text transition-colors hover:bg-surface-2"
        >
          <span>{expanded ? "Less" : "More"}</span>
          {expanded ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>
    </TiltCard>
  );
}

export function TeamGrid({ members }: { members: TeamMember[] }) {
  const [selectedGroup, setSelectedGroup] = useState<"All" | TeamGroup>("All");

  const visibleMembers =
    selectedGroup === "All"
      ? members
      : members.filter((member) => member.group === selectedGroup);

  const leadMembers = visibleMembers.filter(
    (member) => member.group === "Leads"
  );
  const otherMembers = visibleMembers.filter(
    (member) => member.group !== "Leads"
  );

  return (
    <div className="space-y-8">
      {/* Group Filter Chips */}
      <Reveal variant="fade-up">
        <div className="rounded-2xl border border-border bg-surface p-5 shadow-xs sm:p-6">
          <span className="block font-mono text-xs tracking-wider text-muted uppercase">
            Filter by group
          </span>
          <div
            role="group"
            aria-label="Filter team members by group"
            className="mt-3 flex flex-wrap gap-2"
          >
            {FILTER_OPTIONS.map((group) => {
              const isSelected = selectedGroup === group;
              const accent =
                group === "All"
                  ? ACCENT_STYLES.blue
                  : ACCENT_STYLES[TEAM_GROUP_ACCENT[group]];

              return (
                <button
                  key={group}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedGroup(group)}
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
                        group === "All" ? "bg-muted" : accent.dot
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <span>{group}</span>
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* Leads appear first in a slightly larger row */}
      {leadMembers.length > 0 && (
        <section aria-label="Chapter leads" className="space-y-4">
          <Reveal variant="fade-up">
            <h2 className="font-mono text-xs tracking-wider text-muted uppercase">
              Chapter Lead
            </h2>
          </Reveal>
          <StaggerGroup
            variant="zoom-in"
            className="grid grid-cols-1 gap-5 md:grid-cols-2"
          >
            {leadMembers.map((member) => (
              <MemberCard key={member.slug} member={member} featured />
            ))}
          </StaggerGroup>
        </section>
      )}

      {/* Domain Leads Grid */}
      {otherMembers.length > 0 && (
        <section aria-label="Team organisers" className="space-y-4">
          {leadMembers.length > 0 && (
            <Reveal variant="fade-up">
              <h2 className="font-mono text-xs tracking-wider text-muted uppercase">
                Track Leads
              </h2>
            </Reveal>
          )}
          <StaggerGroup
            variant="zoom-in"
            className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {otherMembers.map((member) => (
              <MemberCard key={member.slug} member={member} />
            ))}
          </StaggerGroup>
        </section>
      )}
    </div>
  );
}
