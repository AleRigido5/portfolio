import Image from "next/image";

import type { ProjectCardData } from "@/lib/data/projects";

// Card dei progetti non in evidenza: griglia di 1 colonna su mobile, 2 da sm, 3 da lg.
// "sizes" dice al browser quale larghezza scaricare → immagini mai sovradimensionate
// Il browser scarica un'immagine circa il doppio della card: gli screenshot,
// pieni di testo piccolo, restano nitidi anche ridotti (e sugli schermi retina)
const IMAGE_SIZES = "(min-width: 1024px) 736px, (min-width: 640px) 100vw, 200vw";
// Card larga (2 colonne da lg, immagine a sinistra ~58%)
const IMAGE_SIZES_WIDE = "(min-width: 1024px) 860px, (min-width: 640px) 100vw, 200vw";

export function ProjectCard({
  project,
  activeTech,
  onOpenImage,
  wide = false,
}: {
  project: ProjectCardData;
  activeTech: string | null;
  onOpenImage?: () => void;
  /** Da lg: occupa 2 colonne con immagine a sinistra e testo a destra */
  wide?: boolean;
}) {
  const meta = [project.client, project.year].filter(Boolean).join(" · ");

  return (
    <article
      className={`group flex h-full flex-col ${wide ? "lg:flex-row lg:gap-8" : ""}`}
    >
      {/* Copertina: proporzioni fisse → nessun layout shift */}
      <div
        className={`relative aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-surface transition-[border-color,box-shadow] duration-500 group-hover:border-accent/40 group-hover:shadow-2xl group-hover:shadow-accent/10 ${
          wide ? "lg:aspect-auto lg:min-h-80 lg:w-[58%] lg:shrink-0" : ""
        }`}
      >
        {project.cover ? (
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            sizes={wide ? IMAGE_SIZES_WIDE : IMAGE_SIZES}
            quality={90}
            placeholder={project.cover.blurDataURL ? "blur" : "empty"}
            blurDataURL={project.cover.blurDataURL ?? undefined}
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : (
          <CoverPlaceholder title={project.title} />
        )}

        {/* Tutta la copertina è un pulsante che apre la gallery */}
        {project.cover && onOpenImage && (
          <button
            type="button"
            onClick={onOpenImage}
            aria-label={`Apri le immagini del progetto ${project.title}`}
            className="absolute inset-0 flex cursor-zoom-in items-end justify-end p-3 focus-visible:outline-offset-[-4px]"
          >
            <span
              aria-hidden="true"
              className="inline-flex size-10 translate-y-1 items-center justify-center rounded-full bg-background/90 text-foreground opacity-0 shadow-lg backdrop-blur transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
              </svg>
            </span>
          </button>
        )}

        {project.featured && (
          <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-background/85 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur">
            In evidenza
          </span>
        )}
      </div>

      <div className={`flex flex-1 flex-col pt-6 ${wide ? "lg:pt-2" : ""}`}>
        <div className="flex items-baseline justify-between gap-4">
          {project.role && <p className="text-sm text-muted">{project.role}</p>}
          {meta && <p className="shrink-0 font-mono text-xs text-muted">{meta}</p>}
        </div>

        <h3
          className={`mt-2 text-xl font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent ${
            wide ? "lg:text-2xl" : ""
          }`}
        >
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-pretty text-muted">
          {project.summary}
        </p>

        <p className="mt-4 text-xs text-muted">
          <span className="sr-only">Tecnologie usate: </span>
          {project.technologies.map((tech, i) => (
            <span key={tech.slug}>
              {i > 0 && <span aria-hidden="true" className="mx-1.5 text-border">/</span>}
              <span className={tech.slug === activeTech ? "font-medium text-accent" : ""}>{tech.name}</span>
            </span>
          ))}
        </p>

        {(project.liveUrl || project.repoUrl) && (
          <div className="mt-auto flex gap-5 pt-5 text-sm font-medium">
            {project.liveUrl && (
              <ExternalLink href={project.liveUrl} label="Demo live" projectTitle={project.title}>
                <path d="M14 3h7v7M10 14 21 3M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
              </ExternalLink>
            )}
            {project.repoUrl && (
              <ExternalLink href={project.repoUrl} label="Codice" projectTitle={project.title}>
                <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
              </ExternalLink>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export function ExternalLink({
  href,
  label,
  projectTitle,
  children,
}: {
  href: string;
  label: string;
  projectTitle: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-sm text-foreground underline decoration-transparent underline-offset-4 transition-colors hover:text-accent hover:decoration-accent/50"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4"
      >
        {children}
      </svg>
      {label}
      {/* Testo completo per screen reader: "Demo live di Gestionale aziendale..." */}
      <span className="sr-only">
        {" "}
        di {projectTitle} (si apre in una nuova scheda)
      </span>
    </a>
  );
}

// Copertina generata in CSS quando l'immagine non è ancora disponibile
function CoverPlaceholder({ title }: { title: string }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,color-mix(in_oklab,var(--accent)_25%,transparent),transparent_60%),linear-gradient(135deg,var(--surface),var(--background))]"
    >
      <span className="font-mono text-4xl font-semibold text-accent/70 transition-transform duration-500 group-hover:scale-110 motion-reduce:transition-none">
        {title
          .split(" ")
          .slice(0, 2)
          .map((word) => word[0])
          .join("")
          .toUpperCase()}
      </span>
    </div>
  );
}