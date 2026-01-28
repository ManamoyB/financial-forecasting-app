'use client'

import { TrendingUp, Activity, Shield, Target } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

interface QuickStatsProps {
  nextDayReturn: number
  volatility: number
  confidence: 'HIGH' | 'MEDIUM' | 'LOW'
  volatilityBand: [number, number]
}

export function QuickStats({ nextDayReturn, volatility, confidence, volatilityBand }: QuickStatsProps) {
  const isPositive = nextDayReturn >= 0
  const bandRange = Math.abs(volatilityBand[1] - volatilityBand[0]) * 100

  const stats = [
    {
      label: 'Predicted Return',
      value: `${isPositive ? '+' : ''}${(nextDayReturn * 100).toFixed(2)}%`,
      icon: TrendingUp,
      color: isPositive ? 'text-chart-1' : 'text-chart-2',
      bgColor: isPositive ? 'bg-chart-1/10' : 'bg-chart-2/10',
    },
    {
      label: 'Volatility',
      value: `${(volatility * 100).toFixed(2)}%`,
      icon: Activity,
      color: 'text-chart-3',
      bgColor: 'bg-chart-3/10',
    },
    {
      label: 'Confidence',
      value: confidence,
      icon: Shield,
      color: confidence === 'HIGH' ? 'text-chart-1' : confidence === 'MEDIUM' ? 'text-chart-3' : 'text-chart-2',
      bgColor: confidence === 'HIGH' ? 'bg-chart-1/10' : confidence === 'MEDIUM' ? 'bg-chart-3/10' : 'bg-chart-2/10',
    },
    {
      label: 'Risk Range',
      value: `${bandRange.toFixed(1)}%`,
      icon: Target,
      color: 'text-chart-4',
      bgColor: 'bg-chart-4/10',
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="overflow-hidden">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
                <p className={`mt-1 text-xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
              <div className={`rounded-lg p-2 ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
