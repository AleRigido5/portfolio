import Link from "next/link";
import type { Metadata } from "next";

import { ActionButton } from "@/components/admin/form-ui";
import { Icon } from "@/components/admin/icons";
import { MessageStatusBadge, STATUS_LABELS } from "@/components/admin/message-status";
import { Avatar, EmptyState, PageHeader } from "@/components/admin/page-header";
import { ADMIN_PATH } from "@/lib/admin/config";
import { requireAdmin } from "@/lib/admin/session";
import { prisma } from "@/lib/prisma";
import { formatDateTime } from "@/lib/utils";
import { setMessageStatus } from "../../_actions/message-actions";

export const metadata: Metadata = { title: "Messaggi" };

const FILTERS = [
  { value: "", label: "Tutti" },
  { value: "NEW", label: "Nuovi" },
  { value: "READ", label: "Letti" },
  { value: "REPLIED", label: "Risposti" },
  { value: "ARCHIVED", label: "Archiviati" },
  { value: "SPAM", label: "Spam" },
] as const;

const PAGE_SIZE = 20;

type Status = keyof typeof STATUS_LABELS;

export default async function MessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ stato?: string; q?: string; pagina?: string }>;
}) {
  await requireAdmin();
  const params = await searchParams;
  const status = params.stato && params.stato in STATUS_LABELS ? (params.stato as Status) : null;
  const q = (params.q ?? "").trim().slice(0, 100);
  const requestedPage = Math.max(1, Number.parseInt(params.pagina ?? "1", 10) || 1);

  // "Tutti" nasconde lo spam: si vede solo nel suo filtro.
  // La ricerca guarda nome, email, oggetto e testo (MySQL: non distingue maiuscole/minuscole)
  const where = {
    ...(status ? { status } : { status: { not: "SPAM" as const } }),
    ...(q && {
      OR: [
        { name: { contains: q } },
        { email: { contains: q } },
        { subject: { contains: q } },
        { message: { contains: q } },
      ],
    }),
  };

  const [counts, total] = await Promise.all([
    prisma.contactMessage.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.contactMessage.count({ where }),
  ]);
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(requestedPage, pages);
  const messages = await prisma.contactMessage.findMany({
    where,
    orderBy: { createdAt: "desc" },
    skip: (page - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
    select: { id: true, name: true, email: true, subject: true, message: true, status: true, createdAt: true },
  });

  const countOf = (value: string) =>
    value
      ? (counts.find((c) => c.status === value)?._count._all ?? 0)
      : counts.filter((c) => c.status !== "SPAM").reduce((sum, c) => sum + c._count._all, 0);

  // Link che conservano filtro e ricerca
  const href = (next: { stato?: string; q?: string; pagina?: number }) => {
    const search = new URLSearchParams();
    const stato = next.stato ?? status ?? "";
    const query = next.q ?? q;
    if (stato) search.set("stato", stato);
    if (query) search.set("q", query);
    if (next.pagina && next.pagina > 1) search.set("pagina", String(next.pagina));
    const qs = search.toString();
    return `${ADMIN_PATH}/messaggi${qs ? `?${qs}` : ""}`;
  };

  const from = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const to = Math.min(page * PAGE_SIZE, total);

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
                  href={href({ stato: filter.value, pagina: 1 })}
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

      <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
        {/* Ricerca: un semplice form GET, funziona anche senza JavaScript */}
        <form
          action={`${ADMIN_PATH}/messaggi`}
          role="search"
          className="flex flex-col gap-3 border-b border-border px-4 py-3 sm:flex-row sm:items-center sm:px-5"
        >
          {status && <input type="hidden" name="stato" value={status} />}
          <label className="relative flex-1 sm:max-w-sm">
            <span className="sr-only">Cerca nei messaggi</span>
            <Icon name="search" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              name="q"
              defaultValue={q}
              placeholder="Cerca per nome, email o testo"
              className="block w-full rounded-md border border-border bg-background py-1.5 pr-3 pl-9 text-sm text-foreground shadow-sm placeholder:text-muted/60 focus:border-accent focus:ring-[3px] focus:ring-accent/20 focus:outline-none"
            />
          </label>
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-md border border-border bg-surface px-3 py-1.5 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-background"
          >
            Cerca
          </button>
          {q && (
            <Link href={href({ q: "", pagina: 1 })} className="text-sm text-muted hover:text-foreground">
              Azzera
            </Link>
          )}
          <p className="text-xs text-muted sm:ml-auto">
            {total === 0 ? "Nessun messaggio" : `${from}–${to} di ${total}`}
          </p>
        </form>

        {messages.length === 0 ? (
          <div className="p-5">
            <EmptyState icon="inbox">
              {q ? `Nessun messaggio trovato per «${q}».` : "Nessun messaggio in questa vista."}
            </EmptyState>
          </div>
        ) : (
          <ul className="divide-y divide-border">
            {messages.map((msg) => {
              const unread = msg.status === "NEW";
              return (
                <li
                  key={msg.id}
                  className={`group relative flex gap-4 px-5 py-4 transition-colors hover:bg-background/60 ${unread ? "bg-accent/[0.03]" : ""}`}
                >
                  {unread && <span aria-hidden="true" className="absolute top-0 bottom-0 left-0 w-0.5 bg-accent" />}
                  <Avatar name={msg.name} muted={!unread} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <p className="flex min-w-0 items-baseline gap-2 text-sm">
                        {/* Il link copre tutta la riga (after:inset-0); le azioni stanno sopra */}
                        <Link
                          href={`${ADMIN_PATH}/messaggi/${msg.id}`}
                          className={`after:absolute after:inset-0 ${unread ? "font-semibold text-foreground" : "font-medium text-foreground"}`}
                        >
                          {msg.name}
                        </Link>
                        <span className="truncate text-xs text-muted">{msg.email}</span>
                      </p>
                      <time className="shrink-0 text-xs text-muted" dateTime={msg.createdAt.toISOString()}>
                        {formatDateTime(msg.createdAt)}
                      </time>
                    </div>
                    {msg.subject && (
                      <p className={`mt-1 text-sm ${unread ? "font-medium text-foreground" : "text-foreground/90"}`}>{msg.subject}</p>
                    )}
                    <p className="mt-0.5 line-clamp-2 text-sm text-muted">{msg.message}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <MessageStatusBadge status={msg.status} />
                      {/* Azioni rapide: visibili all'hover/focus su desktop, sempre su mobile */}
                      <div className="relative z-10 ml-auto flex gap-1 transition-opacity sm:opacity-0 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100">
                        {unread && (
                          <ActionButton action={setMessageStatus.bind(null, msg.id, "READ")} icon="eye" label="Segna letto" variant="ghost" />
                        )}
                        {msg.status !== "ARCHIVED" && msg.status !== "SPAM" && (
                          <ActionButton action={setMessageStatus.bind(null, msg.id, "ARCHIVED")} icon="archive" label="Archivia" variant="ghost" />
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {/* Paginazione */}
        {pages > 1 && (
          <nav aria-label="Pagine" className="flex items-center justify-between border-t border-border px-5 py-3 text-sm">
            {page > 1 ? (
              <Link href={href({ pagina: page - 1 })} className="inline-flex items-center gap-1 text-muted hover:text-foreground">
                <Icon name="chevronLeft" className="size-4" /> Precedenti
              </Link>
            ) : (
              <span />
            )}
            <span className="text-xs text-muted">
              Pagina {page} di {pages}
            </span>
            {page < pages ? (
              <Link href={href({ pagina: page + 1 })} className="inline-flex items-center gap-1 text-muted hover:text-foreground">
                Successivi <Icon name="chevronRight" className="size-4" />
              </Link>
            ) : (
              <span />
            )}
          </nav>
        )}
      </div>
    </>
  );
}
