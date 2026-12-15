import Link from "next/link";
import type { Metadata } from "next";

import { Icon } from "@/components/admin/icons";
import { Badge, EmptyState, PageHeader, Panel, PrimaryLink } from "@/components/admin/page-header";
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
        <Panel>
          <div
            aria-hidden="true"
            className="hidden grid-cols-[1fr_8rem_12rem_1.5rem] gap-4 border-b border-border bg-background/50 px-5 py-2.5 text-xs font-medium text-muted sm:grid"
          >
            <span>Ruolo</span>
            <span>Tipo</span>
            <span>Periodo</span>
            <span />
          </div>
          <ul className="divide-y divide-border">
            {experiences.map((exp) => (
              <li key={exp.id}>
                <Link
                  href={`${ADMIN_PATH}/esperienze/${exp.id}`}
                  className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-5 py-4 transition-colors hover:bg-background/60 sm:grid-cols-[1fr_8rem_12rem_1.5rem]"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-foreground">{exp.role}</p>
                    <p className="text-sm text-muted">{exp.organization}</p>
                  </div>
                  <span className="order-3 sm:order-none">
                    <Badge tone={exp.type === "WORK" ? "accent" : "neutral"}>
                      {EXPERIENCE_TYPE_OPTIONS.find((o) => o.value === exp.type)?.label}
                    </Badge>
                  </span>
                  <span className="order-4 flex items-center gap-2 text-sm text-muted sm:order-none">
                    {monthYear.format(exp.startDate)} — {exp.endDate ? monthYear.format(exp.endDate) : "in corso"}
                    {!exp.endDate && <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-500" />}
                  </span>
                  <Icon name="chevronRight" className="size-4 text-muted transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
      )}
    </>
  );
}
