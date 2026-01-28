'use client'

import React from "react"

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { DashboardSidebar } from './dashboard-sidebar'
import { DashboardHeader } from './dashboard-header'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import type { IndexType } from '@/lib/types'

interface DashboardLayoutProps {
  children: React.ReactNode
  selectedIndex: IndexType
  onIndexChange: (value: IndexType) => void
  isLoading?: boolean
  lastUpdated?: string
}

export function DashboardLayout({
  children,
  selectedIndex,
  onIndexChange,
  isLoading,
  lastUpdated,
}: DashboardLayoutProps) {
  const { data: session } = useSession()
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex">
        <DashboardSidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          userName={session?.user?.name ?? 'Demo User'}
          userEmail={session?.user?.email ?? 'demo@marketsight.ai'}
          userImage={session?.user?.image ?? undefined}
        />
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="left" className="w-64 p-0">
          <DashboardSidebar
            collapsed={false}
            onToggle={() => setMobileMenuOpen(false)}
            userName={session?.user?.name ?? 'Demo User'}
            userEmail={session?.user?.email ?? 'demo@marketsight.ai'}
            userImage={session?.user?.image ?? undefined}
          />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <DashboardHeader
          selectedIndex={selectedIndex}
          onIndexChange={onIndexChange}
          onMenuClick={() => setMobileMenuOpen(true)}
          isLoading={isLoading}
          lastUpdated={lastUpdated}
        />

        <main className="flex-1 overflow-auto p-4 lg:p-6">{children}</main>
      </div>
    </div>
  )
}
