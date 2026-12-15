import Link from "next/link";
import type { Metadata } from "next";

import { Icon, type IconName } from "@/components/admin/icons";
import { MessageStatusBadge } from "@/components/admin/message-status";
import { Avatar, buttonStyles, EmptyState, PageHeader, Panel } from "@/components/admin/page-header";
import { ADMIN_PATH } from "@/lib/admin/config";
import { requireAdmin } from "@/lib/admin/session";
import { prisma } from "@/lib/prisma";
import { formatDateTime } from "@/lib/utils";

export const metadata: Metadata = { title: "Dashboard" };

const today = new Intl.DateTimeFormat("it-IT", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Rome" });

export default async function DashboardPage() {
  await requireAdmin();

  const [newMessages, totalMessages, published, drafts, technologies, experiences, latest] =
    await Promise.all([
      prisma.contactMessage.count({ where: { status: "NEW" } }),
      prisma.contactMessage.count({ where: { status: { not: "SPAM" } } }),
      prisma.project.count({ where: { published: true } }),
      prisma.project.count({ where: { published: false } }),
      prisma.technology.count(),
      prisma.experience.count(),
      prisma.contactMessage.findMany({
        where: { status: { not: "SPAM" } },
        orderBy: { createdAt: "desc" },
        take: 5,
        select: { id: true, name: true, subject: true, message: true, status: true, createdAt: true },
      }),
    ]);

  const stats: { label: string; value: number; detail: string; href: string; icon: IconName; highlight?: boolean }[] = [
    { label: "Messaggi nuovi", value: newMessages, detail: `${totalMessages} ricevuti in totale`, href: `${ADMIN_PATH}/messaggi?stato=NEW`, icon: "inbox", highlight: newMessages > 0 },
    { label: "Progetti pubblicati", value: published, detail: drafts === 1 ? "1 in bozza" : `${drafts} in bozza`, href: `${ADMIN_PATH}/progetti`, icon: "folder" },
    { label: "Competenze", value: technologies, detail: "tecnologie in elenco", href: `${ADMIN_PATH}/competenze`, icon: "code" },
    { label: "Esperienze", value: experiences, detail: "voci della timeline", href: `${ADMIN_PATH}/esperienze`, icon: "briefcase" },
  ];

  const quickActions: { label: string; href: string; icon: IconName }[] = [
    { label: "Nuovo progetto", href: `${ADMIN_PATH}/progetti/nuovo`, icon: "folder" },
    { label: "Nuova esperienza", href: `${ADMIN_PATH}/esperienze/nuova`, icon: "briefcase" },
    { label: "Nuova tecnologia", href: `${ADMIN_PATH}/competenze/nuova`, icon: "code" },
  ];

  const date = today.format(new Date());

  return (
    <>
      <PageHeader title="Dashboard" description={`${date.charAt(0).toUpperCase()}${date.slice(1)} · panoramica dei contenuti e delle richieste.`}>
        <a href="/" target="_blank" rel="noopener noreferrer" className={buttonStyles.secondary}>
          <Icon name="external" className="size-4" />
          Apri il sito
          <span className="sr-only">(si apre in una nuova scheda)</span>
        </a>
      </PageHeader>

      {/* Indicatori */}
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <li key={stat.label}>
            <Link
              href={stat.href}
              className="group block h-full rounded-xl border border-border bg-surface p-5 shadow-sm transition-colors hover:border-foreground/20"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted">{stat.label}</p>
                <span
                  className={`flex size-8 items-center justify-center rounded-md border ${
                    stat.highlight ? "border-accent/30 bg-accent/10 text-accent" : "border-border bg-background text-muted"
                  }`}
                >
                  <Icon name={stat.icon} className="size-4" />
                </span>
              </div>
              <p className="mt-3 text-3xl font-semibold tracking-tight text-foreground tabular-nums">{stat.value}</p>
              <p className="mt-1 flex items-center justify-between text-xs text-muted">
                {stat.detail}
                <Icon name="chevronRight" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </p>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_18rem]">
        {/* Ultimi messaggi */}
        <Panel
          title="Ultimi messaggi"
          description="Le richieste più recenti dal form di contatto"
          action={
            <Link href={`${ADMIN_PATH}/messaggi`} className="text-sm font-medium text-accent hover:underline">
              Vedi tutti
            </Link>
          }
        >
          {latest.length === 0 ? (
            <div className="p-5">
              <EmptyState icon="inbox">Nessun messaggio ricevuto.</EmptyState>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {latest.map((msg) => (
                <li key={msg.id}>
                  <Link
                    href={`${ADMIN_PATH}/messaggi/${msg.id}`}
                    className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-background"
                  >
                    <Avatar name={msg.name} muted={msg.status !== "NEW"} />
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-2 text-sm">
                        <span className={msg.status === "NEW" ? "font-semibold text-foreground" : "font-medium text-foreground"}>{msg.name}</span>
                        {msg.status === "NEW" && <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />}
                      </p>
                      <p className="mt-0.5 truncate text-sm text-muted">{msg.subject ?? msg.message}</p>
                    </div>
                    <div className="hidden shrink-0 flex-col items-end gap-1 sm:flex">
                      <MessageStatusBadge status={msg.status} />
                      <time className="text-xs text-muted" dateTime={msg.createdAt.toISOString()}>
                        {formatDateTime(msg.createdAt)}
                      </time>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        {/* Azioni rapide */}
        <Panel title="Azioni rapide" bodyClassName="p-2">
          <ul>
            {quickActions.map((action) => (
              <li key={action.href}>
                <Link
                  href={action.href}
                  className="group flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-background"
                >
                  <span className="flex size-8 items-center justify-center rounded-md border border-border bg-background text-muted transition-colors group-hover:text-accent">
                    <Icon name={action.icon} className="size-4" />
                  </span>
                  {action.label}
                  <Icon name="plus" className="ml-auto size-4 text-muted" />
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
