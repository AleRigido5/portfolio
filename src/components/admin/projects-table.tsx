"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import { toggleProjectPublished } from "@/app/gestione-ar/_actions/project-actions";
import { ADMIN_PATH } from "@/lib/admin/config";
import { ActionButton } from "./form-ui";
import { Icon } from "./icons";
import { Badge } from "./page-header";
import { NoResults, SortHeader, TableToolbar } from "./table-toolbar";

export type ProjectRow = {
  id: string;
  title: string;
  summary: string;
  cover: string | null;
  published: boolean;
  featured: boolean;
  sortOrder: number;
  techCount: number;
};

type SortKey = "sortOrder" | "title";
type Filter = "all" | "published" | "draft" | "featured";

const COLS = "md:grid-cols-[7rem_1fr_9rem_5rem_12rem]";

export function ProjectsTable({ projects }: { projects: ProjectRow[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<{ key: SortKey; dir: "asc" | "desc" }>({ key: "sortOrder", dir: "asc" });

  const matches = (p: ProjectRow, f: Filter) =>
    f === "all" || (f === "published" && p.published) || (f === "draft" && !p.published) || (f === "featured" && p.featured);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = projects.filter(
      (p) => matches(p, filter) && (!q || p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q)),
    );
    const factor = sort.dir === "asc" ? 1 : -1;
    return [...list].sort((a, b) =>
      sort.key === "title" ? a.title.localeCompare(b.title, "it") * factor : (a.sortOrder - b.sortOrder) * factor,
    );
  }, [projects, query, filter, sort]);

  const toggleSort = (key: SortKey) =>
    setSort((s) => ({ key, dir: s.key === key && s.dir === "asc" ? "desc" : "asc" }));

  const filters: { value: Filter; label: string; count: number }[] = [
    { value: "all", label: "Tutti", count: projects.length },
    { value: "published", label: "Pubblicati", count: projects.filter((p) => p.published).length },
    { value: "draft", label: "Bozze", count: projects.filter((p) => !p.published).length },
    { value: "featured", label: "In evidenza", count: projects.filter((p) => p.featured).length },
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
      <TableToolbar
        query={query}
        onQuery={setQuery}
        placeholder="Cerca per titolo o descrizione"
        filters={filters}
        active={filter}
        onFilter={(v) => setFilter(v as Filter)}
        count={rows.length}
        noun={["progetto", "progetti"]}
      />

      {/* Intestazione delle colonne (solo desktop) */}
      <div className={`hidden gap-4 border-b border-border bg-background/50 px-5 py-2.5 text-xs font-medium text-muted md:grid ${COLS}`}>
        <span>Anteprima</span>
        <SortHeader label="Progetto" active={sort.key === "title"} direction={sort.dir} onClick={() => toggleSort("title")} />
        <span>Stato</span>
        <SortHeader label="Ordine" active={sort.key === "sortOrder"} direction={sort.dir} onClick={() => toggleSort("sortOrder")} />
        <span className="text-right">Azioni</span>
      </div>

      {rows.length === 0 ? (
        <NoResults
          onReset={() => {
            setQuery("");
            setFilter("all");
          }}
        />
      ) : (
        <ul className="divide-y divide-border">
          {rows.map((project) => (
            <li
              key={project.id}
              className={`grid grid-cols-[5rem_1fr] items-center gap-4 px-5 py-4 transition-colors hover:bg-background/60 ${COLS}`}
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-border bg-background">
                {project.cover ? (
                  <Image src={project.cover} alt="" fill sizes="112px" className="object-cover object-top" />
                ) : (
                  <span className="flex size-full items-center justify-center text-muted/50">
                    <Icon name="folder" className="size-4" />
                  </span>
                )}
              </div>

              <div className="min-w-0">
                <Link href={`${ADMIN_PATH}/progetti/${project.id}`} className="font-medium text-foreground hover:text-accent">
                  {project.title}
                </Link>
                <p className="mt-0.5 truncate text-sm text-muted">{project.summary}</p>
                <p className="mt-1 text-xs text-muted">
                  {project.techCount} {project.techCount === 1 ? "tecnologia" : "tecnologie"}
                  <span className="md:hidden"> · ordine {project.sortOrder}</span>
                </p>
              </div>

              <div className="col-span-2 flex flex-wrap gap-1.5 md:col-span-1">
                {project.published ? <Badge tone="success" dot>Pubblicato</Badge> : <Badge tone="warning" dot>Bozza</Badge>}
                {project.featured && <Badge tone="accent">In evidenza</Badge>}
              </div>

              <span className="hidden text-sm text-muted tabular-nums md:block">{project.sortOrder}</span>

              <div className="col-span-2 flex items-center gap-2 md:col-span-1 md:justify-end">
                <ActionButton
                  action={toggleProjectPublished.bind(null, project.id, !project.published)}
                  icon={project.published ? "eyeOff" : "eye"}
                  label={project.published ? "Nascondi" : "Pubblica"}
                  title={project.published ? "Nascondi dal sito" : "Pubblica sul sito"}
                />
                <Link
                  href={`${ADMIN_PATH}/progetti/${project.id}`}
                  className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-2.5 py-1.5 text-xs font-medium text-background shadow-sm transition-opacity hover:opacity-90"
                >
                  <Icon name="pencil" className="size-3.5" />
                  Modifica
                  <span className="sr-only"> {project.title}</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
