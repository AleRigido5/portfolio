"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { ADMIN_PATH } from "@/lib/admin/config";
import { Icon } from "./icons";
import { Badge } from "./page-header";
import { NoResults, TableToolbar } from "./table-toolbar";

export type TechnologyRow = {
  id: string;
  name: string;
  category: string;
  showInAbout: boolean;
  sortOrder: number;
  projects: number;
  experiences: number;
};

const COLS = "sm:grid-cols-[1fr_6rem_6rem_5rem_1.5rem]";

export function TechnologiesTable({
  technologies,
  categories,
}: {
  technologies: TechnologyRow[];
  categories: readonly { value: string; label: string }[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return technologies.filter(
      (t) => (category === "all" || t.category === category) && (!q || t.name.toLowerCase().includes(q)),
    );
  }, [technologies, query, category]);

  const filters = [
    { value: "all", label: "Tutte", count: technologies.length },
    ...categories
      .map((c) => ({ value: c.value, label: c.label, count: technologies.filter((t) => t.category === c.value).length }))
      .filter((c) => c.count > 0),
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
      <TableToolbar
        query={query}
        onQuery={setQuery}
        placeholder="Cerca una tecnologia"
        filters={filters}
        active={category}
        onFilter={setCategory}
        count={rows.length}
        noun={["tecnologia", "tecnologie"]}
      />

      <div className={`hidden gap-4 border-b border-border bg-background/50 px-5 py-2.5 text-xs font-medium text-muted sm:grid ${COLS}`}>
        <span>Nome</span>
        <span>Progetti</span>
        <span>Esperienze</span>
        <span>Ordine</span>
        <span />
      </div>

      {rows.length === 0 ? (
        <NoResults
          onReset={() => {
            setQuery("");
            setCategory("all");
          }}
        />
      ) : (
        categories.map((c) => {
          const items = rows.filter((t) => t.category === c.value);
          if (items.length === 0) return null;
          return (
            <section key={c.value} aria-label={c.label}>
              <p className="border-b border-border bg-background/30 px-5 py-2 text-[0.7rem] font-medium tracking-wider text-muted uppercase">
                {c.label} <span className="tabular-nums">· {items.length}</span>
              </p>
              <ul className="divide-y divide-border border-b border-border last:border-b-0">
                {items.map((tech) => (
                  <li key={tech.id}>
                    <Link
                      href={`${ADMIN_PATH}/competenze/${tech.id}`}
                      className={`group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-5 py-3 text-sm transition-colors hover:bg-background/60 ${COLS}`}
                    >
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="font-medium text-foreground">{tech.name}</span>
                        {!tech.showInAbout && <Badge>Nascosta in Chi sono</Badge>}
                      </span>
                      <span className="hidden text-muted tabular-nums sm:block">{tech.projects}</span>
                      <span className="hidden text-muted tabular-nums sm:block">{tech.experiences}</span>
                      <span className="hidden text-muted tabular-nums sm:block">{tech.sortOrder}</span>
                      <Icon name="chevronRight" className="size-4 text-muted transition-transform group-hover:translate-x-0.5" />
                      <span className="col-span-2 text-xs text-muted sm:hidden">
                        {tech.projects} progetti · {tech.experiences} esperienze · ordine {tech.sortOrder}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })
      )}
    </div>
  );
}
