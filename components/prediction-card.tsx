'use client'

import { TrendingUpIcon, TrendingDownIcon } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface PredictionCardProps {
  nextDayReturn: number
  confidence: 'HIGH' | 'MEDIUM' | 'LOW'
  indexName: string
}

export function PredictionCard({ nextDayReturn, confidence, indexName }: PredictionCardProps) {
  const isPositive = nextDayReturn >= 0
  const returnPercent = (nextDayReturn * 100).toFixed(2)

  const confidenceColors = {
    HIGH: 'bg-chart-1/15 text-chart-1 border-chart-1/30',
    MEDIUM: 'bg-chart-4/15 text-chart-4 border-chart-4/30',
    LOW: 'bg-chart-2/15 text-chart-2 border-chart-2/30',
  }

  return (
    <Card className="relative overflow-hidden">
      <div
        className={`absolute inset-0 opacity-5 ${isPositive ? 'bg-chart-1' : 'bg-chart-2'}`}
      />
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Next Day Return Forecast
          </CardTitle>
          <Badge variant="outline" className={confidenceColors[confidence]}>
            {confidence} Confidence
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-3">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-full ${
              isPositive ? 'bg-chart-1/15 text-chart-1' : 'bg-chart-2/15 text-chart-2'
            }`}
          >
            {isPositive ? (
              <TrendingUpIcon className="h-6 w-6" />
            ) : (
              <TrendingDownIcon className="h-6 w-6" />
            )}
          </div>
          <div>
            <p
              className={`text-3xl font-bold tabular-nums ${
                isPositive ? 'text-chart-1' : 'text-chart-2'
              }`}
            >
              {isPositive ? '+' : ''}
              {returnPercent}%
            </p>
            <p className="text-sm text-muted-foreground">{indexName}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
