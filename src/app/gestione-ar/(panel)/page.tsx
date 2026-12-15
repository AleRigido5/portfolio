import Link from "next/link";
import type { Metadata } from "next";

import { BarChart, BreakdownBar } from "@/components/admin/charts";
import { Icon, type IconName } from "@/components/admin/icons";
import { MessageStatusBadge, STATUS_LABELS } from "@/components/admin/message-status";
import { Avatar, buttonStyles, EmptyState, PageHeader, Panel } from "@/components/admin/page-header";
import { ADMIN_PATH } from "@/lib/admin/config";
import { CATEGORY_OPTIONS } from "@/lib/admin/options";
import { requireAdmin } from "@/lib/admin/session";
import { prisma } from "@/lib/prisma";
import { formatDateTime } from "@/lib/utils";

export const metadata: Metadata = { title: "Dashboard" };

const TZ = "Europe/Rome";
const today = new Intl.DateTimeFormat("it-IT", { weekday: "long", day: "numeric", month: "long", timeZone: TZ });
const monthShort = new Intl.DateTimeFormat("it-IT", { month: "short", timeZone: TZ });
const monthLong = new Intl.DateTimeFormat("it-IT", { month: "long", year: "numeric", timeZone: TZ });
const monthKey = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", timeZone: TZ });
const MONTHS = 6;

// Colori degli stati: gli stessi dei badge (stato = significato, non serie)
const STATUS_COLORS = {
  NEW: "bg-accent",
  READ: "bg-foreground/35",
  REPLIED: "bg-emerald-500",
  ARCHIVED: "bg-foreground/15",
  SPAM: "bg-red-500",
} as const;

export default async function DashboardPage() {
  await requireAdmin();

  // Primo giorno del mese di 5 mesi fa: finestra del grafico
  const now = new Date();
  const since = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - (MONTHS - 1), 1) - 2 * 60 * 60 * 1000);

  const [newMessages, totalMessages, published, drafts, technologies, experiences, latest, recent, byStatus, featured, techByCategory] =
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
      prisma.contactMessage.findMany({
        where: { createdAt: { gte: since }, status: { not: "SPAM" } },
        select: { createdAt: true },
      }),
      prisma.contactMessage.groupBy({ by: ["status"], _count: { _all: true } }),
      prisma.project.count({ where: { featured: true, published: true } }),
      prisma.technology.groupBy({ by: ["category"], _count: { _all: true } }),
    ]);

  // Messaggi per mese (fuso orario italiano), ultimi 6 mesi
  const months = Array.from({ length: MONTHS }, (_, i) => {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - (MONTHS - 1 - i), 15));
    return { key: monthKey.format(d), label: monthShort.format(d).replace(".", ""), fullLabel: monthLong.format(d), value: 0 };
  });
  for (const { createdAt } of recent) {
    const month = months.find((m) => m.key === monthKey.format(createdAt));
    if (month) month.value += 1;
  }
  const thisMonth = months[MONTHS - 1].value;
  const lastMonth = months[MONTHS - 2].value;
  const periodTotal = months.reduce((sum, m) => sum + m.value, 0);
  const trend =
    lastMonth === 0
      ? thisMonth > 0 ? "in crescita rispetto al mese scorso" : "nessun messaggio il mese scorso"
      : `${thisMonth >= lastMonth ? "+" : ""}${Math.round(((thisMonth - lastMonth) / lastMonth) * 100)}% rispetto al mese scorso`;

  const statusItems = (Object.keys(STATUS_LABELS) as (keyof typeof STATUS_LABELS)[]).map((status) => ({
    label: STATUS_LABELS[status],
    value: byStatus.find((s) => s.status === status)?._count._all ?? 0,
    className: STATUS_COLORS[status],
  }));

  const categoryCounts = CATEGORY_OPTIONS.map((c) => ({
    label: c.label,
    value: techByCategory.find((t) => t.category === c.value)?._count._all ?? 0,
  })).filter((c) => c.value > 0);
  const maxCategory = Math.max(...categoryCounts.map((c) => c.value), 1);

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

      {/* Grafici */}
      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_20rem]">
        <Panel
          title="Messaggi ricevuti"
          description={`Ultimi ${MONTHS} mesi · spam escluso`}
          action={
            <div className="text-right">
              <p className="text-lg font-semibold text-foreground tabular-nums">{periodTotal}</p>
              <p className="text-xs text-muted">{trend}</p>
            </div>
          }
          bodyClassName="px-5 pt-8 pb-5"
        >
          <BarChart data={months} label={`Messaggi ricevuti negli ultimi ${MONTHS} mesi`} unit="messaggi" />
        </Panel>

        <Panel title="Stato dei messaggi" description="Tutti i messaggi in archivio" bodyClassName="p-5">
          <BreakdownBar items={statusItems} label="Messaggi per stato" />
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_20rem]">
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

        <div className="space-y-6">
        {/* Contenuti del sito */}
        <Panel title="Contenuti del sito" bodyClassName="p-5">
          <dl className="grid grid-cols-3 gap-3 text-center">
            {[
              { label: "Pubblicati", value: published },
              { label: "In evidenza", value: featured },
              { label: "Bozze", value: drafts },
            ].map((item) => (
              <div key={item.label} className="flex flex-col-reverse rounded-md border border-border bg-background px-2 py-3">
                <dt className="mt-0.5 text-[0.7rem] text-muted">{item.label}</dt>
                <dd className="text-xl font-semibold text-foreground tabular-nums">{item.value}</dd>
              </div>
            ))}
          </dl>
          {categoryCounts.length > 0 && (
            <>
              <p className="mt-6 text-xs font-medium text-muted">Tecnologie per categoria</p>
              <ul className="mt-3 space-y-2.5">
                {categoryCounts.map((c) => (
                  <li key={c.label} className="grid grid-cols-[6.5rem_1fr_1.5rem] items-center gap-3 text-xs">
                    <span className="truncate text-foreground">{c.label}</span>
                    <span aria-hidden="true" className="h-1.5 overflow-hidden rounded-full bg-foreground/5">
                      <span className="block h-full rounded-full bg-accent/70" style={{ width: `${(c.value / maxCategory) * 100}%` }} />
                    </span>
                    <span className="text-right text-muted tabular-nums">{c.value}</span>
                  </li>
                ))}
              </ul>
            </>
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
      </div>
    </>
  );
}
