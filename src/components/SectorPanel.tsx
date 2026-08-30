import { sectorData } from '../data/stocks'

export function SectorPanel() {
  return (
    <section className="rounded-xl border border-border bg-panel p-4">
      <h2 className="mb-3 text-sm font-medium text-muted">板块涨跌</h2>
      <div className="space-y-2">
        {sectorData.map((sector) => {
          const isUp = sector.change >= 0
          const barWidth = Math.min(Math.abs(sector.change) * 30, 100)
          return (
            <div key={sector.name} className="flex items-center gap-3">
              <span className="w-14 shrink-0 text-xs text-white">{sector.name}</span>
              <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-border">
                <div
                  className={`absolute left-0 top-0 h-full rounded-full ${isUp ? 'bg-rise' : 'bg-fall'}`}
                  style={{ width: `${barWidth}%` }}
                />
              </div>
              <span className={`w-14 shrink-0 text-right text-xs font-medium ${isUp ? 'text-rise' : 'text-fall'}`}>
                {isUp ? '+' : ''}
                {sector.change.toFixed(2)}%
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
