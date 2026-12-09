"use client";

import { useMemo, useState } from "react";
import { categoryOrder, getCategories, type Category, type Project } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import { ProjectCard } from "@/components/media/ProjectCard";

interface CategoryFilterProps {
  projects: Project[];
  locale: Locale;
  labels: { all: string; filter: string; empty: string; view: string };
}

type Filter = Category | "all";

/** Filtro por categoría en píldoras + cuadrícula escalonada de resultados. */
export function CategoryFilter({ projects, locale, labels }: CategoryFilterProps) {
  const [active, setActive] = useState<Filter>("all");

  const counts = useMemo(() => {
    const map = new Map<Category, number>();
    for (const p of projects) map.set(p.category, (map.get(p.category) ?? 0) + 1);
    return map;
  }, [projects]);

  const visible = active === "all" ? projects : projects.filter((p) => p.category === active);
  const options: { value: Filter; label: string; count: number }[] = [
    { value: "all", label: labels.all, count: projects.length },
    ...categoryOrder.map((c) => ({ value: c, label: getCategories(locale)[c], count: counts.get(c) ?? 0 })),
  ];

  return (
    <>
      <div
        role="group"
        aria-label={labels.filter}
        className="-mx-[var(--gutter)] mb-14 flex gap-2 overflow-x-auto px-[var(--gutter)] pb-2 [scrollbar-width:none] md:mb-20"
      >
        {options.map((o) => {
          const selected = active === o.value;
          return (
            <button
              key={o.value}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(o.value)}
              className={`flex shrink-0 cursor-pointer items-center gap-2.5 rounded-full border px-5 py-2.5 text-xs uppercase tracking-[0.16em] transition-colors duration-500 ease-cine ${
                selected ? "border-accent/60 bg-accent/10 text-fg" : "border-line text-muted hover:text-fg"
              }`}
            >
              {o.label}
              <span className={`tabular-nums ${selected ? "text-accent" : "text-muted"}`}>{o.count}</span>
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <p className="py-20 text-muted">{labels.empty}</p>
      ) : (
        <ul key={active} className="grid gap-x-8 gap-y-16 md:grid-cols-2 md:gap-y-24">
          {visible.map((p, i) => (
            <li key={p.slug} className={`reveal ${i % 2 === 1 ? "md:mt-32" : ""}`} style={{ animationDelay: `${i * 80}ms` }}>
              <ProjectCard project={p} locale={locale} index={i} viewLabel={labels.view} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
