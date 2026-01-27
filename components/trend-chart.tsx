'use client'

import {
  Area,
  AreaChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'

interface TrendDataPoint {
  date: string
  value: number
}

interface TrendChartProps {
  data: TrendDataPoint[]
  indexName: string
  volatilityBand: [number, number]
}

export function TrendChart({ data, indexName, volatilityBand }: TrendChartProps) {
  if (!data || data.length === 0) return null

  const latestValue = data[data.length - 1].value
  const lowerBound = latestValue * (1 + volatilityBand[0])
  const upperBound = latestValue * (1 + volatilityBand[1])

  // Add projected band data
  const chartData = data.map((point, index) => {
    if (index === data.length - 1) {
      return {
        ...point,
        lowerBound,
        upperBound,
      }
    }
    return point
  })

  // Calculate min/max for Y axis
  const values = data.map((d) => d.value)
  const minValue = Math.min(...values, lowerBound) * 0.998
  const maxValue = Math.max(...values, upperBound) * 1.002

  // Compute colors for Recharts (not CSS variables)
  const chartColors = {
    line: '#22c55e',
    area: '#22c55e',
    upperBound: '#22c55e',
    lowerBound: '#ef4444',
  }

  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle>{indexName} - 30 Day Trend</CardTitle>
        <CardDescription>Historical performance with projected volatility band</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            value: {
              label: 'Index Value',
              color: chartColors.line,
            },
          }}
          className="h-[300px] w-full"
        >
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={chartColors.area} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={chartColors.area} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="riskBand" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={chartColors.upperBound} stopOpacity={0.2} />
                  <stop offset="50%" stopColor="#f59e0b" stopOpacity={0.1} />
                  <stop offset="100%" stopColor={chartColors.lowerBound} stopOpacity={0.2} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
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
                tickFormatter={(value) => value.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                tick={{ fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                className="text-muted-foreground"
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    formatter={(value) => [
                      Number(value).toLocaleString('en-IN', { maximumFractionDigits: 2 }),
                      'Value',
                    ]}
                  />
                }
              />
              <ReferenceLine
                y={upperBound}
                stroke={chartColors.upperBound}
                strokeDasharray="5 5"
                strokeOpacity={0.7}
              />
              <ReferenceLine
                y={lowerBound}
                stroke={chartColors.lowerBound}
                strokeDasharray="5 5"
                strokeOpacity={0.7}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke={chartColors.line}
                strokeWidth={2}
                fill="url(#colorValue)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
        <div className="mt-4 flex items-center justify-center gap-6 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="h-0.5 w-4 bg-chart-1" style={{ borderStyle: 'dashed' }} />
            <span>Upper Band</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-0.5 w-4 bg-chart-2" style={{ borderStyle: 'dashed' }} />
            <span>Lower Band</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
