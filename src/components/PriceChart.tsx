import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { Stock } from '../data/stocks'

interface PriceChartProps {
  stock: Stock
}

export function PriceChart({ stock }: PriceChartProps) {
  const isUp = stock.change >= 0
  const color = isUp ? '#ef4444' : '#22c55e'

  return (
    <div className="rounded-xl border border-border bg-panel p-4">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-semibold text-white">{stock.name}</h2>
            <span className="rounded bg-border px-1.5 py-0.5 text-xs text-muted">{stock.market}</span>
          </div>
          <p className="text-xs text-muted">{stock.code}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-white">¥{stock.price.toFixed(2)}</p>
          <p className={`text-sm ${isUp ? 'text-rise' : 'text-fall'}`}>
            {isUp ? '+' : ''}
            {stock.change.toFixed(2)} ({isUp ? '+' : ''}
            {stock.changePercent.toFixed(2)}%)
          </p>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-4 gap-2 text-center">
        {[
          { label: '今开', value: stock.open },
          { label: '最高', value: stock.high },
          { label: '最低', value: stock.low },
          { label: '市盈率', value: stock.pe },
        ].map((item) => (
          <div key={item.label} className="rounded-lg bg-panel-hover px-2 py-2">
            <p className="text-xs text-muted">{item.label}</p>
            <p className="text-sm font-medium text-white">
              {typeof item.value === 'number' && item.label === '市盈率'
                ? item.value.toFixed(1)
                : `¥${(item.value as number).toFixed(2)}`}
            </p>
          </div>
        ))}
      </div>

      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={stock.history} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={`gradient-${stock.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.3} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2f3e" vertical={false} />
            <XAxis
              dataKey="time"
              tick={{ fill: '#8b92a8', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              domain={['auto', 'auto']}
              tick={{ fill: '#8b92a8', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={55}
              tickFormatter={(v: number) => v.toFixed(0)}
            />
            <Tooltip
              contentStyle={{
                background: '#1a1d29',
                border: '1px solid #2a2f3e',
                borderRadius: '8px',
                fontSize: '12px',
              }}
              labelStyle={{ color: '#8b92a8' }}
              formatter={(value) => [`¥${Number(value).toFixed(2)}`, '价格']}
              labelFormatter={(label) => `时间 ${label}`}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke={color}
              strokeWidth={2}
              fill={`url(#gradient-${stock.id})`}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex justify-between text-xs text-muted">
        <span>成交量 {stock.volume}</span>
        <span>成交额 {stock.turnover}</span>
        <span>总市值 {stock.marketCap}</span>
      </div>
    </div>
  )
}
