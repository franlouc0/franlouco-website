"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { IconDeviceDesktop, IconMoon, IconSun } from "@tabler/icons-react";

const themes = [
  { id: "dark", label: "Dark", icon: IconMoon },
  { id: "light", label: "Light", icon: IconSun },
  { id: "system", label: "System", icon: IconDeviceDesktop },
] as const;

function useMounted() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export function ThemeToggle({ size = "md", layout = "icon" }: { size?: "md" | "lg"; layout?: "icon" | "row" }) {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();

  const active = mounted
    ? themes.find((item) => item.id === theme) ?? themes[0]
    : themes[0];
  const Icon = active.icon;

  function cycleTheme() {
    const index = themes.findIndex((item) => item.id === active.id);
    setTheme(themes[(index + 1) % themes.length].id);
  }

  if (layout === "row") {
    return (
      <button
        type="button"
        onClick={cycleTheme}
        aria-label={`Appearance, ${active.label}`}
        className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm font-medium text-zinc-800 hover:bg-zinc-100 dark:text-zinc-100 dark:hover:bg-zinc-800"
      >
        <Icon size={18} stroke={1.75} aria-hidden="true" />
        Appearance
        <span className="ml-auto text-xs font-semibold text-zinc-500 dark:text-zinc-400">{active.label}</span>
      </button>
    );
  }

  return (
    <div className="group relative">
      <button
        type="button"
        onClick={cycleTheme}
        aria-label={active.label}
        className={`flex items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100 ${
          size === "lg" ? "h-10 w-10" : "h-8 w-8"
        }`}
      >
        <Icon size={16} stroke={1.75} aria-hidden="true" />
      </button>
      <span
        role="tooltip"
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-full z-50 mt-2 hidden whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2 py-1 text-[11px] font-semibold text-zinc-700 opacity-0 shadow-lg transition-opacity group-hover:opacity-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 lg:block"
      >
        {active.label}
      </span>
    </div>
  );
}
