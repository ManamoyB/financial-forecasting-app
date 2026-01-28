'use client'

import { useState, useEffect, useCallback } from 'react'
import { SessionProvider } from 'next-auth/react'
import { RefreshCw, TrendingUp, TrendingDown, Activity, Clock } from 'lucide-react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Spinner } from '@/components/ui/spinner'
import { INDICES, type IndexType, type PredictionResponse, type HistoricalDataPoint } from '@/lib/types'

interface ExtendedPrediction extends PredictionResponse {
  historical_data: HistoricalDataPoint[]
}

function PredictionsContent() {
  const [selectedIndex, setSelectedIndex] = useState<IndexType>('NIFTY50')
  const [predictions, setPredictions] = useState<Record<string, ExtendedPrediction>>({})
  const [isLoading, setIsLoading] = useState(true)
  const [loadingIndex, setLoadingIndex] = useState<string | null>(null)

  const fetchAllPredictions = useCallback(async () => {
    setIsLoading(true)
    const results: Record<string, ExtendedPrediction> = {}

    for (const index of INDICES) {
      try {
        const response = await fetch('/api/predict', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ index: index.value }),
        })
        if (response.ok) {
          results[index.value] = await response.json()
        }
      } catch {
        // Skip failed fetches
      }
    }

    setPredictions(results)
    setIsLoading(false)
  }, [])

  useEffect(() => {
    fetchAllPredictions()
  }, [fetchAllPredictions])

  const handleRefreshSingle = async (indexValue: string) => {
    setLoadingIndex(indexValue)
    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ index: indexValue }),
      })
      if (response.ok) {
        const data = await response.json()
        setPredictions((prev) => ({ ...prev, [indexValue]: data }))
      }
    } catch {
      // Handle error
    }
    setLoadingIndex(null)
  }

  const getConfidenceColor = (confidence: string) => {
    switch (confidence) {
      case 'HIGH':
        return 'bg-chart-1/15 text-chart-1 border-chart-1/30'
      case 'MEDIUM':
        return 'bg-chart-3/15 text-chart-3 border-chart-3/30'
      case 'LOW':
        return 'bg-chart-2/15 text-chart-2 border-chart-2/30'
      default:
        return ''
    }
  }

  return (
    <DashboardLayout selectedIndex={selectedIndex} onIndexChange={setSelectedIndex}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">All Predictions</h1>
            <p className="text-muted-foreground">
              AI forecasts for all supported Indian market indices
            </p>
          </div>
          <Button onClick={fetchAllPredictions} disabled={isLoading}>
            <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh All
          </Button>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <div className="flex flex-col items-center gap-4">
              <Spinner className="h-10 w-10 text-accent" />
              <p className="text-muted-foreground">Loading predictions for all indices...</p>
            </div>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {INDICES.map((index) => {
              const prediction = predictions[index.value]
              const isRefreshing = loadingIndex === index.value

              return (
                <Card key={index.value} className="overflow-hidden">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-base">{index.label}</CardTitle>
                        <CardDescription>{index.description}</CardDescription>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handleRefreshSingle(index.value)}
                        disabled={isRefreshing}
                      >
                        <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {prediction ? (
                      <div className="space-y-4">
                        {/* Prediction Value */}
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                              prediction.next_day_return >= 0
                                ? 'bg-chart-1/15'
                                : 'bg-chart-2/15'
                            }`}
                          >
                            {prediction.next_day_return >= 0 ? (
                              <TrendingUp className="h-5 w-5 text-chart-1" />
                            ) : (
                              <TrendingDown className="h-5 w-5 text-chart-2" />
                            )}
                          </div>
                          <div>
                            <p
                              className={`text-2xl font-bold tabular-nums ${
                                prediction.next_day_return >= 0 ? 'text-chart-1' : 'text-chart-2'
                              }`}
                            >
                              {prediction.next_day_return >= 0 ? '+' : ''}
                              {(prediction.next_day_return * 100).toFixed(2)}%
                            </p>
                            <p className="text-xs text-muted-foreground">Next-day return</p>
                          </div>
                        </div>

                        {/* Stats Row */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="rounded-lg bg-muted/50 p-2">
                            <p className="text-xs text-muted-foreground">Volatility</p>
                            <p className="font-mono text-sm font-medium">
                              {(prediction.volatility * 100).toFixed(2)}%
                            </p>
                          </div>
                          <div className="rounded-lg bg-muted/50 p-2">
                            <p className="text-xs text-muted-foreground">Confidence</p>
                            <Badge variant="outline" className={getConfidenceColor(prediction.confidence)}>
                              {prediction.confidence}
                            </Badge>
                          </div>
                        </div>

                        {/* Volatility Band */}
                        <div className="rounded-lg bg-muted/50 p-2">
                          <p className="text-xs text-muted-foreground mb-1">Volatility Band</p>
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-sm text-chart-2">
                              {(prediction.volatility_band[0] * 100).toFixed(2)}%
                            </span>
                            <Activity className="h-4 w-4 text-muted-foreground" />
                            <span className="font-mono text-sm text-chart-1">
                              +{(prediction.volatility_band[1] * 100).toFixed(2)}%
                            </span>
                          </div>
                        </div>

                        {/* Timestamp */}
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          <span>
                            {new Date(prediction.timestamp).toLocaleTimeString('en-IN', {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </span>
                          <span className="mx-1">|</span>
                          <span>{prediction.model_version}</span>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                        <Activity className="h-8 w-8 mb-2 opacity-50" />
                        <p className="text-sm">No data available</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

export default function PredictionsPage() {
  return (
    <SessionProvider>
      <PredictionsContent />
    </SessionProvider>
  )
}
