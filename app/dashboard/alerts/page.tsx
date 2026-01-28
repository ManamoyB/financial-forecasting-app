'use client'

import { useState } from 'react'
import { SessionProvider } from 'next-auth/react'
import { Plus, Trash2, Bell, BellOff, TrendingUp, TrendingDown, Shield } from 'lucide-react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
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
import { INDICES, type IndexType, type Alert } from '@/lib/types'

// Demo alerts
const demoAlerts: Alert[] = [
  {
    id: '1',
    index: 'NIFTY50',
    condition: 'return_above',
    threshold: 0.5,
    enabled: true,
    createdAt: '2026-01-27T10:00:00Z',
  },
  {
    id: '2',
    index: 'NIFTY_BANK',
    condition: 'return_below',
    threshold: -0.3,
    enabled: true,
    createdAt: '2026-01-26T14:30:00Z',
  },
  {
    id: '3',
    index: 'SENSEX',
    condition: 'confidence_is',
    threshold: 'HIGH',
    enabled: false,
    createdAt: '2026-01-25T09:15:00Z',
  },
]

function AlertsContent() {
  const [selectedIndex, setSelectedIndex] = useState<IndexType>('NIFTY50')
  const [alerts, setAlerts] = useState<Alert[]>(demoAlerts)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  // New alert form state
  const [newAlertIndex, setNewAlertIndex] = useState<IndexType>('NIFTY50')
  const [newAlertCondition, setNewAlertCondition] = useState<Alert['condition']>('return_above')
  const [newAlertThreshold, setNewAlertThreshold] = useState('')

  const handleToggleAlert = (id: string) => {
    setAlerts(
      alerts.map((alert) =>
        alert.id === id ? { ...alert, enabled: !alert.enabled } : alert
      )
    )
  }

  const handleDeleteAlert = (id: string) => {
    setAlerts(alerts.filter((alert) => alert.id !== id))
  }

  const handleCreateAlert = () => {
    const newAlert: Alert = {
      id: Date.now().toString(),
      index: newAlertIndex,
      condition: newAlertCondition,
      threshold: newAlertCondition === 'confidence_is' ? newAlertThreshold : Number(newAlertThreshold),
      enabled: true,
      createdAt: new Date().toISOString(),
    }
    setAlerts([newAlert, ...alerts])
    setIsDialogOpen(false)
    setNewAlertThreshold('')
  }

  const getConditionLabel = (condition: Alert['condition']) => {
    switch (condition) {
      case 'return_above':
        return 'Predicted Return Above'
      case 'return_below':
        return 'Predicted Return Below'
      case 'confidence_is':
        return 'Confidence Level Is'
    }
  }

  const getConditionIcon = (condition: Alert['condition']) => {
    switch (condition) {
      case 'return_above':
        return <TrendingUp className="h-4 w-4 text-chart-1" />
      case 'return_below':
        return <TrendingDown className="h-4 w-4 text-chart-2" />
      case 'confidence_is':
        return <Shield className="h-4 w-4 text-chart-4" />
    }
  }

  const formatThreshold = (alert: Alert) => {
    if (alert.condition === 'confidence_is') {
      return alert.threshold as string
    }
    const value = alert.threshold as number
    return `${value >= 0 ? '+' : ''}${value}%`
  }

  return (
    <DashboardLayout selectedIndex={selectedIndex} onIndexChange={setSelectedIndex}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Price Alerts</h1>
            <p className="text-muted-foreground">
              Get notified when predictions meet your criteria
            </p>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                New Alert
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Alert</DialogTitle>
                <DialogDescription>
                  Set up a notification trigger for your selected conditions.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Index</Label>
                  <Select
                    value={newAlertIndex}
                    onValueChange={(v) => setNewAlertIndex(v as IndexType)}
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
                  <Label>Condition</Label>
                  <Select
                    value={newAlertCondition}
                    onValueChange={(v) => setNewAlertCondition(v as Alert['condition'])}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="return_above">Predicted Return Above</SelectItem>
                      <SelectItem value="return_below">Predicted Return Below</SelectItem>
                      <SelectItem value="confidence_is">Confidence Level Is</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>
                    {newAlertCondition === 'confidence_is' ? 'Confidence Level' : 'Threshold (%)'}
                  </Label>
                  {newAlertCondition === 'confidence_is' ? (
                    <Select value={newAlertThreshold} onValueChange={setNewAlertThreshold}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="HIGH">HIGH</SelectItem>
                        <SelectItem value="MEDIUM">MEDIUM</SelectItem>
                        <SelectItem value="LOW">LOW</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <Input
                      type="number"
                      step="0.1"
                      placeholder="e.g., 0.5"
                      value={newAlertThreshold}
                      onChange={(e) => setNewAlertThreshold(e.target.value)}
                    />
                  )}
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)} className="bg-transparent">
                  Cancel
                </Button>
                <Button onClick={handleCreateAlert} disabled={!newAlertThreshold}>
                  Create Alert
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Alerts List */}
        <div className="space-y-4">
          {alerts.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16">
                <Bell className="h-12 w-12 text-muted-foreground/50" />
                <p className="mt-4 text-muted-foreground">No alerts configured</p>
                <Button className="mt-4" onClick={() => setIsDialogOpen(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Create Your First Alert
                </Button>
              </CardContent>
            </Card>
          ) : (
            alerts.map((alert) => (
              <Card key={alert.id} className={!alert.enabled ? 'opacity-60' : ''}>
                <CardContent className="flex items-center justify-between py-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                        alert.enabled ? 'bg-accent/10' : 'bg-muted'
                      }`}
                    >
                      {alert.enabled ? (
                        <Bell className="h-5 w-5 text-accent" />
                      ) : (
                        <BellOff className="h-5 w-5 text-muted-foreground" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">
                          {INDICES.find((i) => i.value === alert.index)?.label}
                        </Badge>
                        {getConditionIcon(alert.condition)}
                        <span className="text-sm font-medium">
                          {getConditionLabel(alert.condition)}
                        </span>
                        <span
                          className={`font-mono text-sm font-bold ${
                            alert.condition === 'return_above'
                              ? 'text-chart-1'
                              : alert.condition === 'return_below'
                                ? 'text-chart-2'
                                : 'text-chart-4'
                          }`}
                        >
                          {formatThreshold(alert)}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Created {new Date(alert.createdAt).toLocaleDateString('en-IN')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Switch
                      checked={alert.enabled}
                      onCheckedChange={() => handleToggleAlert(alert.id)}
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteAlert(alert.id)}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}

export default function AlertsPage() {
  return (
    <SessionProvider>
      <AlertsContent />
    </SessionProvider>
  )
}
