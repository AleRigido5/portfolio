"use client";

import { useMemo, useState } from "react";
import { flushSync } from "react-dom";

import type { ProjectCardData } from "@/lib/data/projects";
import { ProjectCard } from "./project-card";
import { ProjectGallery } from "./project-gallery";
import { ProjectShowcase } from "./project-showcase";

type Filter = { slug: string; name: string; count: number };

// Da sm in su mostriamo al massimo N filtri, gli altri dietro al pulsante "+N".
// Su mobile la barra scorre in orizzontale, quindi li mostriamo tutti.
const VISIBLE_FILTERS = 10;

// Il filtro avviene nel browser: la pagina resta statica (niente searchParams)
// e il cambio di filtro è istantaneo, senza richieste al server.
// I progetti in evidenza diventano grandi "vetrine", gli altri card in griglia.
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

  // Vetrine: i progetti in evidenza (o, se nessuno lo è, il primo della lista)
  const { showcase, others } = useMemo(() => {
    const featured = visible.filter((p) => p.featured);
    const lead = featured.length > 0 ? featured : visible.slice(0, 1);
    return { showcase: lead, others: visible.filter((p) => !lead.includes(p)) };
  }, [visible]);

  const activeName = filters.find((f) => f.slug === active)?.name;

  // Gallery: solo i progetti visibili (rispetta il filtro) che hanno un'immagine
  const gallery = useMemo(
    () => visible.filter((p): p is typeof p & { cover: NonNullable<typeof p.cover> } => p.cover !== null),
    [visible],
  );
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const openGallery = (id: string) => setGalleryIndex(gallery.findIndex((p) => p.id === id));

  const hiddenCount = Math.max(0, filters.length - VISIBLE_FILTERS);

  // Con la View Transitions API i progetti si riordinano con un'animazione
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
      {/* Filtri: semplici voci di testo, allineate alla colonna dei contenuti */}
      <div className="reveal mt-14 grid gap-4 border-y border-border py-5 lg:mt-20 lg:grid-cols-12 lg:gap-8">
        <p className="text-sm text-muted lg:col-span-3">
          Filtra per tecnologia
          <span aria-live="polite" className="sr-only">
            {` ${visible.length} ${visible.length === 1 ? "progetto" : "progetti"}`}
            {activeName ? ` con ${activeName}` : " in totale"}
          </span>
        </p>

        <div
          role="group"
          aria-label="Filtra i progetti per tecnologia"
          className="-mx-6 flex gap-x-6 gap-y-2 overflow-x-auto px-6 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 lg:col-span-9 [&::-webkit-scrollbar]:hidden"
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
              className="hidden shrink-0 text-sm text-muted transition-colors hover:text-foreground sm:inline"
            >
              {expanded ? "Mostra meno" : `+${hiddenCount}`}
            </button>
          )}
        </div>
      </div>

      {/* Progetti in evidenza: immagine grande e didascalia */}
      <ol className="mt-16 space-y-24 lg:mt-20 lg:space-y-32">
        {showcase.map((project, index) => (
          <li
            key={project.id}
            style={{ viewTransitionName: `project-${project.slug}` } as React.CSSProperties}
          >
            <ProjectShowcase
              project={project}
              index={index}
              activeTech={active}
              onOpenImage={project.cover ? () => openGallery(project.id) : undefined}
            />
          </li>
        ))}
      </ol>

      {/* Altri progetti */}
      {others.length > 0 && (
        <div className="mt-28 border-t border-border pt-10 lg:mt-36">
          <h3 className="reveal text-sm text-muted">Altri progetti</h3>
          <ul className="mt-10 grid gap-x-8 gap-y-16 sm:grid-cols-2">
            {others.map((project, index) => (
              <li
                key={project.id}
                className="reveal"
                style={
                  {
                    "--i": index % 2,
                    // Nome univoco: il browser anima ogni card nella nuova posizione
                    viewTransitionName: `project-${project.slug}`,
                  } as React.CSSProperties
                }
              >
                <ProjectCard
                  project={project}
                  activeTech={active}
                  onOpenImage={project.cover ? () => openGallery(project.id) : undefined}
                />
              </li>
            ))}
          </ul>
        </div>
      )}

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
      className={`shrink-0 rounded-sm text-sm underline-offset-[6px] transition-colors duration-200 ${
        pressed
          ? "text-foreground underline decoration-accent"
          : "text-muted hover:text-foreground"
      } ${className}`}
    >
      {label}
      <sup className="ml-0.5 text-[0.65rem] tabular-nums opacity-60" aria-hidden="true">
        {count}
      </sup>
    </button>
  );
}
