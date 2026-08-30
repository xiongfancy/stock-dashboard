import { Activity, BarChart3, Clock, Globe } from 'lucide-react'

const marketStatus = [
  { market: 'A股', status: '交易中', time: '09:30 - 15:00', active: true },
  { market: '港股', status: '交易中', time: '09:30 - 16:00', active: true },
  { market: '美股', status: '已收盘', time: '22:30 - 05:00', active: false },
]

export function MarketStatus() {
  return (
    <section className="rounded-xl border border-border bg-panel p-4">
      <div className="mb-3 flex items-center gap-2">
        <Globe className="h-4 w-4 text-muted" />
        <h2 className="text-sm font-medium text-muted">市场状态</h2>
      </div>
      <div className="space-y-3">
        {marketStatus.map((item) => (
          <div key={item.market} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className={`h-2 w-2 rounded-full ${item.active ? 'animate-pulse bg-rise' : 'bg-muted'}`}
              />
              <span className="text-sm text-white">{item.market}</span>
            </div>
            <div className="text-right">
              <p className={`text-xs font-medium ${item.active ? 'text-rise' : 'text-muted'}`}>
                {item.status}
              </p>
              <p className="text-xs text-muted">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function QuickStats() {
  const stats = [
    { icon: Activity, label: '上涨', value: '2847', color: 'text-rise' },
    { icon: BarChart3, label: '下跌', value: '1923', color: 'text-fall' },
    { icon: Clock, label: '平盘', value: '156', color: 'text-muted' },
  ]

  return (
    <section className="rounded-xl border border-border bg-panel p-4">
      <h2 className="mb-3 text-sm font-medium text-muted">涨跌统计</h2>
      <div className="grid grid-cols-3 gap-2">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-lg bg-panel-hover p-3 text-center">
            <stat.icon className={`mx-auto mb-1 h-4 w-4 ${stat.color}`} />
            <p className={`text-lg font-semibold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-muted">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
