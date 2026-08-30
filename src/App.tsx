import { useCallback, useMemo, useState } from 'react'
import { Header } from './components/Header'
import { MarketOverview } from './components/MarketOverview'
import { MarketStatus, QuickStats } from './components/MarketStatus'
import { PriceChart } from './components/PriceChart'
import { SectorPanel } from './components/SectorPanel'
import { Watchlist } from './components/Watchlist'
import { marketIndices, watchlist } from './data/stocks'

function formatTime(date: Date): string {
  return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
}

function App() {
  const [selectedId, setSelectedId] = useState(watchlist[0].id)
  const [lastUpdated, setLastUpdated] = useState(() => formatTime(new Date()))
  const [isRefreshing, setIsRefreshing] = useState(false)

  const selectedStock = useMemo(
    () => watchlist.find((s) => s.id === selectedId) ?? watchlist[0],
    [selectedId],
  )

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true)
    setTimeout(() => {
      setLastUpdated(formatTime(new Date()))
      setIsRefreshing(false)
    }, 800)
  }, [])

  return (
    <div className="flex min-h-screen flex-col">
      <Header lastUpdated={lastUpdated} onRefresh={handleRefresh} isRefreshing={isRefreshing} />

      <main className="flex flex-1 flex-col gap-6 p-6 lg:flex-row">
        <aside className="w-full shrink-0 space-y-4 lg:w-72">
          <Watchlist stocks={watchlist} selectedId={selectedId} onSelect={setSelectedId} />
          <MarketStatus />
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <MarketOverview indices={marketIndices} />
          <PriceChart stock={selectedStock} />
        </div>

        <aside className="w-full shrink-0 space-y-4 lg:w-64">
          <QuickStats />
          <SectorPanel />
        </aside>
      </main>

      <footer className="border-t border-border px-6 py-3 text-center text-xs text-muted">
        数据仅供参考，不构成投资建议 · 股票仪表盘 v1.0
      </footer>
    </div>
  )
}

export default App
