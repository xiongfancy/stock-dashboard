import type { Stock } from '../data/stocks'

interface WatchlistProps {
  stocks: Stock[]
  selectedId: string
  onSelect: (id: string) => void
}

export function Watchlist({ stocks, selectedId, onSelect }: WatchlistProps) {
  return (
    <section className="rounded-xl border border-border bg-panel">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <h2 className="text-sm font-medium text-white">自选股</h2>
        <span className="text-xs text-muted">{stocks.length} 只</span>
      </div>
      <div className="divide-y divide-border">
        {stocks.map((stock) => {
          const isUp = stock.change >= 0
          const isSelected = stock.id === selectedId
          return (
            <button
              key={stock.id}
              type="button"
              onClick={() => onSelect(stock.id)}
              className={`flex w-full items-center justify-between px-4 py-3 text-left transition hover:bg-panel-hover ${
                isSelected ? 'bg-panel-hover border-l-2 border-l-rise' : 'border-l-2 border-l-transparent'
              }`}
            >
              <div>
                <p className="text-sm font-medium text-white">{stock.name}</p>
                <p className="text-xs text-muted">
                  {stock.code} · {stock.market}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-white">{stock.price.toFixed(2)}</p>
                <p className={`text-xs ${isUp ? 'text-rise' : 'text-fall'}`}>
                  {isUp ? '+' : ''}
                  {stock.changePercent.toFixed(2)}%
                </p>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}
