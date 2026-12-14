import Image from "next/image";

import type { ProjectCardData } from "@/lib/data/projects";
import { extractFeatures } from "@/lib/project-features";
import { ExternalLink } from "./project-card";

// Immagine a tutta larghezza del contenitore (max ~1090px).
// Il browser scarica circa il doppio: gli screenshot restano nitidi anche su retina
const IMAGE_SIZES = "(min-width: 1152px) 2180px, 200vw";

/**
 * Progetto in evidenza: grande immagine e, sotto, una didascalia editoriale
 * su tre colonne (numero e anno, titolo, descrizione e dettagli).
 */
export function ProjectShowcase({
  project,
  index,
  activeTech,
  onOpenImage,
}: {
  project: ProjectCardData;
  index: number;
  activeTech: string | null;
  onOpenImage?: () => void;
}) {
  const features = extractFeatures(project.description);
  const meta = [project.client, project.year].filter(Boolean).join(" · ");

  return (
    <article className="reveal">
      <div className="group relative overflow-hidden rounded-xl border border-border bg-surface">
        <div className="relative aspect-[16/10] sm:aspect-[16/9]">
          {project.cover ? (
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              sizes={IMAGE_SIZES}
              quality={90}
              placeholder={project.cover.blurDataURL ? "blur" : "empty"}
              blurDataURL={project.cover.blurDataURL ?? undefined}
              className="object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          ) : (
            <span className="absolute inset-0 flex items-center justify-center text-4xl font-medium tracking-tight text-muted/40">
              {project.title}
            </span>
          )}
        </div>
        {onOpenImage && (
          <button
            type="button"
            onClick={onOpenImage}
            aria-label={`Apri le immagini del progetto ${project.title}`}
            className="absolute inset-0 cursor-zoom-in focus-visible:outline-offset-[-4px]"
          />
        )}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-8">
        <p className="flex items-baseline gap-3 text-sm text-muted lg:col-span-3">
          <span className="font-mono text-xs text-accent">{String(index + 1).padStart(2, "0")}</span>
          {meta}
        </p>

        <div className="lg:col-span-4">
          <h3 className="text-2xl leading-tight font-medium tracking-[-0.02em] text-balance text-foreground sm:text-3xl">
            {project.title}
          </h3>
          {project.role && <p className="mt-2 text-sm text-muted">{project.role}</p>}
        </div>

        <div className="lg:col-span-5">
          <p className="leading-relaxed text-pretty text-muted">{project.summary}</p>

          {features.length > 0 && (
            <ul aria-label="Funzionalità principali" className="mt-6 border-t border-border">
              {features.map((feature) => (
                <li key={feature} className="border-b border-border py-2.5 text-sm text-pretty text-foreground">
                  {feature}
                </li>
              ))}
            </ul>
          )}

          <p className="mt-6 text-sm text-muted">
            <span className="sr-only">Tecnologie usate: </span>
            {project.technologies.map((tech, i) => (
              <span key={tech.slug}>
                {i > 0 && ", "}
                <span className={tech.slug === activeTech ? "text-accent" : undefined}>{tech.name}</span>
              </span>
            ))}
          </p>

          {(onOpenImage || project.liveUrl || project.repoUrl) && (
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
              {onOpenImage && (
                <button
                  type="button"
                  onClick={onOpenImage}
                  className="rounded-sm text-foreground underline decoration-border underline-offset-[6px] transition-[text-decoration-color] hover:decoration-accent"
                >
                  Guarda le immagini
                </button>
              )}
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
      </div>
    </article>
  );
}
