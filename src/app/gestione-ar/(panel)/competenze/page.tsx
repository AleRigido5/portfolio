import type { Metadata } from "next";

import { EmptyState, PageHeader, PrimaryLink } from "@/components/admin/page-header";
import { TechnologiesTable } from "@/components/admin/technologies-table";
import { ADMIN_PATH } from "@/lib/admin/config";
import { CATEGORY_OPTIONS } from "@/lib/admin/options";
import { requireAdmin } from "@/lib/admin/session";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Competenze" };

export default async function TechnologiesAdminPage() {
  await requireAdmin();

  const technologies = await prisma.technology.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    select: {
      id: true,
      name: true,
      category: true,
      showInAbout: true,
      sortOrder: true,
      _count: { select: { projects: true, experiences: true } },
    },
  });

  return (
    <>
      <PageHeader title="Competenze" description="Tecnologie mostrate in Chi sono e usate come filtri dei progetti.">
        <PrimaryLink href={`${ADMIN_PATH}/competenze/nuova`}>Nuova tecnologia</PrimaryLink>
      </PageHeader>

      {technologies.length === 0 ? (
        <EmptyState icon="code">Nessuna tecnologia.</EmptyState>
      ) : (
        <TechnologiesTable
          categories={CATEGORY_OPTIONS}
          technologies={technologies.map((t) => ({
            id: t.id,
            name: t.name,
            category: t.category,
            showInAbout: t.showInAbout,
            sortOrder: t.sortOrder,
            projects: t._count.projects,
            experiences: t._count.experiences,
          }))}
        />
      )}
    </>
  );
}
