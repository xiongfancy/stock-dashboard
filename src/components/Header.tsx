import { Bell, RefreshCw, Search, TrendingUp } from 'lucide-react'

interface HeaderProps {
  lastUpdated: string
  onRefresh: () => void
  isRefreshing: boolean
}

export function Header({ lastUpdated, onRefresh, isRefreshing }: HeaderProps) {
  return (
    <header className="flex items-center justify-between border-b border-border px-6 py-4">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-500/15">
          <TrendingUp className="h-5 w-5 text-rise" />
        </div>
        <div>
          <h1 className="text-lg font-semibold text-white">股票仪表盘</h1>
          <p className="text-xs text-muted">实时行情 · 自选股管理</p>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center px-8">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="搜索股票代码或名称..."
            className="w-full rounded-lg border border-border bg-panel py-2 pl-10 pr-4 text-sm text-white placeholder:text-muted outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/30"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span className="hidden text-xs text-muted sm:block">更新于 {lastUpdated}</span>
        <button
          type="button"
          onClick={onRefresh}
          className="flex items-center gap-1.5 rounded-lg border border-border bg-panel px-3 py-2 text-sm text-muted transition hover:bg-panel-hover hover:text-white"
        >
          <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          刷新
        </button>
        <button
          type="button"
          className="relative rounded-lg border border-border bg-panel p-2 text-muted transition hover:bg-panel-hover hover:text-white"
          aria-label="通知"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-rise" />
        </button>
      </div>
    </header>
  )
}
