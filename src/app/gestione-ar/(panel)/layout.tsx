import { Suspense } from "react";

import { AdminSidebar } from "@/components/admin/sidebar";
import { Toaster } from "@/components/admin/toaster";
import { readFlash } from "@/lib/admin/flash";
import { requireAdmin } from "@/lib/admin/session";
import { prisma } from "@/lib/prisma";

// Tutto ciò che legge cookie o database sta dentro <Suspense>:
// con Cache Components è obbligatorio per i contenuti dinamici.
export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<PanelSkeleton />}>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}

async function AdminShell({ children }: { children: React.ReactNode }) {
  const user = await requireAdmin();
  const [newMessages, flash] = await Promise.all([
    prisma.contactMessage.count({ where: { status: "NEW" } }),
    readFlash(),
  ]);

  return (
    <div className="relative min-h-dvh bg-background lg:grid lg:grid-cols-[16rem_1fr]">
      <AdminSidebar email={user.email} newMessages={newMessages} />
      <main id="main" className="min-w-0">
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">{children}</div>
      </main>
      <Toaster flash={flash} />
    </div>
  );
}

function PanelSkeleton() {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[16rem_1fr]" aria-busy="true">
      <div className="h-16 border-b border-border bg-surface lg:h-dvh lg:border-r lg:border-b-0" />
      <div className="space-y-4 px-4 py-10 sm:px-6 lg:px-10">
        <div className="h-7 w-48 animate-pulse rounded-md bg-foreground/5" />
        <div className="h-40 animate-pulse rounded-2xl bg-foreground/5" />
      </div>
      <span className="sr-only">Caricamento…</span>
    </div>
  );
}
