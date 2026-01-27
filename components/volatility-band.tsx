'use client'

import { AlertTriangleIcon } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface VolatilityBandProps {
  band: [number, number]
}

export function VolatilityBand({ band }: VolatilityBandProps) {
  const [lower, upper] = band
  const lowerPercent = (lower * 100).toFixed(2)
  const upperPercent = (upper * 100).toFixed(2)
  const range = upper - lower
  const riskLevel = range > 0.025 ? 'High' : range > 0.015 ? 'Moderate' : 'Low'

  // Calculate position for the center marker (0%)
  const zeroPosition = Math.abs(lower) / (Math.abs(lower) + Math.abs(upper)) * 100

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Volatility Risk Band
          </CardTitle>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <AlertTriangleIcon className="h-4 w-4" />
            <span className="text-xs">{riskLevel} Risk</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="relative pt-2">
          {/* Band visualization */}
          <div className="relative h-10 rounded-lg bg-secondary overflow-hidden">
            {/* Negative zone */}
            <div
              className="absolute left-0 top-0 h-full bg-chart-2/20"
              style={{ width: `${zeroPosition}%` }}
            />
            {/* Positive zone */}
            <div
              className="absolute right-0 top-0 h-full bg-chart-1/20"
              style={{ width: `${100 - zeroPosition}%` }}
            />
            {/* Center line (0%) */}
            <div
              className="absolute top-0 h-full w-0.5 bg-muted-foreground/50"
              style={{ left: `${zeroPosition}%` }}
            />
            {/* Range indicator */}
            <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex items-center justify-between">
              <div className="flex flex-col items-start">
                <span className="text-lg font-semibold text-chart-2 tabular-nums">
                  {lowerPercent}%
                </span>
              </div>
              <div className="flex-1 mx-4 h-1 rounded-full bg-foreground/20 relative">
                <div
                  className="absolute h-full rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, #ef4444, #f59e0b, #22c55e)',
                    left: '0%',
                    right: '0%',
                  }}
                />
              </div>
              <div className="flex flex-col items-end">
                <span className="text-lg font-semibold text-chart-1 tabular-nums">
                  +{upperPercent}%
                </span>
              </div>
            </div>
          </div>
        </div>
        <p className="text-xs text-muted-foreground text-center">
          Expected price movement range for the next trading session
        </p>
      </CardContent>
    </Card>
  )
}
