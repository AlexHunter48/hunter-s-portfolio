"use client";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { ArrowUpRight } from "lucide-react";

export default function ThemeLabel() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="group inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-accent"
    >
      {isDark ? "Light" : "Dark"}
      <ArrowUpRight
        size={18}
        strokeWidth={2}
        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </button>
  );
}