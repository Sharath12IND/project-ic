'use client'

import { useEffect, useState } from 'react'
import { useAdminAuth } from '@/components/admin/AdminAuthGate'
import { Skeleton } from '@/components/ui/skeleton'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import {
  Bar,
  BarChart,
  XAxis,
  YAxis,
  Area,
  AreaChart,
  Cell,
  Pie,
  PieChart,
  CartesianGrid,
} from 'recharts'
import {
  Users,
  TrendingUp,
  BarChart3,
  Calendar,
  IndianRupee,
} from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

type StatsData = {
  totalRegistrations: number
  totalRevenue: number
  totalExpected: number
  paidCount: number
  pendingCount: number
  byPassType: Record<string, number>
  byStatus: Record<string, number>
  revenueByPassType: Record<string, number>
  dailyCounts: Record<string, number>
}

const PASS_COLORS: Record<string, string> = {
  hackathon: '#5227FF',
  startup: '#8B5CF6',
  delegate: '#3B82F6',
  school: '#10B981',
  visitor: '#F59E0B',
  media: '#EC4899',
  'stall-premium': '#F97316',
  'stall-powered': '#06B6D4',
  'stall-standard': '#6B7280',
  sponsor: '#EF4444',
}

const PASS_LABELS: Record<string, string> = {
  hackathon: 'Hackathon',
  startup: 'Startup',
  delegate: 'Delegate',
  school: 'School',
  visitor: 'Visitor',
  media: 'Media',
  'stall-premium': 'Premium Stall',
  'stall-powered': 'Powered Stall',
  'stall-standard': 'Standard Stall',
  sponsor: 'Sponsor',
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export default function AdminDashboard() {
  const { authedFetch } = useAdminAuth()
  const [stats, setStats] = useState<StatsData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let ignore = false
    authedFetch('/api/admin/stats')
      .then((res) => res.json())
      .then((data) => {
        if (!ignore) {
          setStats(data)
          setLoading(false)
        }
      })
      .catch(() => {
        if (!ignore) setLoading(false)
      })
    return () => { ignore = true }
  }, [authedFetch])

  if (loading) return <DashboardSkeleton />

  if (!stats) {
    return (
      <div className="flex h-full items-center justify-center p-12">
        <p className="text-muted-foreground">Unable to load dashboard data.</p>
      </div>
    )
  }

  const passTypeData = Object.entries(stats.byPassType)
    .map(([type, count]) => ({
      name: PASS_LABELS[type] || type,
      count,
      fill: PASS_COLORS[type] || '#6B7280',
    }))
    .sort((a, b) => b.count - a.count)

  const passTypePieData = passTypeData.map((d) => ({
    name: d.name,
    value: d.count,
    fill: d.fill,
  }))

  const dailyData = Object.entries(stats.dailyCounts).map(([date, count]) => ({
    date: new Date(date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
    registrations: count,
  }))

  const today = new Date().toISOString().slice(0, 10)
  const todayCount = stats.dailyCounts[today] || 0
  const totalDays = Object.keys(stats.dailyCounts).length || 1

  const barConfig: ChartConfig = {
    count: { label: 'Registrations', color: '#5227FF' },
  }

  const areaConfig: ChartConfig = {
    registrations: { label: 'Registrations', color: '#5227FF' },
  }

  const pieConfig: ChartConfig = {}
  passTypePieData.forEach((s) => {
    pieConfig[s.name.toLowerCase()] = { label: s.name, color: s.fill }
  })

  return (
    <div className="p-6 lg:p-8 space-y-6 pb-20">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Image src="/logo_blue.png" alt="IC2026" width={48} height={48} className="hidden lg:block" />
        <div>
          <h1 className="text-2xl font-black tracking-tight text-black">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Innovators Conclave 2026 — Registration Overview
          </p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          label="Total Registrations"
          value={String(stats.totalRegistrations)}
          icon={<Users className="h-4 w-4" />}
        />
        <StatCard
          label="Total Amount"
          value={formatCurrency(stats.totalExpected)}
          icon={<IndianRupee className="h-4 w-4" />}
        />
        <StatCard
          label="Today"
          value={String(todayCount)}
          icon={<Calendar className="h-4 w-4" />}
        />
        <StatCard
          label="Pass Types"
          value={String(Object.keys(stats.byPassType).length)}
          icon={<BarChart3 className="h-4 w-4" />}
        />
        <StatCard
          label="Avg / Day"
          value={String(Math.round(stats.totalRegistrations / totalDays))}
          icon={<TrendingUp className="h-4 w-4" />}
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 lg:grid-cols-7">
        {/* Registration Trend */}
        <div className="lg:col-span-4 border border-border/50 bg-white p-5">
          <h3 className="text-sm font-bold mb-4">Registration Trend (30 days)</h3>
          <ChartContainer config={areaConfig} className="h-[260px] w-full">
            <AreaChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 10 }}
                tickLine={false}
                axisLine={false}
                interval="preserveStartEnd"
              />
              <YAxis tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5227FF" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#5227FF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area
                type="monotone"
                dataKey="registrations"
                stroke="#5227FF"
                strokeWidth={2}
                fill="url(#areaGrad)"
              />
            </AreaChart>
          </ChartContainer>
        </div>

        {/* Pass Type Distribution */}
        <div className="lg:col-span-3 border border-border/50 bg-white p-5">
          <h3 className="text-sm font-bold mb-4">By Pass Type</h3>
          <ChartContainer config={pieConfig} className="h-[200px] w-full">
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent />} />
              <Pie
                data={passTypePieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                strokeWidth={2}
                stroke="#fff"
              >
                {passTypePieData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>
          <div className="mt-3 flex flex-wrap justify-center gap-3">
            {passTypePieData.map((s) => (
              <div key={s.name} className="flex items-center gap-1.5 text-xs">
                <div className="h-2.5 w-2.5" style={{ backgroundColor: s.fill }} />
                <span className="text-muted-foreground">{s.name}</span>
                <span className="font-bold">{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="border border-border/50 bg-white p-5">
        <h3 className="text-sm font-bold mb-4">Registrations by Pass Type</h3>
        <ChartContainer config={barConfig} className="h-[280px] w-full">
          <BarChart data={passTypeData} layout="vertical">
            <CartesianGrid horizontal={false} strokeDasharray="3 3" stroke="#e5e5e5" />
            <XAxis type="number" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
            <YAxis
              dataKey="name"
              type="category"
              width={100}
              tick={{ fontSize: 11 }}
              tickLine={false}
              axisLine={false}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="count" radius={0}>
              {passTypeData.map((entry, i) => (
                <Cell key={i} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </div>

      {/* Quick Link */}
      <div className="bg-black text-white p-5 flex items-center justify-between">
        <div>
          <p className="font-bold">View All Registrations</p>
          <p className="text-xs text-white/50">Filter, search, and manage registration data</p>
        </div>
        <Link
          href="/admin/registrations"
          className="bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-hover"
        >
          Open Table →
        </Link>
      </div>
    </div>
  )
}

function StatCard({
  label,
  value,
  icon,
}: {
  label: string
  value: string
  icon: React.ReactNode
}) {
  return (
    <div className="border border-border/50 bg-white p-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{label}</p>
        <div className="text-brand">{icon}</div>
      </div>
      <p className="mt-2 text-2xl font-black tracking-tight">{value}</p>
    </div>
  )
}

function DashboardSkeleton() {
  return (
    <div className="p-6 lg:p-8 space-y-6 pb-20">
      <div>
        <Skeleton className="h-8 w-40" />
        <Skeleton className="mt-2 h-4 w-64" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="border border-border/50 bg-white p-4 space-y-3">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-8 w-20" />
          </div>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-7">
        <div className="lg:col-span-4 border border-border/50 bg-white p-5">
          <Skeleton className="h-[260px] w-full" />
        </div>
        <div className="lg:col-span-3 border border-border/50 bg-white p-5">
          <Skeleton className="h-[200px] w-full" />
        </div>
      </div>
    </div>
  )
}
