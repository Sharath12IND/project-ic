'use client'

import { useEffect, useState, useRef, useCallback } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { useAdminAuth } from '@/components/admin/AdminAuthGate'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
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
import {
  Search,
  ChevronLeft,
  ChevronRight,
  Eye,
  Loader2,
  X,
  EyeOff,
  Copy,
  Check,
  RefreshCw,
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
  form_data: Record<string, unknown> | null
}

const PASS_TYPES = [
  { label: 'All Types', value: 'all' },
  { label: 'Hackathon', value: 'hackathon' },
  { label: 'Startup', value: 'startup' },
  { label: 'Delegate', value: 'delegate' },
  { label: 'School', value: 'school' },
  { label: 'Visitor', value: 'visitor' },
  { label: 'Media', value: 'media' },
  { label: 'Sponsor', value: 'sponsor' },
  { label: 'Premium Stall', value: 'stall-premium' },
  { label: 'Powered Stall', value: 'stall-powered' },
  { label: 'Standard Stall', value: 'stall-standard' },
]

const STATUS_CLASSES: Record<string, string> = {
  paid: 'bg-emerald-500/10 text-emerald-700 border-emerald-200',
  pending: 'bg-amber-500/10 text-amber-700 border-amber-200',
  initiated: 'bg-blue-500/10 text-blue-700 border-blue-200',
  failed: 'bg-red-500/10 text-red-700 border-red-200',
  refunded: 'bg-gray-500/10 text-gray-700 border-gray-200',
}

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

function maskIdentifier(v: string, visibleDigits = 4) {
  const c = v.replace(/\s+/g, '')
  if (c.length <= visibleDigits) return '*'.repeat(c.length)
  return `${'*'.repeat(c.length - visibleDigits)}${c.slice(-visibleDigits)}`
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
  const [copiedField, setCopiedField] = useState<string | null>(null)

  // Debounced search
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  // Manual refresh counter
  const [refreshKey, setRefreshKey] = useState(0)
  // Track fetch requests to avoid stale updates
  const fetchIdRef = useRef(0)

  const doSearch = useCallback((term: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (term) params.set('search', term)
    else params.delete('search')
    params.set('page', '1')
    router.push(`/admin/registrations?${params.toString()}`)
  }, [searchParams, router])

  const handleSearchInput = (val: string) => {
    setSearchInput(val)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      doSearch(val)
    }, 400)
  }

  useEffect(() => {
    const id = ++fetchIdRef.current
    const doFetch = async () => {
      const params = new URLSearchParams()
      params.set('page', String(pageParam))
      params.set('pageSize', String(PAGE_SIZE))
      if (passType !== 'all') params.set('passType', passType)
      if (searchQuery) params.set('search', searchQuery)

      try {
        const res = await authedFetch(`/api/admin/registrations?${params.toString()}`)
        const data = await res.json()
        if (id === fetchIdRef.current) {
          setRows(data.rows || [])
          setTotalCount(data.totalCount || 0)
          setLoading(false)
        }
      } catch {
        if (id === fetchIdRef.current) {
          setRows([])
          setTotalCount(0)
          setLoading(false)
        }
      }
    }
    // Reset loading synchronously via a layout-safe pattern:
    // we initialize loading=true, and each dependency change triggers this
    // effect which will set loading=false when the fetch completes.
    // For subsequent fetches, we rely on the skeleton rows showing empty state.
    doFetch()
  }, [authedFetch, pageParam, passType, searchQuery, refreshKey])

  const updateUrlParams = (updates: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString())
    Object.entries(updates).forEach(([k, v]) => {
      if (v && v !== 'all' && v !== '') params.set(k, v)
      else params.delete(k)
    })
    if (!updates.page) params.set('page', '1')
    router.push(`/admin/registrations?${params.toString()}`)
  }

  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE))

  // Reveal — direct click, no reason needed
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
      if (res.ok && data.fields) {
        setRevealedData(data.fields)
      }
    } catch {
      // ignore
    }
    setRevealLoading(false)
  }

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text)
    setCopiedField(field)
    setTimeout(() => setCopiedField(null), 1500)
  }

  return (
    <div className="p-6 lg:p-8 space-y-5 pb-20">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black tracking-tight text-black">Registrations</h1>
        <p className="text-sm text-muted-foreground">{totalCount} total</p>
      </div>

      {/* Filters */}
      <div className="border border-border/50 bg-white p-4">
        <div className="flex flex-wrap gap-3">
          <Select
            value={passType}
            onValueChange={(v) => updateUrlParams({ passType: v, page: '1' })}
          >
            <SelectTrigger className="w-[160px] rounded-none">
              <SelectValue placeholder="Pass Type" />
            </SelectTrigger>
            <SelectContent className="rounded-none">
              {PASS_TYPES.map((t) => (
                <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="flex flex-1 gap-2">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, email, phone..."
                value={searchInput}
                onChange={(e) => handleSearchInput(e.target.value)}
                className="pl-9 rounded-none"
              />
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setRefreshKey(k => k + 1)}
              title="Refresh data"
              className="shrink-0 rounded-none h-9 w-9"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </Button>
          </div>

          {(passType !== 'all' || searchQuery) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearchInput('')
                router.push('/admin/registrations')
              }}
              className="text-muted-foreground"
            >
              <X className="mr-1 h-3 w-3" />
              Clear
            </Button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="border border-border/50 bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 border-b">
                <TableHead className="font-bold text-[0.65rem] uppercase tracking-wider">Date</TableHead>
                <TableHead className="font-bold text-[0.65rem] uppercase tracking-wider">Type</TableHead>
                <TableHead className="font-bold text-[0.65rem] uppercase tracking-wider">Name</TableHead>
                <TableHead className="font-bold text-[0.65rem] uppercase tracking-wider">Contact</TableHead>
                <TableHead className="font-bold text-[0.65rem] uppercase tracking-wider text-right">Amount</TableHead>
                <TableHead className="font-bold text-[0.65rem] uppercase tracking-wider">Status</TableHead>
                <TableHead className="font-bold text-[0.65rem] uppercase tracking-wider text-center w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                Array.from({ length: 8 }).map((_, i) => (
                  <TableRow key={i}>
                    {Array.from({ length: 7 }).map((_, j) => (
                      <TableCell key={j}><Skeleton className="h-4 w-full" /></TableCell>
                    ))}
                  </TableRow>
                ))
              ) : rows.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="py-16 text-center text-muted-foreground">
                    No registrations found.
                  </TableCell>
                </TableRow>
              ) : (
                rows.map((row) => (
                  <TableRow
                    key={row.id}
                    className="cursor-pointer hover:bg-muted/20 transition-colors"
                    onClick={() => { setSelectedRow(row); setRevealedData(null) }}
                  >
                    <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                      {formatDate(row.submitted_at)}
                    </TableCell>
                    <TableCell>
                      <span className="inline-block border border-border px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider">
                        {row.pass_type}
                      </span>
                    </TableCell>
                    <TableCell className="font-medium text-sm">{row.full_name}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      <p>{maskEmail(row.email)}</p>
                      <p className="mt-0.5">{maskPhone(row.phone)}</p>
                    </TableCell>
                    <TableCell className="font-medium whitespace-nowrap text-right text-sm">
                      {formatCurrency(row.amount_expected)}
                    </TableCell>
                    <TableCell>
                      <span className={`inline-block border px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider ${STATUS_CLASSES[row.payment_status] || ''}`}>
                        {row.payment_status}
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedRow(row)
                          setRevealedData(null)
                        }}
                      >
                        <Eye className="h-3.5 w-3.5" />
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
            Page {Math.min(pageParam, totalPages)} of {totalPages} · {totalCount} records
          </p>
          <div className="flex gap-1">
            <Button
              variant="outline"
              size="icon"
              disabled={pageParam <= 1}
              onClick={() => updateUrlParams({ page: String(pageParam - 1) })}
              className="h-8 w-8 rounded-none"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              disabled={pageParam >= totalPages}
              onClick={() => updateUrlParams({ page: String(pageParam + 1) })}
              className="h-8 w-8 rounded-none"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Detail Sheet — proper padding, close doesn't collide */}
      <Sheet open={!!selectedRow} onOpenChange={(open) => !open && setSelectedRow(null)}>
        <SheetContent className="w-full sm:max-w-lg overflow-y-auto rounded-none p-0">
          {selectedRow && (
            <div className="p-6 pt-12">
              <SheetHeader className="pb-4 mb-4 border-b">
                <div className="flex items-start gap-3">
                  <div className="flex-1 min-w-0">
                    <SheetTitle className="text-lg font-black leading-tight">
                      {selectedRow.full_name}
                    </SheetTitle>
                    <p className="text-xs text-muted-foreground mt-1">
                      Registered {new Date(selectedRow.submitted_at).toLocaleString('en-IN')}
                    </p>
                  </div>
                  <span className="border border-border px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider shrink-0">
                    {selectedRow.pass_type}
                  </span>
                </div>
              </SheetHeader>

              <div className="space-y-6">
                {/* Contact */}
                <DetailSection title="Contact Information">
                  <InfoRow
                    label="Email"
                    value={revealedData?.email || maskEmail(selectedRow.email)}
                    revealed={!!revealedData?.email}
                    onCopy={revealedData?.email ? () => copyToClipboard(revealedData.email!, 'email') : undefined}
                    copied={copiedField === 'email'}
                  />
                  <InfoRow
                    label="Phone"
                    value={revealedData?.phone || maskPhone(selectedRow.phone)}
                    revealed={!!revealedData?.phone}
                    onCopy={revealedData?.phone ? () => copyToClipboard(revealedData.phone!, 'phone') : undefined}
                    copied={copiedField === 'phone'}
                  />
                  {selectedRow.company_name && (
                    <InfoRow label="Company" value={selectedRow.company_name} />
                  )}
                </DetailSection>

                {/* IDs — masked by default, revealed on button click */}
                <DetailSection title="ID Documents">
                  <InfoRow
                    label="Aadhaar"
                    value={
                      revealedData !== null
                        ? (revealedData.aadhaar || 'Not provided')
                        : selectedRow.aadhaar
                          ? maskIdentifier(selectedRow.aadhaar)
                          : 'Not provided'
                    }
                    revealed={revealedData !== null && !!revealedData.aadhaar}
                    onCopy={revealedData?.aadhaar ? () => copyToClipboard(revealedData.aadhaar!, 'aadhaar') : undefined}
                    copied={copiedField === 'aadhaar'}
                  />
                  <InfoRow
                    label="CIN"
                    value={
                      revealedData !== null
                        ? (revealedData.cin || 'Not provided')
                        : selectedRow.cin
                          ? maskIdentifier(selectedRow.cin, 6)
                          : 'Not provided'
                    }
                    revealed={revealedData !== null && !!revealedData.cin}
                  />
                </DetailSection>

                {/* Reveal button */}
                {revealedData === null ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleReveal}
                    disabled={revealLoading}
                    className="rounded-none w-full"
                  >
                    {revealLoading ? (
                      <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <EyeOff className="mr-2 h-3.5 w-3.5" />
                    )}
                    {revealLoading ? 'Revealing...' : 'Reveal Sensitive Data'}
                  </Button>
                ) : (
                  <p className="text-xs text-emerald-600 font-medium text-center">✓ Sensitive data revealed</p>
                )}

                {/* Payment */}
                <DetailSection title="Payment" border>
                  <InfoRow label="Status">
                    <span className={`inline-block border px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider ${STATUS_CLASSES[selectedRow.payment_status] || ''}`}>
                      {selectedRow.payment_status}
                    </span>
                  </InfoRow>
                  <InfoRow label="Expected" value={formatCurrency(selectedRow.amount_expected)} />
                  <InfoRow label="Paid" value={formatCurrency(selectedRow.amount_paid)} />
                  <InfoRow label="Provider" value={selectedRow.payment_provider || '-'} />
                  <InfoRow
                    label="Txn ID"
                    value={revealedData?.payment_transaction_id ?? selectedRow.payment_transaction_id ?? '-'}
                    revealed={!!revealedData?.payment_transaction_id}
                  />
                </DetailSection>

                {/* Metadata */}
                <DetailSection title="Registration ID" border>
                  <p className="text-xs font-mono text-muted-foreground break-all">{selectedRow.id}</p>
                </DetailSection>

                {/* Form Data */}
                {selectedRow.form_data && (
                  <DetailSection title="Form Payload" border>
                    <pre className="max-h-48 overflow-auto bg-muted p-3 text-xs whitespace-pre-wrap break-all font-mono">
                      {JSON.stringify(selectedRow.form_data, null, 2)}
                    </pre>
                  </DetailSection>
                )}
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}

function DetailSection({ title, children, border }: { title: string; children: React.ReactNode; border?: boolean }) {
  return (
    <section className={border ? 'border-t pt-5' : ''}>
      <h4 className="text-[0.6rem] font-bold uppercase tracking-widest text-muted-foreground mb-3">
        {title}
      </h4>
      <div className="space-y-0">{children}</div>
    </section>
  )
}

function InfoRow({
  label,
  value,
  revealed,
  children,
  onCopy,
  copied,
}: {
  label: string
  value?: string
  revealed?: boolean
  children?: React.ReactNode
  onCopy?: () => void
  copied?: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-2 border-b border-dashed border-border/40 last:border-0">
      <span className="text-[0.65rem] text-muted-foreground shrink-0 uppercase tracking-wider font-medium">{label}</span>
      <div className="flex items-center gap-2 min-w-0">
        <span className={`text-sm text-right truncate ${revealed ? 'text-emerald-700 font-medium' : ''}`}>
          {children || value}
        </span>
        {onCopy && (
          <button onClick={onCopy} className="shrink-0 text-muted-foreground hover:text-foreground transition-colors">
            {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
          </button>
        )}
      </div>
    </div>
  )
}
