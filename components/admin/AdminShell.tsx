'use client'

import { useState, type ReactNode } from 'react'
import { AdminAuthGate, useAdminSidebar } from './AdminAuthGate'
import { AdminSidebar } from './AdminSidebar'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Menu } from 'lucide-react'

function ShellInner({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { collapsed } = useAdminSidebar()

  return (
    <div className="admin-shell flex h-screen overflow-hidden bg-[#fafafa]" style={{ height: '100vh', maxHeight: '100vh' }}>
      {/* Desktop Sidebar */}
      <div
        className={`hidden shrink-0 lg:block overflow-hidden transition-[width] duration-300 ease-in-out ${
          collapsed ? 'w-14' : 'w-60'
        }`}
      >
        <AdminSidebar className="h-full" collapsed={collapsed} />
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="fixed top-3 left-3 z-50 rounded-none bg-black text-white hover:bg-black/80 lg:hidden"
          >
            <Menu size={20} />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-60 rounded-none p-0 border-none [&>button]:hidden">
          <AdminSidebar className="h-full" collapsed={false} />
        </SheetContent>
      </Sheet>

      {/* Main Content — the ONLY scrollable area */}
      <main className="flex-1 min-w-0 overflow-y-auto overflow-x-hidden" style={{ height: '100vh' }}>
        {children}
      </main>
    </div>
  )
}

export function AdminShell({ children }: { children: ReactNode }) {
  return (
    <AdminAuthGate>
      <ShellInner>{children}</ShellInner>
    </AdminAuthGate>
  )
}
