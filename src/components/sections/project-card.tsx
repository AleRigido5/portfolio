import Image from "next/image";

import type { ProjectCardData } from "@/lib/data/projects";

// Card dei progetti non in evidenza: 1 colonna su mobile, 2 da sm.
// Il browser scarica un'immagine circa il doppio della card: gli screenshot,
// pieni di testo piccolo, restano nitidi anche ridotti (e sugli schermi retina)
const IMAGE_SIZES = "(min-width: 1152px) 1060px, (min-width: 640px) 100vw, 200vw";

export function ProjectCard({
  project,
  activeTech,
  onOpenImage,
}: {
  project: ProjectCardData;
  activeTech: string | null;
  onOpenImage?: () => void;
  /** Non più usato: tenuto per compatibilità con le versioni precedenti */
  wide?: boolean;
}) {
  const meta = [project.role, project.year].filter(Boolean).join(" · ");

  return (
    <article className="group flex h-full flex-col">
      {/* Copertina: proporzioni fisse → nessun layout shift */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-surface">
        {project.cover ? (
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            sizes={IMAGE_SIZES}
            quality={90}
            placeholder={project.cover.blurDataURL ? "blur" : "empty"}
            blurDataURL={project.cover.blurDataURL ?? undefined}
            className="object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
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
            className="absolute inset-0 cursor-zoom-in focus-visible:outline-offset-[-4px]"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col pt-6">
        <h3 className="text-xl font-medium tracking-tight text-foreground">{project.title}</h3>
        {meta && <p className="mt-1.5 text-sm text-muted">{meta}</p>}

        <p className="mt-4 leading-relaxed text-pretty text-muted">{project.summary}</p>

        <p className="mt-4 text-sm text-muted">
          <span className="sr-only">Tecnologie usate: </span>
          {project.technologies.map((tech, i) => (
            <span key={tech.slug}>
              {i > 0 && ", "}
              <span className={tech.slug === activeTech ? "text-accent" : undefined}>{tech.name}</span>
            </span>
          ))}
        </p>

        {(project.liveUrl || project.repoUrl) && (
          <div className="mt-auto flex gap-6 pt-5 text-sm font-medium">
            {project.liveUrl && (
              <ExternalLink href={project.liveUrl} label="Demo live" projectTitle={project.title}>
                <path d="M7 17 17 7M8 7h9v9" />
              </ExternalLink>
            )}
            {project.repoUrl && (
              <ExternalLink href={project.repoUrl} label="Codice" projectTitle={project.title}>
                <path d="M7 17 17 7M8 7h9v9" />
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
      className="group/link inline-flex items-center gap-1 rounded-sm text-foreground underline decoration-border underline-offset-[6px] transition-[text-decoration-color] hover:decoration-accent"
    >
      {label}
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transition-none"
      >
        {children}
      </svg>
      {/* Testo completo per screen reader: "Demo live di Gestionale aziendale..." */}
      <span className="sr-only">
        {" "}
        di {projectTitle} (si apre in una nuova scheda)
      </span>
    </a>
  );
}

// Copertina sobria quando l'immagine non è ancora disponibile: solo il titolo
function CoverPlaceholder({ title }: { title: string }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center p-8">
      <span className="text-center text-2xl font-medium tracking-tight text-balance text-muted/50">{title}</span>
    </div>
  );
}
