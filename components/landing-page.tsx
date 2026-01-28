'use client'

import Link from 'next/link'
import { ArrowRight, TrendingUp, Shield, Zap, BarChart3, Bell, Brain } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Logo } from './logo'
import { ThemeToggle } from './theme-toggle'

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Predictions',
    description: 'LSTM-XGBoost ensemble with quantile regression for accurate next-day return forecasts.',
  },
  {
    icon: BarChart3,
    title: 'Volatility Bands',
    description: 'Visual 5th-95th percentile confidence intervals with Monte Carlo dropout uncertainty.',
  },
  {
    icon: TrendingUp,
    title: '7 Major Indices',
    description: 'NIFTY 50, SENSEX, Bank, IT, Midcap, Smallcap, and Metal indices covered.',
  },
  {
    icon: Bell,
    title: 'Smart Alerts',
    description: 'Set custom threshold alerts for predicted returns and confidence levels.',
  },
  {
    icon: Shield,
    title: 'Paper Trading',
    description: 'Test strategies with virtual portfolio before committing real capital.',
  },
  {
    icon: Zap,
    title: 'Real-time Updates',
    description: 'Live prediction refreshes with model version tracking and retrain timestamps.',
  },
]

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo />
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button variant="ghost" asChild>
              <Link href="/auth/login">Sign in</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/signup">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl text-balance">
              AI-Powered Predictions for{' '}
              <span className="text-accent">Indian Markets</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground text-pretty">
              Professional forecasting platform powered by deep learning. Get next-day return predictions, 
              volatility bands, and confidence scores for major Indian stock indices.
            </p>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/auth/signup">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/dashboard?demo=true">Try Demo</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-accent/5 blur-3xl" />
        </div>
      </section>

      {/* Demo Preview */}
      <section className="py-16 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-border bg-card p-4 shadow-lg overflow-hidden">
            <div className="flex items-center gap-2 pb-4 border-b border-border">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-destructive/60" />
                <div className="w-3 h-3 rounded-full bg-chart-3/60" />
                <div className="w-3 h-3 rounded-full bg-accent/60" />
              </div>
              <span className="text-sm text-muted-foreground ml-2">MarketSight Dashboard</span>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <Card className="bg-background">
                <CardContent className="p-4">
                  <div className="text-sm text-muted-foreground">NIFTY 50 Prediction</div>
                  <div className="mt-2 text-2xl font-bold text-accent">+0.42%</div>
                  <div className="mt-1 text-xs text-muted-foreground">Confidence: HIGH</div>
                </CardContent>
              </Card>
              <Card className="bg-background">
                <CardContent className="p-4">
                  <div className="text-sm text-muted-foreground">Volatility Band</div>
                  <div className="mt-2 text-2xl font-bold">-1.2% to +1.9%</div>
                  <div className="mt-1 text-xs text-muted-foreground">95% CI Range</div>
                </CardContent>
              </Card>
              <Card className="bg-background">
                <CardContent className="p-4">
                  <div className="text-sm text-muted-foreground">Model</div>
                  <div className="mt-2 text-lg font-semibold">LSTM-XGB v1.2</div>
                  <div className="mt-1 text-xs text-muted-foreground">Last retrain: 2h ago</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Everything you need for smarter trading
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Professional-grade tools backed by state-of-the-art machine learning models.
            </p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="group hover:border-accent/50 transition-colors">
                <CardContent className="p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to get started?
          </h2>
          <p className="mt-4 text-lg opacity-90">
            Join thousands of traders using AI-powered insights for the Indian market.
          </p>
          <div className="mt-8">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/auth/signup">
                Create Free Account
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <Logo size="sm" />
            <p className="text-sm text-muted-foreground">
              2026 MarketSight. For educational purposes only. Not financial advice.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
