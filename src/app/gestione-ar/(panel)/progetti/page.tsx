import type { Metadata } from "next";

import { EmptyState, PageHeader, PrimaryLink } from "@/components/admin/page-header";
import { ProjectsTable } from "@/components/admin/projects-table";
import { ADMIN_PATH } from "@/lib/admin/config";
import { imageExists } from "@/lib/admin/uploads-dir";
import { requireAdmin } from "@/lib/admin/session";
import { prisma } from "@/lib/prisma";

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
        <ProjectsTable
          projects={projects.map((p) => ({
            id: p.id,
            title: p.title,
            summary: p.summary,
            cover: imageExists(p.coverImage) ? p.coverImage : null,
            published: p.published,
            featured: p.featured,
            sortOrder: p.sortOrder,
            techCount: p._count.technologies,
          }))}
        />
      )}
    </>
  );
}
