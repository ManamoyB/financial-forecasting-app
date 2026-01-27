import { ActivityIcon } from 'lucide-react'
import { ThemeProvider } from '@/components/theme-provider'
import { ThemeToggle } from '@/components/theme-toggle'
import { Dashboard } from '@/components/dashboard'

export default function Home() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container mx-auto flex h-16 items-center justify-between px-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <ActivityIcon className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-lg font-semibold leading-none">MarketPulse AI</h1>
                <p className="text-xs text-muted-foreground">Indian Market Forecasts</p>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          {/* Hero Section */}
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              AI-Powered Market Predictions
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground text-pretty">
              Get real-time forecasts for major Indian stock market indices including next-day
              return predictions and volatility risk analysis powered by advanced machine learning
              models.
            </p>
          </div>

          {/* Dashboard */}
          <Dashboard />
        </main>

        {/* Footer */}
        <footer className="border-t">
          <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              MarketPulse AI - Financial Forecasting Platform
            </p>
            <p className="text-xs text-muted-foreground">
              Data refreshed in real-time. Not financial advice.
            </p>
          </div>
        </footer>
      </div>
    </ThemeProvider>
  )
}
