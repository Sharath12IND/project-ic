'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import {
  LayoutDashboard,
  List,
  Code2,
  Rocket,
  GraduationCap,
  Users,
  Eye,
  Radio,
  Crown,
  Zap,
  LayoutGrid,
  Download,
  LogOut,
  PanelLeftClose,
  PanelLeft,
  Handshake,
} from 'lucide-react'
import { useAdminAuth, useAdminSidebar } from './AdminAuthGate'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'All Registrations', href: '/admin/registrations', icon: List },
]

const PASS_TYPE_ITEMS = [
  { label: 'Hackathon', href: '/admin/registrations?passType=hackathon', icon: Code2 },
  { label: 'Startup', href: '/admin/registrations?passType=startup', icon: Rocket },
  { label: 'School', href: '/admin/registrations?passType=school', icon: GraduationCap },
  { label: 'Delegate', href: '/admin/registrations?passType=delegate', icon: Users },
  { label: 'Visitor', href: '/admin/registrations?passType=visitor', icon: Eye },
  { label: 'Media', href: '/admin/registrations?passType=media', icon: Radio },
  { label: 'Sponsor', href: '/admin/registrations?passType=sponsor', icon: Handshake },
]

const STALL_ITEMS = [
  { label: 'Premium Stall', href: '/admin/registrations?passType=stall-premium', icon: Crown },
  { label: 'Powered Stall', href: '/admin/registrations?passType=stall-powered', icon: Zap },
  { label: 'Standard Stall', href: '/admin/registrations?passType=stall-standard', icon: LayoutGrid },
]

export function AdminSidebar({ className, collapsed }: { className?: string; collapsed: boolean }) {
  const pathname = usePathname()
  const { logout, authedFetch } = useAdminAuth()
  const { toggle } = useAdminSidebar()

  const isActive = (href: string) => {
    if (href === '/admin') return pathname === '/admin'
    return pathname.startsWith(href.split('?')[0])
  }

  const handleExport = async (masked: boolean) => {
    try {
      const url = masked
        ? '/api/admin/registrations/export?masked=true'
        : '/api/admin/registrations/export'
      const res = await authedFetch(url)
      if (!res.ok) return
      const blob = await res.blob()
      const blobUrl = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = blobUrl
      const suffix = masked ? 'masked' : 'full'
      a.download = `registrations-${suffix}-${new Date().toISOString().slice(0, 10)}.csv`
      a.click()
      URL.revokeObjectURL(blobUrl)
    } catch {
      // ignore
    }
  }

  return (
    <aside className={cn('flex h-full flex-col bg-black text-white overflow-hidden', className)}>
      {/* Header — Logo + Toggle */}
      <div className={cn(
        'flex items-center shrink-0 h-14',
        collapsed ? 'justify-center px-2' : 'gap-3 px-4'
      )}>
        {!collapsed && (
          <Image src="/logo.png" alt="IC2026" width={24} height={24} className="shrink-0" />
        )}
        {!collapsed && (
          <div className="flex-1 min-w-0">
            <p className="text-sm font-black tracking-tight leading-tight">IC2026</p>
            <p className="text-[0.55rem] font-medium uppercase tracking-widest text-white/40">Admin Panel</p>
          </div>
        )}
        <button
          onClick={toggle}
          className="hidden lg:flex items-center justify-center h-7 w-7 text-white/40 hover:text-white transition-colors shrink-0"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <PanelLeft size={16} /> : <PanelLeftClose size={16} />}
        </button>
      </div>

      <div className="mx-2 border-t border-white/10" />

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2 py-2">
        <div className="space-y-0.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                title={collapsed ? item.label : undefined}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap',
                  collapsed && 'justify-center px-2',
                  active
                    ? 'bg-brand text-white'
                    : 'text-white/60 hover:bg-white/5 hover:text-white'
                )}
              >
                <Icon size={16} className="shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            )
          })}
        </div>

        {!collapsed ? (
          <p className="mt-4 mb-1.5 px-3 text-[0.55rem] font-bold uppercase tracking-widest text-white/30">
            By Pass Type
          </p>
        ) : (
          <div className="my-2 mx-1 border-t border-white/10" />
        )}
        <div className="space-y-0.5">
          {PASS_TYPE_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                title={collapsed ? item.label : undefined}
                className={cn(
                  'flex items-center gap-3 px-3 py-1.5 text-xs font-medium text-white/50 transition-colors hover:bg-white/5 hover:text-white whitespace-nowrap',
                  collapsed && 'justify-center px-2'
                )}
              >
                <Icon size={14} className="shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            )
          })}
        </div>

        {!collapsed ? (
          <p className="mt-4 mb-1.5 px-3 text-[0.55rem] font-bold uppercase tracking-widest text-white/30">
            Exhibition
          </p>
        ) : (
          <div className="my-2 mx-1 border-t border-white/10" />
        )}
        <div className="space-y-0.5">
          {STALL_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                title={collapsed ? item.label : undefined}
                className={cn(
                  'flex items-center gap-3 px-3 py-1.5 text-xs font-medium text-white/50 transition-colors hover:bg-white/5 hover:text-white whitespace-nowrap',
                  collapsed && 'justify-center px-2'
                )}
              >
                <Icon size={14} className="shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            )
          })}
        </div>
      </nav>

      <div className="mx-2 border-t border-white/10" />

      {/* Footer */}
      <div className="space-y-0.5 px-2 py-2 shrink-0">
        {collapsed ? (
          <button
            onClick={() => handleExport(false)}
            title="Export CSV (Full)"
            className="flex w-full items-center justify-center px-2 py-2 text-xs font-medium text-white/50 transition-colors hover:bg-white/5 hover:text-white"
          >
            <Download size={14} />
          </button>
        ) : (
          <>
            <button
              onClick={() => handleExport(false)}
              className="flex w-full items-center gap-3 px-3 py-1.5 text-xs font-medium text-white/50 transition-colors hover:bg-white/5 hover:text-white whitespace-nowrap"
            >
              <Download size={14} className="shrink-0" />
              Export Full CSV
            </button>
            <button
              onClick={() => handleExport(true)}
              className="flex w-full items-center gap-3 px-3 py-1.5 text-xs font-medium text-white/50 transition-colors hover:bg-white/5 hover:text-white whitespace-nowrap"
            >
              <Download size={14} className="shrink-0" />
              Export Masked CSV
            </button>
          </>
        )}
        <button
          onClick={logout}
          title={collapsed ? 'Sign Out' : undefined}
          className={cn(
            'flex w-full items-center gap-3 px-3 py-2 text-xs font-medium text-red-400/70 transition-colors hover:bg-red-500/10 hover:text-red-400 whitespace-nowrap',
            collapsed && 'justify-center px-2'
          )}
        >
          <LogOut size={14} className="shrink-0" />
          {!collapsed && 'Sign Out'}
        </button>
      </div>
    </aside>
  )
}
