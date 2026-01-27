import { NextRequest, NextResponse } from 'next/server'

// Simulated historical trend data generator
function generateTrendData(indexName: string) {
  const baseValues: Record<string, number> = {
    NIFTY50: 22500,
    SENSEX: 74000,
    'NIFTY BANK': 48000,
    IT: 35000,
    MIDCAP: 45000,
    SMALLCAP: 15000,
    METAL: 8500,
  }

  const base = baseValues[indexName] || 20000
  const data = []
  let currentValue = base * (0.95 + Math.random() * 0.1)

  for (let i = 29; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    const change = (Math.random() - 0.48) * base * 0.015
    currentValue += change
    data.push({
      date: date.toISOString().split('T')[0],
      value: Math.round(currentValue * 100) / 100,
    })
  }

  return data
}

// Simulated AI prediction generator
function generatePrediction(indexName: string) {
  const confidenceLevels: Array<'HIGH' | 'MEDIUM' | 'LOW'> = ['HIGH', 'MEDIUM', 'LOW']
  const confidenceIndex = Math.floor(Math.random() * 3)
  const nextDayReturn = (Math.random() - 0.45) * 0.03 // -1.35% to +1.65%
  const volatilityBase = 0.008 + Math.random() * 0.012
  const volatilityBand: [number, number] = [
    Math.round((-volatilityBase - Math.random() * 0.005) * 10000) / 10000,
    Math.round((volatilityBase + Math.random() * 0.005) * 10000) / 10000,
  ]

  return {
    index: indexName,
    next_day_return: Math.round(nextDayReturn * 10000) / 10000,
    volatility_band: volatilityBand,
    confidence: confidenceLevels[confidenceIndex],
    trend_data: generateTrendData(indexName),
    last_updated: new Date().toISOString(),
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { index_name } = body

    const validIndices = ['NIFTY50', 'SENSEX', 'NIFTY BANK', 'IT', 'MIDCAP', 'SMALLCAP', 'METAL']

    if (!index_name || !validIndices.includes(index_name)) {
      return NextResponse.json(
        { error: 'Invalid index name. Valid options: ' + validIndices.join(', ') },
        { status: 400 }
      )
    }

    // Simulate API latency
    await new Promise((resolve) => setTimeout(resolve, 500 + Math.random() * 500))

    const prediction = generatePrediction(index_name)

    return NextResponse.json(prediction)
  } catch {
    return NextResponse.json({ error: 'Failed to process prediction request' }, { status: 500 })
  }
}
