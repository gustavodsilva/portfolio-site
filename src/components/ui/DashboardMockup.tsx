// Mockup visual de um painel administrativo, construído inteiramente em HTML/CSS.
// Representa, de forma genérica, o tipo de sistema que pode ser desenvolvido.

const bars = [38, 62, 45, 80, 54, 70, 90]

export default function DashboardMockup() {
  return (
    <div className="relative">
      <div className="absolute -inset-6 -z-10 rounded-[32px] bg-accent-soft blur-2xl opacity-70" />

      <div className="rounded-card border border-line bg-paper shadow-panel overflow-hidden">
        {/* barra de título */}
        <div className="flex items-center gap-2 border-b border-line px-5 py-3.5">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="ml-3 font-mono text-[11px] text-mist">painel-administrativo</span>
          <span className="ml-auto flex items-center gap-1.5 font-mono text-[11px] text-signal">
            <span className="h-1.5 w-1.5 rounded-full bg-signal animate-pulseDot" />
            ativo
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 p-5">
          {/* indicadores */}
          <div className="col-span-3 grid grid-cols-3 gap-3">
            {[
              { label: 'Clientes', value: '184' },
              { label: 'Atendimentos', value: '32' },
              { label: 'Pagamentos', value: 'R$ 6.4k' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-lg bg-cloud border border-line px-3 py-3">
                <p className="font-mono text-[10px] uppercase tracking-wide text-mist">{stat.label}</p>
                <p className="mt-1 font-display text-lg font-bold text-ink">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* gráfico simples */}
          <div className="col-span-2 rounded-lg bg-cloud border border-line p-4">
            <p className="font-mono text-[10px] uppercase tracking-wide text-mist mb-3">Relatório semanal</p>
            <div className="flex items-end gap-2 h-24">
              {bars.map((h, i) => (
                <div key={i} className="flex-1 rounded-t-sm bg-accent/80" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>

          {/* lista de atendimentos */}
          <div className="col-span-1 rounded-lg bg-cloud border border-line p-4 flex flex-col gap-2.5">
            <p className="font-mono text-[10px] uppercase tracking-wide text-mist">Agenda</p>
            {['09:30', '11:00', '14:15'].map((time) => (
              <div key={time} className="flex items-center justify-between rounded-md bg-paper border border-line px-2.5 py-1.5">
                <span className="font-mono text-[11px] text-graphite">{time}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
