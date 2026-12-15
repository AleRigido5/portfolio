import Link from "next/link";
import type { Metadata } from "next";

import { Avatar, EmptyState, PageHeader, Panel } from "@/components/admin/page-header";
import { MessageStatusBadge, STATUS_LABELS } from "@/components/admin/message-status";
import { ADMIN_PATH } from "@/lib/admin/config";
import { requireAdmin } from "@/lib/admin/session";
import { prisma } from "@/lib/prisma";
import { formatDateTime } from "@/lib/utils";

export const metadata: Metadata = { title: "Messaggi" };

const FILTERS = [
  { value: "", label: "Tutti" },
  { value: "NEW", label: "Nuovi" },
  { value: "READ", label: "Letti" },
  { value: "REPLIED", label: "Risposti" },
  { value: "ARCHIVED", label: "Archiviati" },
  { value: "SPAM", label: "Spam" },
] as const;

type Status = keyof typeof STATUS_LABELS;

export default async function MessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ stato?: string }>;
}) {
  await requireAdmin();
  const { stato } = await searchParams;
  const status = stato && stato in STATUS_LABELS ? (stato as Status) : null;

  // Conteggi per stato: mostrati accanto ai filtri
  const [counts, messages] = await Promise.all([
    prisma.contactMessage.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.contactMessage.findMany({
    // "Tutti" nasconde lo spam: si vede solo nel suo filtro
    where: status ? { status } : { status: { not: "SPAM" } },
    orderBy: { createdAt: "desc" },
    take: 200,
    select: { id: true, name: true, email: true, subject: true, message: true, status: true, createdAt: true },
    }),
  ]);
  const countOf = (value: string) =>
    value
      ? (counts.find((c) => c.status === value)?._count._all ?? 0)
      : counts.filter((c) => c.status !== "SPAM").reduce((sum, c) => sum + c._count._all, 0);

  return (
    <>
      <PageHeader title="Messaggi" description="Richieste arrivate dal form di contatto." />

      {/* Filtri a schede */}
      <nav aria-label="Filtra per stato" className="-mx-4 mb-6 overflow-x-auto border-b border-border px-4 sm:mx-0 sm:px-0">
        <ul className="flex gap-1">
          {FILTERS.map((filter) => {
            const active = (status ?? "") === filter.value;
            return (
              <li key={filter.value}>
                <Link
                  href={filter.value ? `${ADMIN_PATH}/messaggi?stato=${filter.value}` : `${ADMIN_PATH}/messaggi`}
                  aria-current={active ? "page" : undefined}
                  className={`relative inline-flex items-center gap-2 px-3 pt-1 pb-3 text-sm whitespace-nowrap transition-colors ${
                    active ? "font-medium text-foreground" : "text-muted hover:text-foreground"
                  }`}
                >
                  {filter.label}
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[0.68rem] tabular-nums ${
                      active ? "bg-foreground text-background" : "bg-foreground/5 text-muted"
                    }`}
                  >
                    {countOf(filter.value)}
                  </span>
                  {active && <span aria-hidden="true" className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-accent" />}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {messages.length === 0 ? (
        <EmptyState icon="inbox">Nessun messaggio in questa vista.</EmptyState>
      ) : (
        <Panel>
          <ul className="divide-y divide-border">
            {messages.map((msg) => {
              const unread = msg.status === "NEW";
              return (
                <li key={msg.id}>
                  <Link
                    href={`${ADMIN_PATH}/messaggi/${msg.id}`}
                    className={`relative flex gap-4 px-5 py-4 transition-colors hover:bg-background/60 ${unread ? "bg-accent/[0.03]" : ""}`}
                  >
                    {unread && <span aria-hidden="true" className="absolute top-0 bottom-0 left-0 w-0.5 bg-accent" />}
                    <Avatar name={msg.name} muted={!unread} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <p className="flex min-w-0 items-baseline gap-2 text-sm">
                          <span className={unread ? "font-semibold text-foreground" : "font-medium text-foreground"}>{msg.name}</span>
                          <span className="truncate text-xs text-muted">{msg.email}</span>
                        </p>
                        <time className="shrink-0 text-xs text-muted" dateTime={msg.createdAt.toISOString()}>
                          {formatDateTime(msg.createdAt)}
                        </time>
                      </div>
                      {msg.subject && <p className={`mt-1 text-sm ${unread ? "font-medium text-foreground" : "text-foreground/90"}`}>{msg.subject}</p>}
                      <p className="mt-0.5 line-clamp-2 text-sm text-muted">{msg.message}</p>
                      <div className="mt-2">
                        <MessageStatusBadge status={msg.status} />
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Panel>
      )}
    </>
  );
}
