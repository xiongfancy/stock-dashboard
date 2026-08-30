import type { IndexData } from '../data/stocks'

interface MarketOverviewProps {
  indices: IndexData[]
}

function formatChange(value: number): string {
  return value >= 0 ? `+${value.toFixed(2)}` : value.toFixed(2)
}

function formatPercent(value: number): string {
  return value >= 0 ? `+${value.toFixed(2)}%` : `${value.toFixed(2)}%`
}

export function MarketOverview({ indices }: MarketOverviewProps) {
  return (
    <section>
      <h2 className="mb-3 text-sm font-medium text-muted">市场概览</h2>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {indices.map((index) => {
          const isUp = index.change >= 0
          return (
            <div
              key={index.id}
              className="rounded-xl border border-border bg-panel p-4 transition hover:bg-panel-hover"
            >
              <p className="text-xs text-muted">{index.name}</p>
              <p className="mt-1 text-xl font-semibold text-white">
                {index.value.toLocaleString('zh-CN', { minimumFractionDigits: 2 })}
              </p>
              <div className={`mt-1 flex items-center gap-2 text-sm ${isUp ? 'text-rise' : 'text-fall'}`}>
                <span>{formatChange(index.change)}</span>
                <span>{formatPercent(index.changePercent)}</span>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
