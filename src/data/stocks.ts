export interface IndexData {
  id: string
  name: string
  value: number
  change: number
  changePercent: number
}

export interface Stock {
  id: string
  code: string
  name: string
  market: 'A股' | '港股' | '美股'
  price: number
  change: number
  changePercent: number
  open: number
  high: number
  low: number
  volume: string
  turnover: string
  pe: number
  marketCap: string
  history: { time: string; price: number }[]
}

export const marketIndices: IndexData[] = [
  { id: 'sh000001', name: '上证指数', value: 3342.68, change: 28.35, changePercent: 0.85 },
  { id: 'sz399001', name: '深证成指', value: 10876.42, change: -12.18, changePercent: -0.11 },
  { id: 'sz399006', name: '创业板指', value: 2156.33, change: 15.72, changePercent: 0.73 },
  { id: 'hsi', name: '恒生指数', value: 17892.55, change: 156.8, changePercent: 0.88 },
]

function generateHistory(basePrice: number, points = 30): { time: string; price: number }[] {
  const history: { time: string; price: number }[] = []
  let price = basePrice * 0.97
  const startHour = 9
  const startMinute = 30

  for (let i = 0; i < points; i++) {
    const totalMinutes = startMinute + i * 8
    const hour = startHour + Math.floor(totalMinutes / 60)
    const minute = totalMinutes % 60
    const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`
    price += (Math.random() - 0.48) * basePrice * 0.008
    history.push({ time, price: Math.round(price * 100) / 100 })
  }

  history[history.length - 1].price = basePrice
  return history
}

export const watchlist: Stock[] = [
  {
    id: '600519',
    code: '600519',
    name: '贵州茅台',
    market: 'A股',
    price: 1688.0,
    change: 23.5,
    changePercent: 1.41,
    open: 1665.0,
    high: 1695.0,
    low: 1660.0,
    volume: '2.8万手',
    turnover: '47.2亿',
    pe: 28.6,
    marketCap: '2.12万亿',
    history: generateHistory(1688),
  },
  {
    id: '300750',
    code: '300750',
    name: '宁德时代',
    market: 'A股',
    price: 198.65,
    change: -3.42,
    changePercent: -1.69,
    open: 202.0,
    high: 203.5,
    low: 197.8,
    volume: '18.6万手',
    turnover: '36.8亿',
    pe: 22.1,
    marketCap: '8720亿',
    history: generateHistory(198.65),
  },
  {
    id: '002594',
    code: '002594',
    name: '比亚迪',
    market: 'A股',
    price: 285.3,
    change: 5.8,
    changePercent: 2.08,
    open: 279.5,
    high: 287.0,
    low: 278.2,
    volume: '12.3万手',
    turnover: '34.5亿',
    pe: 24.8,
    marketCap: '8310亿',
    history: generateHistory(285.3),
  },
  {
    id: '00700',
    code: '00700',
    name: '腾讯控股',
    market: '港股',
    price: 412.6,
    change: 8.2,
    changePercent: 2.03,
    open: 405.0,
    high: 415.0,
    low: 403.8,
    volume: '1560万',
    turnover: '64.2亿',
    pe: 19.5,
    marketCap: '3.92万亿',
    history: generateHistory(412.6),
  },
  {
    id: '09988',
    code: '09988',
    name: '阿里巴巴',
    market: '港股',
    price: 98.45,
    change: -1.25,
    changePercent: -1.25,
    open: 99.8,
    high: 100.2,
    low: 97.6,
    volume: '8920万',
    turnover: '87.6亿',
    pe: 15.2,
    marketCap: '2.01万亿',
    history: generateHistory(98.45),
  },
  {
    id: '601318',
    code: '601318',
    name: '中国平安',
    market: 'A股',
    price: 52.18,
    change: 0.86,
    changePercent: 1.67,
    open: 51.32,
    high: 52.55,
    low: 51.1,
    volume: '45.2万手',
    turnover: '23.4亿',
    pe: 8.9,
    marketCap: '9510亿',
    history: generateHistory(52.18),
  },
]

export const sectorData = [
  { name: '半导体', change: 2.35 },
  { name: '新能源', change: 1.82 },
  { name: '白酒', change: 1.56 },
  { name: '银行', change: 0.45 },
  { name: '医药', change: -0.32 },
  { name: '房地产', change: -0.88 },
  { name: '传媒', change: -1.12 },
  { name: '钢铁', change: -1.45 },
]
