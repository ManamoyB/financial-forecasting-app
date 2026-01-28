'use client'

import { useState, useMemo } from 'react'
import {
  Area,
  AreaChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  ReferenceLine,
  ReferenceArea,
  Brush,
} from 'recharts'
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import type { HistoricalDataPoint } from '@/lib/types'

interface ChartPanelProps {
  data: HistoricalDataPoint[]
  indexName: string
  volatilityBand: [number, number]
  predictedReturn: number
}

export function ChartPanel({ data, indexName, volatilityBand, predictedReturn }: ChartPanelProps) {
  const [brushRange, setBrushRange] = useState<[number, number] | null>(null)

  const chartData = useMemo(() => {
    if (!data || data.length === 0) return []

    const lastPrice = data[data.length - 1].price
    const predictedPrice = lastPrice * (1 + predictedReturn)
    const lowerBound = lastPrice * (1 + volatilityBand[0])
    const upperBound = lastPrice * (1 + volatilityBand[1])

    // Add a projected point for tomorrow
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)

    return [
      ...data.map((point) => ({
        ...point,
        lowerBound: undefined as number | undefined,
        upperBound: undefined as number | undefined,
        predicted: point.predicted,
      })),
      {
        date: tomorrow.toISOString().split('T')[0],
        price: undefined as number | undefined,
        predicted: predictedPrice,
        lowerBound,
        upperBound,
        q05: lowerBound,
        q95: upperBound,
      },
    ]
  }, [data, predictedReturn, volatilityBand])

  const { minValue, maxValue } = useMemo(() => {
    if (!chartData.length) return { minValue: 0, maxValue: 0 }

    const prices = chartData
      .filter((d) => d.price !== undefined)
      .map((d) => d.price as number)
    const q05Values = chartData.filter((d) => d.q05).map((d) => d.q05 as number)
    const q95Values = chartData.filter((d) => d.q95).map((d) => d.q95 as number)

    const allValues = [...prices, ...q05Values, ...q95Values]
    const min = Math.min(...allValues) * 0.995
    const max = Math.max(...allValues) * 1.005

    return { minValue: min, maxValue: max }
  }, [chartData])

  const chartColors = {
    price: '#22c55e',
    predicted: '#f59e0b',
    q05: '#ef4444',
    q95: '#22c55e',
    band: 'rgba(245, 158, 11, 0.1)',
  }

  const handleResetZoom = () => {
    setBrushRange(null)
  }

  if (!data || data.length === 0) {
    return (
      <Card className="col-span-full">
        <CardContent className="flex h-[400px] items-center justify-center">
          <p className="text-muted-foreground">No chart data available</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="col-span-full overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-lg">{indexName} Price Chart</CardTitle>
          <CardDescription>60-day historical with predicted range</CardDescription>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleResetZoom}>
            <Maximize2 className="h-4 w-4" />
            <span className="sr-only">Reset zoom</span>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="pb-4">
        <ChartContainer
          config={{
            price: { label: 'Price', color: chartColors.price },
            predicted: { label: 'Predicted', color: chartColors.predicted },
          }}
          className="h-[350px] w-full"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 30 }}>
              <defs>
                <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={chartColors.price} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={chartColors.price} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="bandGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={chartColors.q95} stopOpacity={0.2} />
                  <stop offset="50%" stopColor={chartColors.predicted} stopOpacity={0.15} />
                  <stop offset="100%" stopColor={chartColors.q05} stopOpacity={0.2} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" opacity={0.3} />
              <XAxis
                dataKey="date"
                tickFormatter={(value) => {
                  const date = new Date(value)
                  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
                }}
                tick={{ fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                className="text-muted-foreground"
              />
              <YAxis
                domain={[minValue, maxValue]}
                tickFormatter={(value) =>
                  value.toLocaleString('en-IN', { maximumFractionDigits: 0 })
                }
                tick={{ fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                className="text-muted-foreground"
                width={60}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    formatter={(value, name) => {
                      if (value === undefined) return null
                      const label = name === 'price' ? 'Actual' : name === 'predicted' ? 'Predicted' : name
                      return [
                        Number(value).toLocaleString('en-IN', { maximumFractionDigits: 2 }),
                        label,
                      ]
                    }}
                  />
                }
              />

              {/* Volatility band reference lines */}
              <ReferenceLine
                y={chartData[chartData.length - 1]?.q95}
                stroke={chartColors.q95}
                strokeDasharray="5 5"
                strokeOpacity={0.6}
              />
              <ReferenceLine
                y={chartData[chartData.length - 1]?.q05}
                stroke={chartColors.q05}
                strokeDasharray="5 5"
                strokeOpacity={0.6}
              />

              {/* Actual price area */}
              <Area
                type="monotone"
                dataKey="price"
                stroke={chartColors.price}
                strokeWidth={2}
                fill="url(#priceGradient)"
                connectNulls={false}
              />

              {/* Q05-Q95 band */}
              <Area
                type="monotone"
                dataKey="q95"
                stroke="transparent"
                fill="url(#bandGradient)"
                fillOpacity={0.3}
              />

              {/* Predicted line */}
              <Area
                type="monotone"
                dataKey="predicted"
                stroke={chartColors.predicted}
                strokeWidth={2}
                strokeDasharray="5 5"
                fill="none"
                connectNulls={false}
              />

              <Brush
                dataKey="date"
                height={30}
                stroke="var(--border)"
                fill="var(--muted)"
                tickFormatter={(value) => {
                  const date = new Date(value)
                  return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>

        {/* Legend */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="h-0.5 w-4" style={{ backgroundColor: chartColors.price }} />
            <span>Actual Price</span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="h-0.5 w-4"
              style={{ backgroundColor: chartColors.predicted, borderStyle: 'dashed' }}
            />
            <span>Predicted</span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="h-0.5 w-4"
              style={{ backgroundColor: chartColors.q95, opacity: 0.6 }}
            />
            <span>Upper Band (95%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="h-0.5 w-4"
              style={{ backgroundColor: chartColors.q05, opacity: 0.6 }}
            />
            <span>Lower Band (5%)</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
