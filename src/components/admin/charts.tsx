// Grafici del pannello: HTML + CSS, nessuna libreria e nessun JavaScript nel browser.
// Ogni grafico ha una tabella equivalente per gli screen reader.

/** Barre verticali (una serie): es. messaggi ricevuti per mese */
export function BarChart({
  data,
  label,
  unit = "",
}: {
  data: { label: string; fullLabel: string; value: number }[];
  /** Descrizione del grafico per gli screen reader */
  label: string;
  unit?: string;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);
  // Scala "pulita": 1, 2, 5, 10, 20, 50…
  const step = [1, 2, 5, 10, 20, 50, 100, 200, 500].find((s) => s * 4 >= max) ?? Math.ceil(max / 4);
  const top = step * 4;
  const ticks = [4, 3, 2, 1, 0].map((i) => i * step);
  const last = data.length - 1;

  return (
    <figure>
      <div aria-hidden="true" className="relative grid grid-cols-[2rem_1fr] gap-3">
        {/* Asse Y */}
        <div className="relative h-48">
          {ticks.map((tick) => (
            <span
              key={tick}
              className="absolute right-0 -translate-y-1/2 text-[0.68rem] text-muted tabular-nums"
              style={{ top: `${100 - (tick / top) * 100}%` }}
            >
              {tick}
            </span>
          ))}
        </div>

        <div className="relative h-48">
          {/* Griglia orizzontale, discreta */}
          {ticks.map((tick) => (
            <span
              key={tick}
              className={`absolute inset-x-0 h-px ${tick === 0 ? "bg-border" : "bg-border/50"}`}
              style={{ top: `${100 - (tick / top) * 100}%` }}
            />
          ))}

          {/* Barre */}
          <div className="absolute inset-0 flex items-end gap-[2px] px-1 sm:gap-3 sm:px-3">
            {data.map((d, i) => (
              <div key={d.label} className="group relative flex h-full flex-1 items-end justify-center">
                <div
                  className={`w-full max-w-12 rounded-t-[4px] transition-opacity ${
                    i === last ? "bg-accent" : "bg-accent/45 group-hover:bg-accent/70"
                  }`}
                  style={{ height: `${(d.value / top) * 100}%`, minHeight: d.value > 0 ? 3 : 0 }}
                />
                {/* Valore: sempre sull'ultima barra, all'hover sulle altre */}
                <span
                  className={`absolute -translate-y-1.5 rounded-md bg-foreground px-1.5 py-0.5 text-[0.68rem] font-medium text-background tabular-nums shadow ${
                    i === last ? "" : "opacity-0 transition-opacity group-hover:opacity-100"
                  }`}
                  style={{ bottom: `${(d.value / top) * 100}%` }}
                >
                  {d.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Etichette dei mesi */}
        <span />
        <div className="flex gap-[2px] px-1 sm:gap-3 sm:px-3">
          {data.map((d, i) => (
            <span key={d.label} className={`flex-1 text-center text-xs ${i === last ? "font-medium text-foreground" : "text-muted"}`}>
              {d.label}
            </span>
          ))}
        </div>
      </div>

      <table className="sr-only">
        <caption>{label}</caption>
        <thead>
          <tr>
            <th scope="col">Periodo</th>
            <th scope="col">Valore</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.label}>
              <th scope="row">{d.fullLabel}</th>
              <td>
                {d.value} {unit}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

/** Barra orizzontale a segmenti con legenda: es. messaggi per stato */
export function BreakdownBar({
  items,
  label,
}: {
  items: { label: string; value: number; className: string }[];
  label: string;
}) {
  const total = items.reduce((sum, item) => sum + item.value, 0);
  const visible = items.filter((item) => item.value > 0);

  return (
    <figure>
      <div aria-hidden="true" className="flex h-3 gap-[2px] overflow-hidden rounded-full bg-foreground/5">
        {visible.map((item) => (
          <span
            key={item.label}
            title={`${item.label}: ${item.value}`}
            className={`h-full first:rounded-l-full last:rounded-r-full ${item.className}`}
            style={{ width: `${(item.value / total) * 100}%` }}
          />
        ))}
      </div>

      <ul className="mt-5 space-y-2.5 text-sm" aria-label={label}>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-3">
            <span aria-hidden="true" className={`size-2.5 rounded-[3px] ${item.className}`} />
            <span className="flex-1 text-foreground">{item.label}</span>
            <span className="text-foreground tabular-nums">{item.value}</span>
            <span className="w-10 text-right text-xs text-muted tabular-nums">
              {total > 0 ? Math.round((item.value / total) * 100) : 0}%
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
