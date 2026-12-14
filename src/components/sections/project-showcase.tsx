import Image from "next/image";

import { ArrowIcon } from "@/components/ui/button-link";
import { BrowserFrame } from "@/components/ui/browser-frame";
import type { ProjectCardData } from "@/lib/data/projects";
import { displayHost, extractFeatures } from "@/lib/project-features";
import { ExternalLink } from "./project-card";

// Immagine larga ~7/12 della pagina su desktop, tutta la larghezza su mobile.
// Il browser scarica circa il doppio: gli screenshot restano nitidi anche su retina
const IMAGE_SIZES = "(min-width: 1024px) 1200px, 200vw";

/**
 * Progetto in evidenza: grande anteprima in una cornice browser e, accanto,
 * risultato, funzionalità principali e tecnologie. Le vetrine si alternano a destra e sinistra.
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
  const reversed = index % 2 === 1;
  const meta = [project.client, project.year].filter(Boolean).join(" · ");

  return (
    <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
      {/* Anteprima */}
      <div className={`reveal lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}>
        <div className="group relative">
          <div
            aria-hidden="true"
            className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_18%,transparent),transparent)] opacity-60 transition-opacity duration-700 group-hover:opacity-100"
          />
          <BrowserFrame
            label={displayHost(project.liveUrl) ?? project.title}
            className="transition-[transform,box-shadow] duration-700 ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-background">
              {project.cover ? (
                <Image
                  src={project.cover.src}
                  alt={project.cover.alt}
                  fill
                  sizes={IMAGE_SIZES}
                  quality={90}
                  placeholder={project.cover.blurDataURL ? "blur" : "empty"}
                  blurDataURL={project.cover.blurDataURL ?? undefined}
                  className="object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              ) : (
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,color-mix(in_oklab,var(--accent)_25%,transparent),transparent_60%)]" />
              )}

              {onOpenImage && (
                <button
                  type="button"
                  onClick={onOpenImage}
                  aria-label={`Apri le immagini del progetto ${project.title}`}
                  className="absolute inset-0 flex cursor-zoom-in items-end justify-end p-4 focus-visible:outline-offset-[-4px]"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex translate-y-2 items-center gap-2 rounded-full bg-background/90 px-4 py-2 text-xs font-medium text-foreground opacity-0 shadow-lg backdrop-blur transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none"
                  >
                    Ingrandisci
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3.5">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                    </svg>
                  </span>
                </button>
              )}
            </div>
          </BrowserFrame>
        </div>
      </div>

      {/* Racconto del progetto */}
      <div className={`reveal lg:col-span-5 ${reversed ? "lg:order-1" : ""}`} style={{ "--i": 1 } as React.CSSProperties}>
        <div className="flex items-center gap-4">
          <span className="font-mono text-sm text-accent">{String(index + 1).padStart(2, "0")}</span>
          <span aria-hidden="true" className="h-px flex-1 bg-border" />
          {meta && <span className="font-mono text-xs text-muted">{meta}</span>}
        </div>

        {project.role && <p className="mt-6 text-sm font-medium text-muted">{project.role}</p>}
        <h3 className="mt-2 text-3xl leading-tight font-semibold tracking-[-0.03em] text-balance text-foreground sm:text-4xl">
          {project.title}
        </h3>
        <p className="mt-5 text-base leading-relaxed text-pretty text-muted sm:text-lg">{project.summary}</p>

        {features.length > 0 && (
          <>
            <h4 className="mt-8 text-sm font-medium text-foreground">Funzionalità principali</h4>
            <ul className="mt-4 grid gap-x-6 gap-y-2.5 text-sm text-muted sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {features.map((feature) => (
                <li key={feature} className="flex gap-2.5">
                  <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="mt-0.5 size-4 shrink-0 text-accent">
                    <path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.58l7.3-7.3a1 1 0 0 1 1.4 0Z" clipRule="evenodd" />
                  </svg>
                  <span className="text-pretty">{feature}</span>
                </li>
              ))}
            </ul>
          </>
        )}

        <p className="mt-8 text-sm text-muted">
          <span className="sr-only">Tecnologie usate: </span>
          {project.technologies.map((tech, i) => (
            <span key={tech.slug}>
              {i > 0 && <span aria-hidden="true" className="mx-2 text-border">/</span>}
              <span className={tech.slug === activeTech ? "font-medium text-accent" : "text-foreground/80"}>
                {tech.name}
              </span>
            </span>
          ))}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium">
          {onOpenImage && (
            <button
              type="button"
              onClick={onOpenImage}
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-background transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.97] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              Scopri il progetto
              <ArrowIcon />
            </button>
          )}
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
      </div>
    </article>
  );
}
