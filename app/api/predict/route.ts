import { NextRequest, NextResponse } from 'next/server'
import type { PredictionResponse, HistoricalDataPoint } from '@/lib/types'

const BASE_PRICES: Record<string, number> = {
  NIFTY50: 22500,
  SENSEX: 74000,
  NIFTY_BANK: 48000,
  NIFTY_IT: 35000,
  NIFTY_MIDCAP_50: 45000,
  NIFTY_SMALLCAP_100: 15000,
  NIFTY_METAL: 8500,
}

function generateHistoricalData(indexName: string): HistoricalDataPoint[] {
  const base = BASE_PRICES[indexName] || 20000
  const data: HistoricalDataPoint[] = []
  let currentValue = base * (0.95 + Math.random() * 0.1)

  for (let i = 59; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    const change = (Math.random() - 0.48) * base * 0.012
    currentValue += change
    
    const volatility = base * (0.008 + Math.random() * 0.008)
    
    data.push({
      date: date.toISOString().split('T')[0],
      price: Math.round(currentValue * 100) / 100,
      predicted: i < 5 ? Math.round((currentValue + (Math.random() - 0.45) * base * 0.01) * 100) / 100 : undefined,
      q05: Math.round((currentValue - volatility) * 100) / 100,
      q95: Math.round((currentValue + volatility) * 100) / 100,
    })
  }

  return data
}

function generatePrediction(indexName: string): PredictionResponse & { historical_data: HistoricalDataPoint[] } {
  const confidenceLevels: Array<'HIGH' | 'MEDIUM' | 'LOW'> = ['HIGH', 'MEDIUM', 'LOW']
  const weights = [0.5, 0.35, 0.15]
  const random = Math.random()
  let confidenceIndex = 0
  let cumulative = 0
  for (let i = 0; i < weights.length; i++) {
    cumulative += weights[i]
    if (random <= cumulative) {
      confidenceIndex = i
      break
    }
  }

  const nextDayReturn = (Math.random() - 0.45) * 0.025
  const expectedReturn = nextDayReturn * (0.9 + Math.random() * 0.2)
  const volatilityBase = 0.012 + Math.random() * 0.018
  const volatilityBand: [number, number] = [
    Math.round((-volatilityBase - Math.random() * 0.008) * 10000) / 10000,
    Math.round((volatilityBase + Math.random() * 0.008) * 10000) / 10000,
  ]
  const uncertaintyScore = 0.0008 + Math.random() * 0.002

  return {
    index: indexName,
    timestamp: new Date().toISOString(),
    next_day_return: Math.round(nextDayReturn * 10000) / 10000,
    expected_return: Math.round(expectedReturn * 10000) / 10000,
    volatility_band: volatilityBand,
    volatility: Math.round(volatilityBase * 10000) / 10000,
    confidence: confidenceLevels[confidenceIndex],
    uncertainty_score: Math.round(uncertaintyScore * 10000) / 10000,
    model_used: 'LSTM-XGB + Quantile',
    model_version: 'v1.2',
    historical_data: generateHistoricalData(indexName),
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const indexName = body.index || body.index_name

    const validIndices = Object.keys(BASE_PRICES)

    if (!indexName || !validIndices.includes(indexName)) {
      return NextResponse.json(
        { error: 'Invalid index name. Valid options: ' + validIndices.join(', ') },
        { status: 400 }
      )
    }

    // Simulate API latency
    await new Promise((resolve) => setTimeout(resolve, 300 + Math.random() * 400))

    const prediction = generatePrediction(indexName)

    return NextResponse.json(prediction)
  } catch {
    return NextResponse.json({ error: 'Failed to process prediction request' }, { status: 500 })
  }
}
