import type { EventType } from "@/data/events";
import type { TeamGroup } from "@/data/team";

export type GoogleAccent = "blue" | "red" | "yellow" | "green";

export const CARD_LIFT_CLASS =
  "transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0";

export const ACCENT_STYLES: Record<
  GoogleAccent,
  {
    dot: string;
    badge: string;
    borderTop: string;
    bannerBg: string;
    interactiveBorder: string;
  }
> = {
  blue: {
    dot: "bg-brand-blue",
    badge:
      "bg-brand-blue/10 text-[#0B57D0] border border-brand-blue/20 dark:bg-brand-blue/15 dark:text-[#8AB4F8] dark:border-brand-blue/30",
    borderTop: "border-t-brand-blue",
    bannerBg: "bg-brand-blue/10 dark:bg-brand-blue/15",
    interactiveBorder: "hover:border-blue focus-within:border-blue",
  },
  red: {
    dot: "bg-brand-red",
    badge:
      "bg-brand-red/10 text-[#C5221F] border border-brand-red/20 dark:bg-brand-red/15 dark:text-[#F28B82] dark:border-brand-red/30",
    borderTop: "border-t-brand-red",
    bannerBg: "bg-brand-red/10 dark:bg-brand-red/15",
    interactiveBorder: "hover:border-red focus-within:border-red",
  },
  yellow: {
    dot: "bg-brand-yellow",
    badge:
      "bg-brand-yellow/20 text-[#654700] border border-brand-yellow/35 dark:bg-brand-yellow/15 dark:text-[#FDD663] dark:border-brand-yellow/30",
    borderTop: "border-t-brand-yellow",
    bannerBg: "bg-brand-yellow/15 dark:bg-brand-yellow/15",
    interactiveBorder: "hover:border-yellow focus-within:border-yellow",
  },
  green: {
    dot: "bg-brand-green",
    badge:
      "bg-brand-green/10 text-[#137333] border border-brand-green/20 dark:bg-brand-green/15 dark:text-[#81C995] dark:border-brand-green/30",
    borderTop: "border-t-brand-green",
    bannerBg: "bg-brand-green/10 dark:bg-brand-green/15",
    interactiveBorder: "hover:border-green focus-within:border-green",
  },
};

export const EVENT_TYPE_ACCENT: Record<EventType, GoogleAccent> = {
  Workshop: "blue",
  "Study Jam": "red",
  Hackathon: "yellow",
  Talk: "green",
  Meetup: "blue",
};

export const TEAM_GROUP_ACCENT: Record<TeamGroup, GoogleAccent> = {
  Leads: "blue",
  Development: "blue",
  "AI/ML": "red",
  "Cloud Computing": "green",
  "Competitive Programming": "yellow",
  "Open Source": "green",
  Research: "red",
  CyberSecurity: "yellow",
  Events: "blue",
};
