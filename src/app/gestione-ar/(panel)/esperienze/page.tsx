import type { Metadata } from "next";

import { ExperiencesTable } from "@/components/admin/experiences-table";
import { EmptyState, PageHeader, PrimaryLink } from "@/components/admin/page-header";
import { ADMIN_PATH } from "@/lib/admin/config";
import { EXPERIENCE_TYPE_OPTIONS } from "@/lib/admin/options";
import { requireAdmin } from "@/lib/admin/session";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = { title: "Esperienze" };

const monthYear = new Intl.DateTimeFormat("it-IT", { month: "short", year: "numeric", timeZone: "UTC" });

export default async function ExperiencesAdminPage() {
  await requireAdmin();

  const experiences = await prisma.experience.findMany({
    orderBy: [{ startDate: "desc" }, { sortOrder: "asc" }],
    select: { id: true, type: true, role: true, organization: true, startDate: true, endDate: true },
  });

  return (
    <>
      <PageHeader title="Esperienze" description="Le voci della timeline. Sul sito sono mostrate solo quelle di tipo Lavoro.">
        <PrimaryLink href={`${ADMIN_PATH}/esperienze/nuova`}>Nuova esperienza</PrimaryLink>
      </PageHeader>

      {experiences.length === 0 ? (
        <EmptyState icon="briefcase">Nessuna esperienza.</EmptyState>
      ) : (
        <ExperiencesTable
          types={EXPERIENCE_TYPE_OPTIONS}
          experiences={experiences.map((exp) => ({
            id: exp.id,
            type: exp.type,
            typeLabel: EXPERIENCE_TYPE_OPTIONS.find((o) => o.value === exp.type)?.label ?? exp.type,
            role: exp.role,
            organization: exp.organization,
            period: `${monthYear.format(exp.startDate)} — ${exp.endDate ? monthYear.format(exp.endDate) : "in corso"}`,
            start: exp.startDate.getTime(),
            current: exp.endDate === null,
          }))}
        />
      )}
    </>
  );
}
