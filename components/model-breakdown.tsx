'use client'

import { CheckCircle2, XCircle, HelpCircle, Brain } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'

interface ModelBreakdownProps {
  modelUsed: string
  modelVersion: string
  uncertaintyScore: number
  confidence: 'HIGH' | 'MEDIUM' | 'LOW'
  nextDayReturn: number
  expectedReturn: number
}

export function ModelBreakdown({
  modelUsed,
  modelVersion,
  uncertaintyScore,
  confidence,
  nextDayReturn,
  expectedReturn,
}: ModelBreakdownProps) {
  const lstmPrediction = nextDayReturn
  const tftConfirms = confidence === 'HIGH' || (confidence === 'MEDIUM' && nextDayReturn > 0)

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <Brain className="h-4 w-4 text-accent" />
          Model Ensemble Breakdown
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* LSTM-XGB Prediction */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">LSTM-XGB Prediction</span>
            <span className={`font-medium ${lstmPrediction >= 0 ? 'text-chart-1' : 'text-chart-2'}`}>
              {lstmPrediction >= 0 ? '+' : ''}{(lstmPrediction * 100).toFixed(3)}%
            </span>
          </div>
        </div>

        {/* TFT Confirmation */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">TFT Confirmation</span>
          <div className="flex items-center gap-1.5">
            {tftConfirms ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-chart-1" />
                <span className="text-chart-1 font-medium">Confirmed</span>
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 text-chart-3" />
                <span className="text-chart-3 font-medium">Divergent</span>
              </>
            )}
          </div>
        </div>

        {/* Quantile Band */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Expected Return</span>
            <span className={`font-medium ${expectedReturn >= 0 ? 'text-chart-1' : 'text-chart-2'}`}>
              {expectedReturn >= 0 ? '+' : ''}{(expectedReturn * 100).toFixed(3)}%
            </span>
          </div>
        </div>

        {/* MC Dropout Uncertainty */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">MC Dropout Uncertainty</span>
            <span className="font-medium">{(uncertaintyScore * 100).toFixed(2)}%</span>
          </div>
          <Progress value={Math.min(uncertaintyScore * 500, 100)} className="h-1.5" />
        </div>

        {/* Model Info */}
        <div className="flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>{modelUsed}</span>
          </div>
          <span>{modelVersion}</span>
        </div>
      </CardContent>
    </Card>
  )
}
