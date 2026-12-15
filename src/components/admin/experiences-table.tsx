"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { ADMIN_PATH } from "@/lib/admin/config";
import { Icon } from "./icons";
import { Badge } from "./page-header";
import { NoResults, SortHeader, TableToolbar } from "./table-toolbar";

export type ExperienceRow = {
  id: string;
  type: string;
  typeLabel: string;
  role: string;
  organization: string;
  period: string;
  start: number; // timestamp, per l'ordinamento
  current: boolean;
};

const COLS = "sm:grid-cols-[1fr_8rem_12rem_1.5rem]";

export function ExperiencesTable({
  experiences,
  types,
}: {
  experiences: ExperienceRow[];
  types: readonly { value: string; label: string }[];
}) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [dir, setDir] = useState<"asc" | "desc">("desc");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return experiences
      .filter(
        (e) =>
          (type === "all" || e.type === type) &&
          (!q || e.role.toLowerCase().includes(q) || e.organization.toLowerCase().includes(q)),
      )
      .sort((a, b) => (dir === "desc" ? b.start - a.start : a.start - b.start));
  }, [experiences, query, type, dir]);

  const filters = [
    { value: "all", label: "Tutte", count: experiences.length },
    ...types
      .map((t) => ({ value: t.value, label: t.label, count: experiences.filter((e) => e.type === t.value).length }))
      .filter((t) => t.count > 0),
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
      <TableToolbar
        query={query}
        onQuery={setQuery}
        placeholder="Cerca per ruolo o azienda"
        filters={filters}
        active={type}
        onFilter={setType}
        count={rows.length}
        noun={["esperienza", "esperienze"]}
      />

      <div className={`hidden gap-4 border-b border-border bg-background/50 px-5 py-2.5 text-xs font-medium text-muted sm:grid ${COLS}`}>
        <span>Ruolo</span>
        <span>Tipo</span>
        <SortHeader label="Periodo" active direction={dir === "desc" ? "desc" : "asc"} onClick={() => setDir((d) => (d === "desc" ? "asc" : "desc"))} />
        <span />
      </div>

      {rows.length === 0 ? (
        <NoResults
          onReset={() => {
            setQuery("");
            setType("all");
          }}
        />
      ) : (
        <ul className="divide-y divide-border">
          {rows.map((exp) => (
            <li key={exp.id}>
              <Link
                href={`${ADMIN_PATH}/esperienze/${exp.id}`}
                className={`group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-5 py-4 transition-colors hover:bg-background/60 ${COLS}`}
              >
                <div className="min-w-0">
                  <p className="font-medium text-foreground">{exp.role}</p>
                  <p className="text-sm text-muted">{exp.organization}</p>
                </div>
                <span className="order-3 sm:order-none">
                  <Badge tone={exp.type === "WORK" ? "accent" : "neutral"}>{exp.typeLabel}</Badge>
                </span>
                <span className="order-4 flex items-center gap-2 text-sm text-muted sm:order-none">
                  {exp.period}
                  {exp.current && <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-500" />}
                </span>
                <Icon name="chevronRight" className="size-4 text-muted transition-transform group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
