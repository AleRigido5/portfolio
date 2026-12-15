"use client";

import { useEffect, useState } from "react";

import { Icon } from "./icons";

type Toast = { id: string; message: string; tone: "success" | "info" | "danger" };

const COOKIE = "ar_admin_flash"; // vedi lib/admin/flash.ts
const DURATION = 4500;

/**
 * Avvisi a comparsa in basso a destra. Il messaggio arriva dal cookie "flash"
 * impostato dalle Server Action (letto nel layout e passato qui come prop):
 * appena mostrato, il cookie viene cancellato così non ricompare.
 */
export function Toaster({ flash }: { flash: Toast | null }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [seen, setSeen] = useState<string | null>(null);

  // Nuovo avviso ricevuto dal server: aggiornamento dello stato durante il render
  // (pattern consigliato da React invece di setState in un effetto)
  if (flash && flash.id !== seen) {
    setSeen(flash.id);
    setToasts((list) => [...list.filter((t) => t.id !== flash.id), flash].slice(-3));
  }

  // Cancella il cookie: l'avviso è stato consegnato
  useEffect(() => {
    if (!seen) return;
    for (const path of ["/gestione-ar", "/"]) document.cookie = `${COOKIE}=; Max-Age=0; path=${path}; SameSite=Lax`;
  }, [seen]);

  // Chiusura automatica
  useEffect(() => {
    if (toasts.length === 0) return;
    const timer = setTimeout(() => setToasts((list) => list.slice(1)), DURATION);
    return () => clearTimeout(timer);
  }, [toasts]);

  const tones = {
    success: { icon: "check" as const, color: "text-emerald-500" },
    info: { icon: "info" as const, color: "text-accent" },
    danger: { icon: "trash" as const, color: "text-red-500" },
  };

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed right-4 bottom-4 z-[80] flex w-[min(22rem,calc(100vw-2rem))] flex-col gap-2"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className="pointer-events-auto flex items-start gap-3 rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground shadow-xl shadow-black/10 motion-safe:animate-fade-up dark:shadow-black/40"
        >
          <span className={`mt-0.5 ${tones[toast.tone].color}`}>
            <Icon name={tones[toast.tone].icon} className="size-4" />
          </span>
          <p className="flex-1">{toast.message}</p>
          <button
            type="button"
            onClick={() => setToasts((list) => list.filter((t) => t.id !== toast.id))}
            className="-m-1 rounded-md p-1 text-muted transition-colors hover:bg-background hover:text-foreground"
          >
            <Icon name="close" className="size-3.5" />
            <span className="sr-only">Chiudi avviso</span>
          </button>
        </div>
      ))}
    </div>
  );
}
