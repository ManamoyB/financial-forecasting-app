'use client'

import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import { SessionProvider } from 'next-auth/react'
import { RefreshCw, AlertCircle, Bell, Bookmark } from 'lucide-react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { ChartPanel } from '@/components/chart-panel'
import { QuickStats } from '@/components/quick-stats'
import { PredictionCard } from '@/components/prediction-card'
import { VolatilityBand } from '@/components/volatility-band'
import { ModelBreakdown } from '@/components/model-breakdown'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import type { PredictionResponse, HistoricalDataPoint, IndexType } from '@/lib/types'

interface ExtendedPrediction extends PredictionResponse {
  historical_data: HistoricalDataPoint[]
}

function DashboardContent() {
  const searchParams = useSearchParams()
  const isDemo = searchParams.get('demo') === 'true'
  
  const [selectedIndex, setSelectedIndex] = useState<IndexType>('NIFTY50')
  const [prediction, setPrediction] = useState<ExtendedPrediction | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchPrediction = useCallback(async (indexName: IndexType) => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ index: indexName }),
      })

      if (!response.ok) {
        throw new Error('Failed to fetch prediction')
      }

      const data = await response.json()
      setPrediction(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred')
      setPrediction(null)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchPrediction(selectedIndex)
  }, [selectedIndex, fetchPrediction])

  const handleIndexChange = (value: IndexType) => {
    setSelectedIndex(value)
  }

  const handleRefresh = () => {
    fetchPrediction(selectedIndex)
  }

  return (
    <DashboardLayout
      selectedIndex={selectedIndex}
      onIndexChange={handleIndexChange}
      isLoading={isLoading}
      lastUpdated={prediction?.timestamp}
    >
      <div className="space-y-6">
        {/* Demo Banner */}
        {isDemo && (
          <div className="rounded-lg border border-chart-3/30 bg-chart-3/10 p-4">
            <p className="text-sm text-chart-3">
              <strong>Demo Mode:</strong> You are viewing simulated predictions. Sign up for a free account to access all features.
            </p>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-20">
              <Spinner className="h-10 w-10 text-accent" />
              <p className="mt-4 text-muted-foreground">
                Generating AI prediction for {selectedIndex}...
              </p>
            </CardContent>
          </Card>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <Card className="border-destructive/50">
            <CardContent className="flex flex-col items-center justify-center py-16">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-destructive/15 text-destructive">
                <AlertCircle className="h-7 w-7" />
              </div>
              <p className="mt-4 font-medium text-destructive">{error}</p>
              <Button variant="outline" className="mt-4 bg-transparent" onClick={handleRefresh}>
                <RefreshCw className="mr-2 h-4 w-4" />
                Try Again
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Dashboard Content */}
        {prediction && !isLoading && !error && (
          <>
            {/* Quick Stats */}
            <QuickStats
              nextDayReturn={prediction.next_day_return}
              volatility={prediction.volatility}
              confidence={prediction.confidence}
              volatilityBand={prediction.volatility_band}
            />

            {/* Main Grid */}
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Left Column - Chart */}
              <div className="lg:col-span-2 space-y-6">
                <ChartPanel
                  data={prediction.historical_data}
                  indexName={prediction.index}
                  volatilityBand={prediction.volatility_band}
                  predictedReturn={prediction.next_day_return}
                />

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3">
                  <Button variant="outline" className="bg-transparent">
                    <Bookmark className="mr-2 h-4 w-4" />
                    Paper Trade
                  </Button>
                  <Button variant="outline" className="bg-transparent">
                    <Bell className="mr-2 h-4 w-4" />
                    Set Alert
                  </Button>
                  <Button variant="ghost" onClick={handleRefresh} disabled={isLoading}>
                    <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
                    Refresh
                  </Button>
                </div>
              </div>

              {/* Right Column - Details */}
              <div className="space-y-6">
                <PredictionCard
                  nextDayReturn={prediction.next_day_return}
                  confidence={prediction.confidence}
                  indexName={prediction.index}
                />

                <VolatilityBand band={prediction.volatility_band} />

                <ModelBreakdown
                  modelUsed={prediction.model_used}
                  modelVersion={prediction.model_version}
                  uncertaintyScore={prediction.uncertainty_score}
                  confidence={prediction.confidence}
                  nextDayReturn={prediction.next_day_return}
                  expectedReturn={prediction.expected_return}
                />
              </div>
            </div>

            {/* Disclaimer */}
            <Card className="bg-muted/30 border-muted">
              <CardContent className="py-4">
                <p className="text-xs text-muted-foreground leading-relaxed text-center">
                  <strong>Disclaimer:</strong> Predictions are generated by AI models for informational purposes only.
                  This is not financial advice. Past performance does not indicate future results.
                  Always consult a qualified financial advisor before making investment decisions.
                </p>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </DashboardLayout>
  )
}

export default function DashboardPage() {
  return (
    <SessionProvider>
      <DashboardContent />
    </SessionProvider>
  )
}
