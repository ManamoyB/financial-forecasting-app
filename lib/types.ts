export interface PredictionResponse {
  index: string
  timestamp: string
  next_day_return: number
  expected_return: number
  volatility_band: [number, number]
  volatility: number
  confidence: 'HIGH' | 'MEDIUM' | 'LOW'
  uncertainty_score: number
  model_used: string
  model_version: string
}

export interface HistoricalDataPoint {
  date: string
  price: number
  predicted?: number
  q05?: number
  q95?: number
}

export interface Alert {
  id: string
  index: string
  condition: 'return_above' | 'return_below' | 'confidence_is'
  threshold: number | string
  enabled: boolean
  createdAt: string
}

export interface PaperTrade {
  id: string
  index: string
  type: 'BUY' | 'SELL'
  price: number
  quantity: number
  timestamp: string
  currentValue?: number
  pnl?: number
}

export interface Portfolio {
  holdings: {
    index: string
    quantity: number
    avgPrice: number
    currentPrice: number
    pnl: number
    pnlPercent: number
  }[]
  totalValue: number
  totalPnl: number
  cash: number
}

export interface User {
  id: string
  name: string
  email: string
  image?: string
}

export const INDICES = [
  { value: 'NIFTY50', label: 'NIFTY 50', description: 'NSE benchmark index' },
  { value: 'SENSEX', label: 'SENSEX', description: 'BSE benchmark index' },
  { value: 'NIFTY_BANK', label: 'NIFTY Bank', description: 'Banking sector' },
  { value: 'NIFTY_IT', label: 'NIFTY IT', description: 'IT sector' },
  { value: 'NIFTY_MIDCAP_50', label: 'NIFTY Midcap 50', description: 'Midcap stocks' },
  { value: 'NIFTY_SMALLCAP_100', label: 'NIFTY Smallcap 100', description: 'Smallcap stocks' },
  { value: 'NIFTY_METAL', label: 'NIFTY Metal', description: 'Metal sector' },
] as const

export type IndexType = typeof INDICES[number]['value']
