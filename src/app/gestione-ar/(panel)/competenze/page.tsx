import Link from "next/link";
import type { Metadata } from "next";

import { Icon } from "@/components/admin/icons";
import { Badge, EmptyState, PageHeader, Panel, PrimaryLink } from "@/components/admin/page-header";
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
        <div className="space-y-6">
          {CATEGORY_OPTIONS.map((category) => {
            const items = technologies.filter((t) => t.category === category.value);
            if (items.length === 0) return null;
            return (
              <Panel
                key={category.value}
                title={category.label}
                action={<span className="text-xs text-muted tabular-nums">{items.length}</span>}
              >
                <div
                  aria-hidden="true"
                  className="hidden grid-cols-[1fr_8rem_8rem_5rem_1.5rem] gap-4 border-b border-border bg-background/50 px-5 py-2 text-xs font-medium text-muted sm:grid"
                >
                  <span>Nome</span>
                  <span>Progetti</span>
                  <span>Esperienze</span>
                  <span>Ordine</span>
                  <span />
                </div>
                <ul className="divide-y divide-border">
                  {items.map((tech) => (
                    <li key={tech.id}>
                      <Link
                        href={`${ADMIN_PATH}/competenze/${tech.id}`}
                        className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-5 py-3 text-sm transition-colors hover:bg-background/60 sm:grid-cols-[1fr_8rem_8rem_5rem_1.5rem]"
                      >
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="font-medium text-foreground">{tech.name}</span>
                          {!tech.showInAbout && <Badge>Nascosta in Chi sono</Badge>}
                        </span>
                        <span className="hidden text-muted tabular-nums sm:block">{tech._count.projects}</span>
                        <span className="hidden text-muted tabular-nums sm:block">{tech._count.experiences}</span>
                        <span className="hidden text-muted tabular-nums sm:block">{tech.sortOrder}</span>
                        <Icon name="chevronRight" className="size-4 text-muted transition-transform group-hover:translate-x-0.5" />
                        <span className="col-span-2 text-xs text-muted sm:hidden">
                          {tech._count.projects} progetti · {tech._count.experiences} esperienze · ordine {tech.sortOrder}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Panel>
            );
          })}
        </div>
      )}
    </>
  );
}
