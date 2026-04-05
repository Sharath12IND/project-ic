'use client'

import { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { useAdminAuth } from '@/components/admin/AdminAuthGate'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Eye,
  Loader2,
  X,
  EyeOff,
} from 'lucide-react'

type Registration = {
  id: string
  pass_type: string
  full_name: string
  company_name: string | null
  email: string
  phone: string
  aadhaar: string | null
  cin: string | null
  amount_expected: number
  amount_paid: number
  payment_status: string
  payment_provider: string | null
  payment_transaction_id: string | null
  submitted_at: string
  form_data: unknown
}

const PASS_TYPES = [
  { label: 'All Types', value: 'all' },
  { label: 'Hackathon', value: 'hackathon' },
  { label: 'Startup', value: 'startup' },
  { label: 'Delegate', value: 'delegate' },
  { label: 'School', value: 'school' },
  { label: 'Visitor', value: 'visitor' },
  { label: 'Media', value: 'media' },
  { label: 'Premium Stall', value: 'stall-premium' },
  { label: 'Powered Stall', value: 'stall-powered' },
  { label: 'Standard Stall', value: 'stall-standard' },
  { label: 'Sponsor', value: 'sponsor' },
]

const PAYMENT_STATUSES = [
  { label: 'All Statuses', value: 'all' },
  { label: 'Pending', value: 'pending' },
  { label: 'Initiated', value: 'initiated' },
  { label: 'Paid', value: 'paid' },
  { label: 'Failed', value: 'failed' },
  { label: 'Refunded', value: 'refunded' },
]

const STATUS_CLASSES: Record<string, string> = {
  paid: 'bg-emerald-100 text-emerald-800 hover:bg-emerald-100',
  pending: 'bg-amber-100 text-amber-800 hover:bg-amber-100',
  initiated: 'bg-blue-100 text-blue-800 hover:bg-blue-100',
  failed: 'bg-red-100 text-red-800 hover:bg-red-100',
  refunded: 'bg-gray-100 text-gray-700 hover:bg-gray-100',
}

// Only mask email and phone — name is shown in clear
function maskEmail(v: string) {
  const [local, domain] = v.split('@')
  if (!local || !domain) return '***'
  const vis = local.length <= 2 ? local[0] || '' : local.slice(0, 2)
  return `${vis}${'*'.repeat(Math.max(local.length - vis.length, 1))}@${domain}`
}

function maskPhone(v: string) {
  const c = v.replace(/\s+/g, '')
  if (c.length <= 4) return '*'.repeat(c.length)
  return `${'*'.repeat(c.length - 4)}${c.slice(-4)}`
}

function formatDate(v: string) {
  const d = new Date(v)
  if (Number.isNaN(d.getTime())) return 'Unknown'
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: '2-digit' })
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

const PAGE_SIZE = 20

export default function RegistrationsPage() {
  const { authedFetch } = useAdminAuth()
  const searchParams = useSearchParams()
  const router = useRouter()

  const passType = searchParams.get('passType') || 'all'
  const paymentStatus = searchParams.get('paymentStatus') || 'all'
  const searchQuery = searchParams.get('search') || ''
  const pageParam = parseInt(searchParams.get('page') || '1', 10)

  const [rows, setRows] = useState<Registration[]>([])
  const [totalCount, setTotalCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [searchInput, setSearchInput] = useState(searchQuery)

  // Detail sheet
  const [selectedRow, setSelectedRow] = useState<Registration | null>(null)
  const [revealedData, setRevealedData] = useState<Record<string, string | null> | null>(null)
  const [revealLoading, setRevealLoading] = useState(false)

  // Payment status update
  const [updatingStatus, setUpdatingStatus] = useState(false)

  useEffect(() => {
    let ignore = false
    const doFetch = async () => {
      const params = new URLSearchParams()
      params.set('page', String(pageParam))
      params.set('pageSize', String(PAGE_SIZE))
      if (passType !== 'all') params.set('passType', passType)
      if (paymentStatus !== 'all') params.set('paymentStatus', paymentStatus)
      if (searchQuery) params.set('search', searchQuery)

      try {
        const res = await authedFetch(`/api/admin/registrations?${params.toString()}`)
        const data = await res.json()
        if (!ignore) {
          setRows(data.rows || [])
          setTotalCount(data.totalCount || 0)
          setLoading(false)
        }
      } catch {
        if (!ignore) {
          setRows([])
          setTotalCount(0)
          setLoading(false)
        }
      }
    }
    doFetch()
    return () => { ignore = true }
  }, [authedFetch, pageParam, passType, paymentStatus, searchQuery])

  const updateUrlParams = (updates: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString())
    Object.entries(updates).forEach(([k, v]) => {
      if (v && v !== 'all' && v !== '') params.set(k, v)
      else params.delete(k)
    })
    params.set('page', updates.page || '1')
    router.push(`/admin/registrations?${params.toString()}`)
  }

  const handleSearch = () => {
    updateUrlParams({ search: searchInput, page: '1' })
  }

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE))

  // Reveal sensitive data — no reason needed, just click
  const handleReveal = async () => {
    if (!selectedRow) return
    setRevealLoading(true)
    try {
      const res = await authedFetch(`/api/admin/registration/${selectedRow.id}/unmask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reason: 'Admin dashboard reveal',
          fields: ['full_name', 'email', 'phone', 'aadhaar', 'cin', 'payment_transaction_id'],
        }),
      })
      const data = await res.json()
      if (res.ok) {
        setRevealedData(data.fields || {})
      }
    } catch {
      // ignore
    }
    setRevealLoading(false)
  }

  // Update payment status
  const handleStatusUpdate = async (registrationId: string, newStatus: string) => {
    setUpdatingStatus(true)
    try {
      await authedFetch(`/api/admin/registration/${registrationId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentStatus: newStatus }),
      })
      router.refresh()
    } catch {
      // ignore
    }
    setUpdatingStatus(false)
  }

  return (
    <div className="p-6 lg:p-8 pb-20 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 pt-2">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-black">Registrations</h1>
          <p className="text-sm text-muted-foreground">
            {totalCount} total registrations
          </p>
        </div>
      </div>

      {/* Filters */}
      <Card className="border-border/50">
        <CardContent className="pt-4 pb-4">
          <div className="flex flex-wrap gap-3">
            <Select
              value={passType}
              onValueChange={(v) => updateUrlParams({ passType: v, page: '1' })}
            >
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Pass Type" />
              </SelectTrigger>
              <SelectContent>
                {PASS_TYPES.map((t) => (
                  <SelectItem key={t.value} value={t.value}>
                    {t.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={paymentStatus}
              onValueChange={(v) => updateUrlParams({ paymentStatus: v, page: '1' })}
            >
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Payment Status" />
              </SelectTrigger>
              <SelectContent>
                {PAYMENT_STATUSES.map((s) => (
                  <SelectItem key={s.value} value={s.value}>
                    {s.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex flex-1 gap-2">
              <Input
                placeholder="Search by name, email, phone..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="min-w-[200px]"
              />
              <Button variant="outline" size="icon" onClick={handleSearch}>
                <Search className="h-4 w-4" />
              </Button>
            </div>

            {(passType !== 'all' || paymentStatus !== 'all' || searchQuery) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push('/admin/registrations')}
                className="text-muted-foreground"
              >
                <X className="mr-1 h-3 w-3" />
                Clear
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="border-border/50 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-bold">Date</TableHead>
                <TableHead className="font-bold">Type</TableHead>
                <TableHead className="font-bold">Name</TableHead>
                <TableHead className="font-bold">Contact</TableHead>
                <TableHead className="font-bold">Amount</TableHead>
                <TableHead className="font-bold">Status</TableHead>
                <TableHead className="font-bold text-right">View</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                Array.from({ length: 8 }).map((_, i) => (
                  <TableRow key={i}>
                    {Array.from({ length: 7 }).map((_, j) => (
                      <TableCell key={j}>
                        <Skeleton className="h-4 w-full" />
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : rows.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="py-12 text-center text-muted-foreground">
                    No registrations found matching your filters.
                  </TableCell>
                </TableRow>
              ) : (
                rows.map((row) => (
                  <TableRow
                    key={row.id}
                    className="cursor-pointer hover:bg-muted/30"
                    onClick={() => {
                      setSelectedRow(row)
                      setRevealedData(null)
                    }}
                  >
                    <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                      {formatDate(row.submitted_at)}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-[0.65rem] font-bold uppercase tracking-wider">
                        {row.pass_type}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium">{row.full_name}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      <p>{maskEmail(row.email)}</p>
                      <p>{maskPhone(row.phone)}</p>
                    </TableCell>
                    <TableCell className="font-medium whitespace-nowrap">
                      {formatCurrency(row.amount_expected)}
                    </TableCell>
                    <TableCell>
                      <Badge className={STATUS_CLASSES[row.payment_status] || ''}>
                        {row.payment_status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedRow(row)
                          setRevealedData(null)
                        }}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t px-4 py-3">
          <p className="text-xs text-muted-foreground">
            Page {Math.min(pageParam, totalPages)} of {totalPages}
          </p>
          <div className="flex gap-1">
            <Button
              variant="outline"
              size="icon"
              disabled={pageParam <= 1}
              onClick={() => updateUrlParams({ page: String(pageParam - 1) })}
              className="h-8 w-8"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              disabled={pageParam >= totalPages}
              onClick={() => updateUrlParams({ page: String(pageParam + 1) })}
              className="h-8 w-8"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>

      {/* Detail Sheet */}
      <Sheet open={!!selectedRow} onOpenChange={(open) => !open && setSelectedRow(null)}>
        <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
          {selectedRow && (
            <>
              <SheetHeader>
                <SheetTitle className="text-lg font-black">
                  Registration Detail
                </SheetTitle>
                <Badge variant="outline" className="w-fit uppercase text-xs font-bold tracking-wider">
                  {selectedRow.pass_type}
                </Badge>
              </SheetHeader>

              <div className="mt-6 space-y-6">
                {/* Identity — name shown in clear */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    Identity
                  </h3>
                  <div className="space-y-2 text-sm">
                    <DetailRow label="Name" value={selectedRow.full_name} />
                    <DetailRow
                      label="Email"
                      value={revealedData?.email || maskEmail(selectedRow.email)}
                      revealed={!!revealedData?.email}
                    />
                    <DetailRow
                      label="Phone"
                      value={revealedData?.phone || maskPhone(selectedRow.phone)}
                      revealed={!!revealedData?.phone}
                    />
                    {selectedRow.company_name && (
                      <DetailRow label="Company" value={selectedRow.company_name} />
                    )}
                    <DetailRow
                      label="Aadhaar"
                      value={revealedData?.aadhaar ?? selectedRow.aadhaar ?? '-'}
                      revealed={!!revealedData?.aadhaar}
                    />
                    <DetailRow
                      label="CIN"
                      value={revealedData?.cin ?? selectedRow.cin ?? '-'}
                      revealed={!!revealedData?.cin}
                    />
                  </div>

                  {/* Simple reveal button — no reason dialog */}
                  {!revealedData ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleReveal}
                      disabled={revealLoading}
                      className="mt-2"
                    >
                      {revealLoading ? (
                        <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <EyeOff className="mr-2 h-3.5 w-3.5" />
                      )}
                      {revealLoading ? 'Revealing...' : 'Reveal Contact & ID'}
                    </Button>
                  ) : (
                    <p className="text-xs text-emerald-600 font-medium mt-2">✓ Data revealed</p>
                  )}
                </div>

                <Separator />

                {/* Payment */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    Payment
                  </h3>
                  <div className="space-y-2 text-sm">
                    <DetailRow label="Status">
                      <Badge className={STATUS_CLASSES[selectedRow.payment_status] || ''}>
                        {selectedRow.payment_status}
                      </Badge>
                    </DetailRow>
                    <DetailRow label="Expected" value={formatCurrency(selectedRow.amount_expected)} />
                    <DetailRow label="Paid" value={formatCurrency(selectedRow.amount_paid)} />
                    <DetailRow label="Provider" value={selectedRow.payment_provider || '-'} />
                    <DetailRow
                      label="Transaction ID"
                      value={
                        revealedData?.payment_transaction_id ??
                        selectedRow.payment_transaction_id ??
                        '-'
                      }
                      revealed={!!revealedData?.payment_transaction_id}
                    />
                  </div>

                  {/* Status Update */}
                  <div className="mt-3 flex items-center gap-2">
                    <Select
                      defaultValue={selectedRow.payment_status}
                      onValueChange={(v) => handleStatusUpdate(selectedRow.id, v)}
                      disabled={updatingStatus}
                    >
                      <SelectTrigger className="w-[140px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {['pending', 'initiated', 'paid', 'failed', 'refunded'].map((s) => (
                          <SelectItem key={s} value={s}>{s}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {updatingStatus && <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />}
                  </div>
                </div>

                <Separator />

                {/* Submission */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    Submission
                  </h3>
                  <DetailRow label="Submitted" value={new Date(selectedRow.submitted_at).toLocaleString('en-IN')} />
                  <DetailRow label="ID" value={selectedRow.id} />
                </div>

                <Separator />

                {/* Form Data */}
                <div className="space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    Form Payload
                  </h3>
                  <pre className="max-h-60 overflow-auto bg-muted p-3 text-xs whitespace-pre-wrap break-all">
                    {JSON.stringify(selectedRow.form_data, null, 2)}
                  </pre>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}

function DetailRow({
  label,
  value,
  revealed,
  children,
}: {
  label: string
  value?: string
  revealed?: boolean
  children?: React.ReactNode
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="text-muted-foreground shrink-0">{label}</span>
      <span className={`text-right font-medium ${revealed ? 'text-emerald-700 bg-emerald-50 px-2 py-0.5' : ''}`}>
        {children || value}
      </span>
    </div>
  )
}
