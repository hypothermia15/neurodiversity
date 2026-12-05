"use client";

import { useEffect, useState } from "react";

type ThemeMode = "light" | "sepia" | "dark";
const STORAGE_KEY = "nd-reading-prefs-v1";
const SCALES = [1, 1.1, 1.2] as const;

export function ReadingControls() {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [scale, setScale] = useState<number>(1);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          theme?: ThemeMode;
          scale?: number;
        };
        const t: ThemeMode =
          parsed.theme === "dark" || parsed.theme === "sepia"
            ? parsed.theme
            : "light";
        const s = SCALES.includes(parsed.scale as (typeof SCALES)[number])
          ? Number(parsed.scale)
          : 1;
        setTheme(t);
        setScale(s);
        document.documentElement.setAttribute("data-reading-theme", t);
        document.documentElement.style.setProperty(
          "--nd-font-scale",
          String(s),
        );
        return;
      }
    } catch {
      // ignore storage errors
    }
    document.documentElement.setAttribute("data-reading-theme", "light");
    document.documentElement.style.setProperty("--nd-font-scale", "1");
  }, []);

  function applyTheme(next: ThemeMode) {
    setTheme(next);
    document.documentElement.setAttribute("data-reading-theme", next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme: next, scale }));
    } catch {
      // ignore storage errors
    }
  }

  function cycleScale() {
    const idx = SCALES.indexOf(scale as (typeof SCALES)[number]);
    const next = SCALES[(idx + 1) % SCALES.length];
    setScale(next);
    document.documentElement.style.setProperty("--nd-font-scale", String(next));
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme, scale: next }));
    } catch {
      // ignore storage errors
    }
  }

  return (
    <div className="flex items-center gap-1.5">
      <div
        className="nd-theme-group inline-flex items-center rounded-full border p-0.5 text-xs font-semibold"
        role="group"
        aria-label="Okuma teması"
      >
        {(
          [
            ["light", "☀", "Açık"],
            ["sepia", "◐", "Sepya"],
            ["dark", "☾", "Koyu"],
          ] as const
        ).map(([mode, icon, label]) => (
          <button
            key={mode}
            type="button"
            onClick={() => applyTheme(mode)}
            aria-pressed={theme === mode}
            title={`${label} tema`}
            className={`nd-theme-btn rounded-full px-2 py-1 transition cursor-pointer ${
              theme === mode ? "nd-theme-active" : ""
            }`}
          >
            <span aria-hidden="true">{icon}</span>
            <span className="hidden md:inline"> {label}</span>
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={cycleScale}
        aria-label={`Yazı boyutu yüzde ${Math.round(scale * 100)}`}
        title={`Yazı boyutu: %${Math.round(scale * 100)}`}
        className={`nd-font-btn rounded-full border px-2.5 py-1 text-xs font-bold font-serif cursor-pointer transition ${
          scale > 1 ? "nd-font-scaled" : ""
        }`}
      >
        Aa
      </button>
    </div>
  );
}
