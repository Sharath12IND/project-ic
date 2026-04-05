'use client'

import { useEffect, useState } from 'react'
import { useAdminAuth } from '@/components/admin/AdminAuthGate'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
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
  IndianRupee,
  TrendingUp,
  BarChart3,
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

const STATUS_COLORS: Record<string, string> = {
  paid: '#10B981',
  pending: '#F59E0B',
  initiated: '#3B82F6',
  failed: '#EF4444',
  refunded: '#6B7280',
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

  const statusData = Object.entries(stats.byStatus).map(([status, count]) => ({
    name: status.charAt(0).toUpperCase() + status.slice(1),
    value: count,
    fill: STATUS_COLORS[status] || '#6B7280',
  }))

  const dailyData = Object.entries(stats.dailyCounts).map(([date, count]) => ({
    date: new Date(date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
    registrations: count,
  }))

  const barConfig: ChartConfig = {
    count: { label: 'Registrations', color: '#5227FF' },
  }

  const areaConfig: ChartConfig = {
    registrations: { label: 'Registrations', color: '#5227FF' },
  }

  const pieConfig: ChartConfig = {}
  statusData.forEach((s) => {
    pieConfig[s.name.toLowerCase()] = { label: s.name, color: s.fill }
  })

  return (
    <div className="p-6 lg:p-8 pb-20 space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4 pt-2">
        <Image src="/logo.png" alt="IC2026" width={36} height={36} className="hidden lg:block" />
        <div>
          <h1 className="text-2xl font-black tracking-tight text-black">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Innovators Conclave 2026 — Registration Overview
          </p>
        </div>
      </div>

      {/* Stat Cards — focus on metrics, not payment status */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Registrations"
          value={String(stats.totalRegistrations)}
          icon={<Users className="h-4 w-4" />}
          color="text-brand"
        />
        <StatCard
          label="Revenue Expected"
          value={formatCurrency(stats.totalExpected)}
          icon={<IndianRupee className="h-4 w-4" />}
          color="text-brand"
        />
        <StatCard
          label="Pass Types Active"
          value={String(Object.keys(stats.byPassType).length)}
          icon={<BarChart3 className="h-4 w-4" />}
          color="text-brand"
        />
        <StatCard
          label="Avg. Per Day (30d)"
          value={String(Math.round(stats.totalRegistrations / 30))}
          icon={<TrendingUp className="h-4 w-4" />}
          color="text-brand"
        />
      </div>

      {/* Charts Row */}
      <div className="grid gap-4 lg:grid-cols-7">
        {/* Registration Trend */}
        <Card className="lg:col-span-4 border-border/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-bold">Registration Trend (30 days)</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent className="pb-4">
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
          </CardContent>
        </Card>

        {/* Status Distribution — smaller, not primary */}
        <Card className="lg:col-span-3 border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-bold">Status Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center pb-4">
            <ChartContainer config={pieConfig} className="h-[200px] w-full">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent />} />
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  strokeWidth={2}
                  stroke="#fff"
                >
                  {statusData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ChartContainer>
            <div className="mt-2 flex flex-wrap justify-center gap-3">
              {statusData.map((s) => (
                <div key={s.name} className="flex items-center gap-1.5 text-xs">
                  <div
                    className="h-2.5 w-2.5"
                    style={{ backgroundColor: s.fill }}
                  />
                  <span className="text-muted-foreground">{s.name}</span>
                  <span className="font-bold">{s.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Registrations by Pass Type */}
      <Card className="border-border/50">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-bold">Registrations by Pass Type</CardTitle>
        </CardHeader>
        <CardContent className="pb-4">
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
        </CardContent>
      </Card>

      {/* Quick Link */}
      <Card className="border-border/50 bg-black text-white">
        <CardContent className="flex items-center justify-between py-4">
          <div>
            <p className="font-bold">View All Registrations</p>
            <p className="text-xs text-white/50">
              Filter, search, and manage registration data
            </p>
          </div>
          <Link
            href="/admin/registrations"
            className="bg-brand px-4 py-2 text-sm font-bold text-white transition hover:bg-brand-hover"
          >
            Open Table →
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}

function StatCard({
  label,
  value,
  icon,
  color,
}: {
  label: string
  value: string
  icon: React.ReactNode
  color: string
}) {
  return (
    <Card className="border-border/50">
      <CardContent className="pt-4 pb-4">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
            {label}
          </p>
          <div className={color}>{icon}</div>
        </div>
        <p className="mt-2 text-2xl font-black tracking-tight">{value}</p>
      </CardContent>
    </Card>
  )
}

function DashboardSkeleton() {
  return (
    <div className="p-6 lg:p-8 pb-20 space-y-8">
      <div>
        <Skeleton className="h-8 w-40" />
        <Skeleton className="mt-2 h-4 w-64" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="border-border/50">
            <CardContent className="pt-4 pb-4 space-y-3">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-8 w-20" />
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-7">
        <Card className="lg:col-span-4 border-border/50">
          <CardContent className="pt-6 pb-4">
            <Skeleton className="h-[260px] w-full" />
          </CardContent>
        </Card>
        <Card className="lg:col-span-3 border-border/50">
          <CardContent className="pt-6 pb-4">
            <Skeleton className="h-[200px] w-full" />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
