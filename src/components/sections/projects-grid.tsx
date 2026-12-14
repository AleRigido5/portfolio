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
const VISIBLE_FILTERS = 7;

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
      {/* Filtri: una riga discreta di pillole, scorrevole su mobile */}
      <div className="reveal mt-14 flex flex-col gap-4 border-y border-border py-5 sm:flex-row sm:items-center sm:gap-6">
        <p className="shrink-0 text-sm text-muted">
          Filtra per tecnologia
          <span aria-live="polite" className="sr-only">
            {` ${visible.length} ${visible.length === 1 ? "progetto" : "progetti"}`}
            {activeName ? ` con ${activeName}` : " in totale"}
          </span>
        </p>

        <div
          role="group"
          aria-label="Filtra i progetti per tecnologia"
          className="-mx-5 flex gap-2 overflow-x-auto px-5 py-0.5 [mask-image:linear-gradient(to_right,transparent,black_1.25rem,black_calc(100%-1.25rem),transparent)] [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:[mask-image:none] [&::-webkit-scrollbar]:hidden"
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
              className="hidden shrink-0 items-center rounded-full px-3 py-1.5 text-sm text-muted underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-accent sm:inline-flex"
            >
              {expanded ? "Mostra meno" : `Altre ${hiddenCount}`}
            </button>
          )}
        </div>
      </div>

      {/* Vetrine dei progetti principali */}
      <ol className="mt-16 space-y-24 sm:mt-20 lg:space-y-36">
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
        <div className="mt-28 lg:mt-36">
          <h3 className="reveal text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Altri progetti
          </h3>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((project, index) => (
              <li
                key={project.id}
                className="reveal"
                style={
                  {
                    "--i": index % 3,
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
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.96] motion-reduce:transition-none ${
        pressed
          ? "border-foreground bg-foreground text-background"
          : "border-border text-muted hover:border-foreground/30 hover:text-foreground"
      } ${className}`}
    >
      {label}
      <sup className={`text-[0.65rem] tabular-nums ${pressed ? "opacity-70" : "opacity-50"}`} aria-hidden="true">
        {count}
      </sup>
    </button>
  );
}
