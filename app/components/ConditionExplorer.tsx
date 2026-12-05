"use client";

import { useMemo, useState } from "react";

import { LinkGrid } from "./LinkGrid";
import { LinkGridItem } from "./LinkGridItem";

export interface ConditionSummary {
  slug: string;
  name: string;
  explaination: string;
}

type GroupKey = "all" | "neuro" | "learning" | "anxiety" | "mood";

const GROUPS: { key: GroupKey; label: string; slugs?: string[] }[] = [
  { key: "all", label: "Tümü" },
  { key: "neuro", label: "Nörogelişimsel", slugs: ["autism", "adhd"] },
  {
    key: "learning",
    label: "Öğrenme",
    slugs: ["dyslexia", "dyscalculia"],
  },
  { key: "anxiety", label: "Kaygı & OKB", slugs: ["anxiety", "ocd"] },
  {
    key: "mood",
    label: "Duygudurum & Uyku",
    slugs: ["bipolar", "did", "insomnia"],
  },
];

export function ConditionExplorer({ items }: { items: ConditionSummary[] }) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<GroupKey>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr");
    const activeGroup = GROUPS.find((g) => g.key === group);
    return items.filter((item) => {
      if (activeGroup?.slugs && !activeGroup.slugs.includes(item.slug)) {
        return false;
      }
      if (!q) return true;
      const hay = `${item.name} ${item.explaination} ${item.slug}`.toLocaleLowerCase("tr");
      return hay.includes(q);
    });
  }, [items, query, group]);

  return (
    <div className="space-y-5">
      <div className="nd-explorer-bar rounded-2xl border p-4 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Durum veya belirti ara… (ör. dikkat, okuma, uyku, kaygı)"
            aria-label="Nöroçeşitlilik durumlarında ara"
            className="nd-search-input w-full sm:max-w-md rounded-xl border px-3.5 py-2.5 text-sm outline-hidden focus:ring-2 focus:ring-primary-light"
          />
          <span className="text-xs font-medium opacity-75 shrink-0">
            {filtered.length} / {items.length} durum gösteriliyor
          </span>
        </div>

        <div
          className="flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto pb-1 sm:pb-0"
          role="group"
          aria-label="Durum kategorisi"
        >
          {GROUPS.map((g) => {
            const count = g.slugs
              ? items.filter((i) => g.slugs?.includes(i.slug)).length
              : items.length;
            const active = group === g.key;
            return (
              <button
                key={g.key}
                type="button"
                onClick={() => setGroup(g.key)}
                aria-pressed={active}
                className={`nd-pill shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  active ? "nd-pill-active" : ""
                }`}
              >
                {g.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length > 0 ? (
        <LinkGrid>
          {filtered.map(({ slug, name, explaination }) => (
            <LinkGridItem
              key={slug}
              href={`/${slug}`}
              title={name}
              description={explaination}
            />
          ))}
        </LinkGrid>
      ) : (
        <div className="nd-explorer-bar rounded-2xl border p-8 text-center space-y-3">
          <p className="text-sm opacity-80">
            Aramanızla eşleşen bir durum bulunamadı.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setGroup("all");
            }}
            className="nd-pill nd-pill-active rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer"
          >
            Filtreleri temizle
          </button>
        </div>
      )}
    </div>
  );
}
