"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return (
      <button
        type="button"
        aria-label="Toggle colour theme"
        className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-muted shadow-xs"
      >
        <span className="h-4 w-4" aria-hidden="true" />
      </button>
    );
  }

  const isDark = resolvedTheme === "dark";
  const nextTheme = isDark ? "light" : "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button
      type="button"
      onClick={() => setTheme(nextTheme)}
      aria-label={label}
      title={label}
      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface text-text shadow-xs transition-colors hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue"
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-yellow" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-muted" aria-hidden="true" />
      )}
    </button>
  );
}
