"use client";

import { useMemo, useState } from "react";
import { flushSync } from "react-dom";

import type { ProjectCardData } from "@/lib/data/projects";
import { ProjectCard } from "./project-card";
import { ProjectGallery } from "./project-gallery";

type Filter = { slug: string; name: string; count: number };

// Da sm in su mostriamo al massimo N filtri, gli altri dietro al pulsante "+N".
// Su mobile la barra scorre in orizzontale, quindi li mostriamo tutti.
const VISIBLE_FILTERS = 7;

// Il filtro avviene nel browser: la pagina resta statica (niente searchParams)
// e il cambio di filtro è istantaneo, senza richieste al server
export function ProjectsGrid({
  projects,
  filters,
}: {
  projects: ProjectCardData[];
  filters: Filter[];
}) {
  const [active, setActive] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);

  const visible = useMemo(
    () =>
      active
        ? projects.filter((p) => p.technologies.some((t) => t.slug === active))
        : projects,
    [active, projects],
  );

  const activeName = filters.find((f) => f.slug === active)?.name;

  // Gallery: solo i progetti visibili (rispetta il filtro) che hanno un'immagine
  const gallery = useMemo(
    () => visible.filter((p): p is typeof p & { cover: NonNullable<typeof p.cover> } => p.cover !== null),
    [visible],
  );
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);

  const hiddenCount = Math.max(0, filters.length - VISIBLE_FILTERS);

  // Con la View Transitions API le card si spostano/riordinano con un'animazione
  // fluida invece di "saltare". Browser senza supporto: cambio immediato.
  function changeFilter(next: string | null) {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduceMotion) {
      setActive(next);
      return;
    }
    document.startViewTransition(() => {
      flushSync(() => setActive(next));
    });
  }

  return (
    <>
      {/* Toolbar filtri: stesso linguaggio delle card (bordo, surface, rounded-2xl) */}
      <div className="reveal mt-12 rounded-2xl border border-border bg-surface/60 p-2 backdrop-blur sm:p-3">
        <div className="mb-2 flex items-center justify-between gap-4 border-b border-border px-2 pb-2 sm:mb-3 sm:pb-3">
          <p className="font-mono text-xs tracking-wider text-muted uppercase">
            Filtra per tecnologia
          </p>

          <div className="flex items-center gap-3">
            {/* Contatore visibile + annuncio per screen reader quando cambia il filtro */}
            <p aria-live="polite" className="font-mono text-xs text-muted tabular-nums">
              <span className="text-foreground">{visible.length}</span>
              <span aria-hidden="true">/{projects.length}</span>
              <span className="sr-only">
                {` ${visible.length === 1 ? "progetto" : "progetti"}`}
                {activeName ? ` con ${activeName}` : " in totale"}
              </span>
            </p>

            {active && (
              <button
                type="button"
                onClick={() => changeFilter(null)}
                className="rounded-full font-mono text-xs text-accent transition-colors hover:text-foreground"
              >
                Azzera
              </button>
            )}
          </div>
        </div>

        <div
          role="group"
          aria-label="Filtra i progetti per tecnologia"
          className="-mx-2 flex gap-2 overflow-x-auto px-2 py-0.5 [mask-image:linear-gradient(to_right,transparent,black_0.75rem,black_calc(100%-0.75rem),transparent)] [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:[mask-image:none] [&::-webkit-scrollbar]:hidden"
        >
          <FilterButton
            label="Tutti"
            count={projects.length}
            pressed={active === null}
            onClick={() => changeFilter(null)}
          />

          {filters.map((filter, index) => {
            const pressed = active === filter.slug;
            // Nascosto solo da sm in su, e mai se è il filtro attivo
            const collapsed = !expanded && index >= VISIBLE_FILTERS && !pressed;
            return (
              <FilterButton
                key={filter.slug}
                label={filter.name}
                count={filter.count}
                pressed={pressed}
                className={collapsed ? "sm:hidden" : undefined}
                onClick={() => changeFilter(pressed ? null : filter.slug)}
              />
            );
          })}

          {hiddenCount > 0 && (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="hidden shrink-0 items-center rounded-full border border-dashed border-border px-3.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent/40 hover:text-foreground sm:inline-flex"
            >
              {expanded ? "Mostra meno" : `+${hiddenCount}`}
            </button>
          )}
        </div>
      </div>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, index) => (
          <li
            key={project.id}
            className="reveal"
            style={
              {
                "--i": index % 3,
                // Nome univoco: permette al browser di animare ogni card nella nuova posizione
                viewTransitionName: `project-${project.slug}`,
              } as React.CSSProperties
            }
          >
            <ProjectCard
              project={project}
              activeTech={active}
              onOpenImage={() => setGalleryIndex(gallery.findIndex((p) => p.id === project.id))}
            />
          </li>
        ))}
      </ul>

      <ProjectGallery
        projects={gallery}
        index={galleryIndex}
        onChange={setGalleryIndex}
        onClose={() => setGalleryIndex(null)}
      />
    </>
  );
}

function FilterButton({
  label,
  count,
  pressed,
  onClick,
  className = "",
}: {
  label: string;
  count: number;
  pressed: boolean;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.96] motion-reduce:transition-none ${
        pressed
          ? "border-accent bg-accent text-accent-foreground shadow-sm shadow-accent/20"
          : "border-border bg-background text-muted hover:border-accent/40 hover:text-foreground"
      } ${className}`}
    >
      {label}
      <span
        className={`font-mono text-xs tabular-nums ${pressed ? "opacity-80" : "opacity-50"}`}
        aria-hidden="true"
      >
        {count}
      </span>
    </button>
  );
}