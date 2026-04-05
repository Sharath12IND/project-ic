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
} from 'lucide-react'
import { useAdminAuth } from './AdminAuthGate'
import { Separator } from '@/components/ui/separator'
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
]

const STALL_ITEMS = [
  { label: 'Premium Stall', href: '/admin/registrations?passType=stall-premium', icon: Crown },
  { label: 'Powered Stall', href: '/admin/registrations?passType=stall-powered', icon: Zap },
  { label: 'Standard Stall', href: '/admin/registrations?passType=stall-standard', icon: LayoutGrid },
]

export function AdminSidebar({ className }: { className?: string }) {
  const pathname = usePathname()
  const { logout, authedFetch } = useAdminAuth()

  const isActive = (href: string) => {
    if (href === '/admin') return pathname === '/admin'
    return pathname.startsWith(href.split('?')[0])
  }

  const handleExport = async () => {
    try {
      const res = await authedFetch('/api/admin/registrations/export')
      if (!res.ok) return
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `registrations-${new Date().toISOString().slice(0, 10)}.csv`
      a.click()
      URL.revokeObjectURL(url)
    } catch {
      // ignore
    }
  }

  return (
    <aside className={cn('flex h-full flex-col bg-black text-white', className)}>
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5">
        <Image src="/logo.png" alt="IC2026" width={32} height={32} className="shrink-0" />
        <div>
          <p className="text-sm font-black tracking-tight">IC2026</p>
          <p className="text-[0.6rem] font-medium uppercase tracking-widest text-white/40">Admin Panel</p>
        </div>
      </div>

      <Separator className="bg-white/10" />

      {/* Main Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <div className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'bg-brand text-white'
                    : 'text-white/60 hover:bg-white/5 hover:text-white'
                )}
              >
                <Icon size={16} />
                {item.label}
              </Link>
            )
          })}
        </div>

        <div className="mt-6">
          <p className="mb-2 px-3 text-[0.6rem] font-bold uppercase tracking-widest text-white/30">
            By Pass Type
          </p>
          <div className="space-y-0.5">
            {PASS_TYPE_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-3 py-1.5 text-xs font-medium text-white/50 transition-colors hover:bg-white/5 hover:text-white"
                >
                  <Icon size={14} />
                  {item.label}
                </Link>
              )
            })}
          </div>
        </div>

        <div className="mt-6">
          <p className="mb-2 px-3 text-[0.6rem] font-bold uppercase tracking-widest text-white/30">
            Exhibition
          </p>
          <div className="space-y-0.5">
            {STALL_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-3 py-1.5 text-xs font-medium text-white/50 transition-colors hover:bg-white/5 hover:text-white"
                >
                  <Icon size={14} />
                  {item.label}
                </Link>
              )
            })}
          </div>
        </div>
      </nav>

      <Separator className="bg-white/10" />

      {/* Footer Actions */}
      <div className="space-y-1 px-3 py-4">
        <button
          onClick={handleExport}
          className="flex w-full items-center gap-3 px-3 py-2 text-xs font-medium text-white/50 transition-colors hover:bg-white/5 hover:text-white"
        >
          <Download size={14} />
          Export CSV
        </button>
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 px-3 py-2 text-xs font-medium text-red-400/70 transition-colors hover:bg-red-500/10 hover:text-red-400"
        >
          <LogOut size={14} />
          Sign Out
        </button>
      </div>
    </aside>
  )
}
