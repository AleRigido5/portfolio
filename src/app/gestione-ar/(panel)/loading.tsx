// Scheletro mostrato mentre una pagina del pannello carica i dati
export default function PanelLoading() {
  return (
    <div aria-busy="true" className="animate-pulse">
      <div className="mb-8 border-b border-border pb-6">
        <div className="h-7 w-48 rounded-md bg-foreground/10" />
        <div className="mt-3 h-4 w-80 max-w-full rounded-md bg-foreground/5" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-28 rounded-xl border border-border bg-surface" />
        ))}
      </div>
      <div className="mt-6 h-72 rounded-xl border border-border bg-surface" />
      <span className="sr-only">Caricamento…</span>
    </div>
  );
}
