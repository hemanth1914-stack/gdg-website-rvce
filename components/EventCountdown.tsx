"use client";

import { useSyncExternalStore } from "react";
import { Clock } from "lucide-react";

interface EventCountdownProps {
  date: string;
  startTime: string;
  endTime: string;
  className?: string;
}

function parseEventDateTime(dateStr: string, timeStr: string): Date {
  const [year, month, day] = dateStr.split("-").map(Number);
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  let hours = 0;
  let minutes = 0;
  if (match) {
    let h = parseInt(match[1], 10);
    const m = parseInt(match[2], 10);
    const ampm = match[3].toUpperCase();
    if (ampm === "PM" && h < 12) h += 12;
    if (ampm === "AM" && h === 12) h = 0;
    hours = h;
    minutes = m;
  }
  return new Date(year, month - 1, day, hours, minutes, 0);
}

let cachedNow = typeof window !== "undefined" ? Date.now() : 0;
const subscribers = new Set<() => void>();
let intervalTimer: ReturnType<typeof setInterval> | null = null;

function handleTick() {
  cachedNow = Date.now();
  subscribers.forEach((callback) => callback());
}

const timeStore = {
  subscribe(callback: () => void) {
    subscribers.add(callback);
    if (!intervalTimer) {
      // Set initial value immediately upon first subscriber mount
      cachedNow = Date.now();
      intervalTimer = setInterval(handleTick, 1000);
    }
    return () => {
      subscribers.delete(callback);
      if (subscribers.size === 0 && intervalTimer) {
        clearInterval(intervalTimer);
        intervalTimer = null;
      }
    };
  },
  getSnapshot() {
    return cachedNow;
  },
  getServerSnapshot() {
    return 0;
  },
};

export function EventCountdown({
  date,
  startTime,
  endTime,
  className = "",
}: EventCountdownProps) {
  const nowMs = useSyncExternalStore(
    timeStore.subscribe,
    timeStore.getSnapshot,
    timeStore.getServerSnapshot
  );

  if (!nowMs) {
    return null;
  }

  const startDate = parseEventDateTime(date, startTime);
  let endDate = parseEventDateTime(date, endTime);
  if (endDate <= startDate) {
    endDate = new Date(endDate.getTime() + 24 * 60 * 60 * 1000);
  }

  const startMs = startDate.getTime();
  const endMs = endDate.getTime();

  // If event has ended: hide countdown
  if (nowMs >= endMs) {
    return null;
  }

  // If happening now:
  if (nowMs >= startMs && nowMs < endMs) {
    return (
      <span
        role="status"
        aria-label="Happening now"
        className={`inline-flex items-center gap-1.5 rounded-full border border-brand-green/30 bg-brand-green/10 px-2.5 py-0.5 font-mono text-xs font-medium text-[#137333] dark:text-[#81C995] ${className}`}
      >
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75 animate-ping motion-reduce:hidden" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-green" />
        </span>
        <span>Happening now</span>
      </span>
    );
  }

  // Before event starts: countdown in days, hours, minutes
  const diff = startMs - nowMs;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  const ariaLabel = `${days} ${days === 1 ? "day" : "days"}, ${hours} ${
    hours === 1 ? "hour" : "hours"
  }, ${minutes} ${minutes === 1 ? "minute" : "minutes"} until the event`;

  return (
    <span
      role="timer"
      aria-label={ariaLabel}
      className={`inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2 px-2.5 py-0.5 font-mono text-xs text-text ${className}`}
    >
      <Clock className="h-3 w-3 shrink-0 text-muted" aria-hidden="true" />
      <span>
        <span className="font-semibold text-text">{days}</span>
        <span className="text-muted">d </span>
        <span className="font-semibold text-text">{hours}</span>
        <span className="text-muted">h </span>
        <span className="font-semibold text-text">{minutes}</span>
        <span className="text-muted">m</span>
      </span>
    </span>
  );
}
