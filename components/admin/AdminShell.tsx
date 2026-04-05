'use client'

import { useState, type ReactNode } from 'react'
import { AdminAuthGate } from './AdminAuthGate'
import { AdminSidebar } from './AdminSidebar'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Menu, PanelLeftClose, PanelLeft } from 'lucide-react'

export function AdminShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  return (
    <AdminAuthGate>
      <div className="flex h-screen bg-[#fafafa]">
        {/* Desktop Sidebar — toggleable */}
        <div
          className={`hidden shrink-0 transition-all duration-200 lg:block ${
            collapsed ? 'w-0 overflow-hidden' : 'w-60'
          }`}
        >
          <AdminSidebar className="h-full" />
        </div>

        {/* Mobile Sidebar */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="fixed top-3 left-3 z-50 bg-black text-white hover:bg-black/80 lg:hidden"
            >
              <Menu size={20} />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-60 p-0 border-none [&>button]:hidden">
            <AdminSidebar className="h-full" />
          </SheetContent>
        </Sheet>

        {/* Main Content — scrollable */}
        <main className="flex-1 overflow-y-auto min-h-0">
          {/* Desktop sidebar toggle */}
          <div className="hidden lg:block sticky top-0 z-10">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCollapsed(!collapsed)}
              className="absolute top-3 left-3 h-8 w-8 text-muted-foreground hover:text-foreground"
            >
              {collapsed ? <PanelLeft size={18} /> : <PanelLeftClose size={18} />}
            </Button>
          </div>
          {children}
        </main>
      </div>
    </AdminAuthGate>
  )
}
