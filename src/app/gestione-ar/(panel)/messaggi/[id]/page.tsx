import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { DeleteButton } from "@/components/admin/form-ui";
import { MessageStatusBadge } from "@/components/admin/message-status";
import { Icon } from "@/components/admin/icons";
import { Avatar, buttonStyles, PageHeader, Panel } from "@/components/admin/page-header";
import { ADMIN_PATH } from "@/lib/admin/config";
import { requireAdmin } from "@/lib/admin/session";
import { prisma } from "@/lib/prisma";
import { formatDateTime } from "@/lib/utils";
import { deleteMessage, setMessageStatus } from "../../../_actions/message-actions";

export const metadata: Metadata = { title: "Messaggio" };

const ACTIONS = [
  { status: "REPLIED", label: "Segna come risposto" },
  { status: "ARCHIVED", label: "Archivia" },
  { status: "READ", label: "Segna come letto" },
  { status: "NEW", label: "Segna come nuovo" },
  { status: "SPAM", label: "È spam" },
] as const;

export default async function MessagePage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;

  const found = await prisma.contactMessage.findUnique({ where: { id } });
  if (!found) notFound();

  // Aprendo un messaggio nuovo lo si considera letto
  const message =
    found.status === "NEW"
      ? await prisma.contactMessage.update({ where: { id }, data: { status: "READ" } })
      : found;

  const replySubject = encodeURIComponent(`Re: ${message.subject ?? "La tua richiesta"}`);

  return (
    <>
      <PageHeader
        title={message.subject ?? `Messaggio da ${message.name}`}
        back={{ href: `${ADMIN_PATH}/messaggi`, label: "Messaggi" }}
      >
        <a href={`mailto:${message.email}?subject=${replySubject}`} className={buttonStyles.primary}>
          <Icon name="mail" className="size-4" />
          Rispondi via email
        </a>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-[1fr_18rem]">
        <Panel>
          {/* Mittente */}
          <div className="flex items-center gap-4 border-b border-border px-6 py-5">
            <Avatar name={message.name} />
            <div className="min-w-0 flex-1">
              <p className="font-medium text-foreground">{message.name}</p>
              <a href={`mailto:${message.email}`} className="text-sm break-all text-muted hover:text-accent">
                {message.email}
              </a>
            </div>
            <time className="hidden shrink-0 text-sm text-muted sm:block" dateTime={message.createdAt.toISOString()}>
              {formatDateTime(message.createdAt)}
            </time>
          </div>
          <p className="px-6 py-6 text-[0.95rem] leading-relaxed whitespace-pre-wrap text-foreground">{message.message}</p>
        </Panel>

        <aside className="space-y-6">
          <Panel title="Dettagli">
            <dl className="divide-y divide-border text-sm">
              <div className="flex items-center justify-between gap-4 px-5 py-3">
                <dt className="text-muted">Stato</dt>
                <dd><MessageStatusBadge status={message.status} /></dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-5 py-3">
                <dt className="text-muted">Ricevuto</dt>
                <dd className="text-right text-foreground">{formatDateTime(message.createdAt)}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 px-5 py-3">
                <dt className="text-muted">Notifica email</dt>
                <dd className="text-foreground">{message.notifiedAt ? "Inviata" : message.notifyError ? "Non riuscita" : "—"}</dd>
              </div>
            </dl>
          </Panel>

          <Panel title="Azioni" bodyClassName="p-2">
            <ul>
              {ACTIONS.filter((a) => a.status !== message.status).map((action) => (
                <li key={action.status}>
                  <form action={setMessageStatus.bind(null, message.id, action.status)}>
                    <button
                      type="submit"
                      className="flex w-full items-center rounded-md px-3 py-2 text-left text-sm text-foreground transition-colors hover:bg-background"
                    >
                      {action.label}
                    </button>
                  </form>
                </li>
              ))}
            </ul>
            <div className="mt-2 border-t border-border px-1 pt-3 pb-1">
              <DeleteButton
                action={deleteMessage.bind(null, message.id)}
                label="Elimina messaggio"
                title="Eliminare questo messaggio?"
                description={`Il messaggio di ${message.name} verrà cancellato definitivamente.`}
              />
            </div>
          </Panel>
        </aside>
      </div>
    </>
  );
}
