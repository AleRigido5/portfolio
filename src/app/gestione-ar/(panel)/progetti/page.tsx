import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

import { Icon } from "@/components/admin/icons";
import { Badge, EmptyState, PageHeader, Panel, PrimaryLink } from "@/components/admin/page-header";
import { ADMIN_PATH } from "@/lib/admin/config";
import { imageExists } from "@/lib/admin/uploads-dir";
import { requireAdmin } from "@/lib/admin/session";
import { prisma } from "@/lib/prisma";
import { toggleProjectPublished } from "../../_actions/project-actions";

export const metadata: Metadata = { title: "Progetti" };

export default async function ProjectsAdminPage() {
  await requireAdmin();

  const projects = await prisma.project.findMany({
    orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
    select: {
      id: true,
      title: true,
      summary: true,
      coverImage: true,
      published: true,
      featured: true,
      sortOrder: true,
      _count: { select: { technologies: true } },
    },
  });

  return (
    <>
      <PageHeader title="Progetti" description="I lavori mostrati nella sezione Progetti del sito.">
        <PrimaryLink href={`${ADMIN_PATH}/progetti/nuovo`}>Nuovo progetto</PrimaryLink>
      </PageHeader>

      {projects.length === 0 ? (
        <EmptyState icon="folder" action={<PrimaryLink href={`${ADMIN_PATH}/progetti/nuovo`}>Nuovo progetto</PrimaryLink>}>
          Nessun progetto. Crea il primo!
        </EmptyState>
      ) : (
        <Panel>
          {/* Intestazione delle colonne (solo desktop) */}
          <div
            aria-hidden="true"
            className="hidden grid-cols-[7rem_1fr_9rem_6rem_11rem] gap-4 border-b border-border bg-background/50 px-5 py-2.5 text-xs font-medium text-muted md:grid"
          >
            <span>Anteprima</span>
            <span>Progetto</span>
            <span>Stato</span>
            <span>Ordine</span>
            <span className="text-right">Azioni</span>
          </div>

          <ul className="divide-y divide-border">
            {projects.map((project) => (
              <li
                key={project.id}
                className="grid grid-cols-[5rem_1fr] items-center gap-4 px-5 py-4 transition-colors hover:bg-background/60 md:grid-cols-[7rem_1fr_9rem_6rem_11rem]"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-border bg-background">
                  {imageExists(project.coverImage) && (
                    <Image src={project.coverImage} alt="" fill sizes="112px" className="object-cover object-top" />
                  )}
                </div>

                <div className="min-w-0">
                  <Link
                    href={`${ADMIN_PATH}/progetti/${project.id}`}
                    className="font-medium text-foreground hover:text-accent"
                  >
                    {project.title}
                  </Link>
                  <p className="mt-0.5 truncate text-sm text-muted">{project.summary}</p>
                  <p className="mt-1 text-xs text-muted">
                    {project._count.technologies} {project._count.technologies === 1 ? "tecnologia" : "tecnologie"}
                    <span className="md:hidden"> · ordine {project.sortOrder}</span>
                  </p>
                </div>

                <div className="col-span-2 flex flex-wrap gap-1.5 md:col-span-1">
                  {project.published ? <Badge tone="success" dot>Pubblicato</Badge> : <Badge tone="warning" dot>Bozza</Badge>}
                  {project.featured && <Badge tone="accent">In evidenza</Badge>}
                </div>

                <span className="hidden text-sm text-muted tabular-nums md:block">{project.sortOrder}</span>

                <div className="col-span-2 flex items-center gap-2 md:col-span-1 md:justify-end">
                  <form action={toggleProjectPublished.bind(null, project.id, !project.published)}>
                    <button
                      type="submit"
                      title={project.published ? "Nascondi dal sito" : "Pubblica sul sito"}
                      className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-muted shadow-sm transition-colors hover:text-foreground"
                    >
                      <Icon name={project.published ? "eyeOff" : "eye"} className="size-3.5" />
                      {project.published ? "Nascondi" : "Pubblica"}
                    </button>
                  </form>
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
        </Panel>
      )}
    </>
  );
}
