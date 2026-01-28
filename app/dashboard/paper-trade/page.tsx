'use client'

import { useState, useMemo } from 'react'
import { SessionProvider } from 'next-auth/react'
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  History,
} from 'lucide-react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { INDICES, type IndexType, type PaperTrade, type Portfolio } from '@/lib/types'

// Demo data
const demoTrades: PaperTrade[] = [
  {
    id: '1',
    index: 'NIFTY50',
    type: 'BUY',
    price: 22350,
    quantity: 10,
    timestamp: '2026-01-25T09:30:00Z',
    currentValue: 22500 * 10,
    pnl: 1500,
  },
  {
    id: '2',
    index: 'NIFTY_BANK',
    type: 'BUY',
    price: 47800,
    quantity: 5,
    timestamp: '2026-01-26T10:15:00Z',
    currentValue: 48200 * 5,
    pnl: 2000,
  },
  {
    id: '3',
    index: 'SENSEX',
    type: 'SELL',
    price: 74500,
    quantity: 2,
    timestamp: '2026-01-27T11:00:00Z',
  },
]

const demoPortfolio: Portfolio = {
  holdings: [
    {
      index: 'NIFTY50',
      quantity: 10,
      avgPrice: 22350,
      currentPrice: 22500,
      pnl: 1500,
      pnlPercent: 0.67,
    },
    {
      index: 'NIFTY_BANK',
      quantity: 5,
      avgPrice: 47800,
      currentPrice: 48200,
      pnl: 2000,
      pnlPercent: 0.84,
    },
  ],
  totalValue: 466000,
  totalPnl: 3500,
  cash: 500000,
}

function PaperTradeContent() {
  const [selectedIndex, setSelectedIndex] = useState<IndexType>('NIFTY50')
  const [trades, setTrades] = useState<PaperTrade[]>(demoTrades)
  const [portfolio, setPortfolio] = useState<Portfolio>(demoPortfolio)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  // Trade form state
  const [tradeIndex, setTradeIndex] = useState<IndexType>('NIFTY50')
  const [tradeType, setTradeType] = useState<'BUY' | 'SELL'>('BUY')
  const [tradeQuantity, setTradeQuantity] = useState('')
  const [tradePrice, setTradePrice] = useState('')

  const totalPortfolioValue = useMemo(() => {
    return portfolio.totalValue + portfolio.cash
  }, [portfolio])

  const handleExecuteTrade = () => {
    const newTrade: PaperTrade = {
      id: Date.now().toString(),
      index: tradeIndex,
      type: tradeType,
      price: Number(tradePrice),
      quantity: Number(tradeQuantity),
      timestamp: new Date().toISOString(),
    }
    setTrades([newTrade, ...trades])
    setIsDialogOpen(false)
    setTradeQuantity('')
    setTradePrice('')
  }

  return (
    <DashboardLayout selectedIndex={selectedIndex} onIndexChange={setSelectedIndex}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Paper Trading</h1>
            <p className="text-muted-foreground">
              Practice trading with virtual money
            </p>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                New Trade
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Execute Paper Trade</DialogTitle>
                <DialogDescription>
                  This is a simulated trade for practice purposes only.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Index</Label>
                  <Select
                    value={tradeIndex}
                    onValueChange={(v) => setTradeIndex(v as IndexType)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {INDICES.map((index) => (
                        <SelectItem key={index.value} value={index.value}>
                          {index.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Trade Type</Label>
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant={tradeType === 'BUY' ? 'default' : 'outline'}
                      className={`flex-1 ${tradeType === 'BUY' ? '' : 'bg-transparent'}`}
                      onClick={() => setTradeType('BUY')}
                    >
                      <TrendingUp className="mr-2 h-4 w-4" />
                      Buy
                    </Button>
                    <Button
                      type="button"
                      variant={tradeType === 'SELL' ? 'default' : 'outline'}
                      className={`flex-1 ${tradeType === 'SELL' ? '' : 'bg-transparent'}`}
                      onClick={() => setTradeType('SELL')}
                    >
                      <TrendingDown className="mr-2 h-4 w-4" />
                      Sell
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Quantity</Label>
                    <Input
                      type="number"
                      min="1"
                      placeholder="10"
                      value={tradeQuantity}
                      onChange={(e) => setTradeQuantity(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Price</Label>
                    <Input
                      type="number"
                      placeholder="22500"
                      value={tradePrice}
                      onChange={(e) => setTradePrice(e.target.value)}
                    />
                  </div>
                </div>

                {tradeQuantity && tradePrice && (
                  <div className="rounded-lg bg-muted p-3">
                    <p className="text-sm text-muted-foreground">Order Value</p>
                    <p className="text-lg font-bold">
                      {(Number(tradeQuantity) * Number(tradePrice)).toLocaleString('en-IN', {
                        style: 'currency',
                        currency: 'INR',
                        maximumFractionDigits: 0,
                      })}
                    </p>
                  </div>
                )}
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)} className="bg-transparent">
                  Cancel
                </Button>
                <Button
                  onClick={handleExecuteTrade}
                  disabled={!tradeQuantity || !tradePrice}
                  className={tradeType === 'BUY' ? 'bg-chart-1 hover:bg-chart-1/90' : 'bg-chart-2 hover:bg-chart-2/90'}
                >
                  Execute {tradeType}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Portfolio Summary */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Value</p>
                  <p className="text-2xl font-bold">
                    {totalPortfolioValue.toLocaleString('en-IN', {
                      style: 'currency',
                      currency: 'INR',
                      maximumFractionDigits: 0,
                    })}
                  </p>
                </div>
                <div className="rounded-lg bg-accent/10 p-2">
                  <Wallet className="h-5 w-5 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Invested</p>
                  <p className="text-2xl font-bold">
                    {portfolio.totalValue.toLocaleString('en-IN', {
                      style: 'currency',
                      currency: 'INR',
                      maximumFractionDigits: 0,
                    })}
                  </p>
                </div>
                <div className="rounded-lg bg-chart-4/10 p-2">
                  <TrendingUp className="h-5 w-5 text-chart-4" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total P&L</p>
                  <p className={`text-2xl font-bold ${portfolio.totalPnl >= 0 ? 'text-chart-1' : 'text-chart-2'}`}>
                    {portfolio.totalPnl >= 0 ? '+' : ''}
                    {portfolio.totalPnl.toLocaleString('en-IN', {
                      style: 'currency',
                      currency: 'INR',
                      maximumFractionDigits: 0,
                    })}
                  </p>
                </div>
                <div className={`rounded-lg p-2 ${portfolio.totalPnl >= 0 ? 'bg-chart-1/10' : 'bg-chart-2/10'}`}>
                  {portfolio.totalPnl >= 0 ? (
                    <ArrowUpRight className="h-5 w-5 text-chart-1" />
                  ) : (
                    <ArrowDownRight className="h-5 w-5 text-chart-2" />
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Available Cash</p>
                  <p className="text-2xl font-bold">
                    {portfolio.cash.toLocaleString('en-IN', {
                      style: 'currency',
                      currency: 'INR',
                      maximumFractionDigits: 0,
                    })}
                  </p>
                </div>
                <div className="rounded-lg bg-muted p-2">
                  <Wallet className="h-5 w-5 text-muted-foreground" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Holdings & History Tabs */}
        <Tabs defaultValue="holdings">
          <TabsList>
            <TabsTrigger value="holdings">Holdings</TabsTrigger>
            <TabsTrigger value="history">Trade History</TabsTrigger>
          </TabsList>

          <TabsContent value="holdings" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Current Holdings</CardTitle>
                <CardDescription>Your active paper trading positions</CardDescription>
              </CardHeader>
              <CardContent>
                {portfolio.holdings.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12">
                    <Wallet className="h-12 w-12 text-muted-foreground/50" />
                    <p className="mt-4 text-muted-foreground">No holdings yet</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Index</TableHead>
                        <TableHead className="text-right">Qty</TableHead>
                        <TableHead className="text-right">Avg Price</TableHead>
                        <TableHead className="text-right">Current</TableHead>
                        <TableHead className="text-right">P&L</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {portfolio.holdings.map((holding) => (
                        <TableRow key={holding.index}>
                          <TableCell>
                            <Badge variant="secondary">
                              {INDICES.find((i) => i.value === holding.index)?.label}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right font-mono">
                            {holding.quantity}
                          </TableCell>
                          <TableCell className="text-right font-mono">
                            {holding.avgPrice.toLocaleString('en-IN')}
                          </TableCell>
                          <TableCell className="text-right font-mono">
                            {holding.currentPrice.toLocaleString('en-IN')}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className={holding.pnl >= 0 ? 'text-chart-1' : 'text-chart-2'}>
                              <span className="font-mono font-medium">
                                {holding.pnl >= 0 ? '+' : ''}
                                {holding.pnl.toLocaleString('en-IN')}
                              </span>
                              <span className="ml-1 text-xs">
                                ({holding.pnlPercent >= 0 ? '+' : ''}
                                {holding.pnlPercent.toFixed(2)}%)
                              </span>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Trade History</CardTitle>
                <CardDescription>Recent paper trading activity</CardDescription>
              </CardHeader>
              <CardContent>
                {trades.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12">
                    <History className="h-12 w-12 text-muted-foreground/50" />
                    <p className="mt-4 text-muted-foreground">No trades yet</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Index</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead className="text-right">Qty</TableHead>
                        <TableHead className="text-right">Price</TableHead>
                        <TableHead className="text-right">Value</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {trades.map((trade) => (
                        <TableRow key={trade.id}>
                          <TableCell className="text-muted-foreground">
                            {new Date(trade.timestamp).toLocaleDateString('en-IN', {
                              day: '2-digit',
                              month: 'short',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary">
                              {INDICES.find((i) => i.value === trade.index)?.label}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge
                              className={
                                trade.type === 'BUY'
                                  ? 'bg-chart-1/15 text-chart-1 border-chart-1/30'
                                  : 'bg-chart-2/15 text-chart-2 border-chart-2/30'
                              }
                            >
                              {trade.type}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right font-mono">
                            {trade.quantity}
                          </TableCell>
                          <TableCell className="text-right font-mono">
                            {trade.price.toLocaleString('en-IN')}
                          </TableCell>
                          <TableCell className="text-right font-mono">
                            {(trade.price * trade.quantity).toLocaleString('en-IN', {
                              style: 'currency',
                              currency: 'INR',
                              maximumFractionDigits: 0,
                            })}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}

export default function PaperTradePage() {
  return (
    <SessionProvider>
      <PaperTradeContent />
    </SessionProvider>
  )
}
