import type { Metadata } from 'next'
import Link from 'next/link'
import { getSupabaseAdmin } from '@/lib/supabase-admin'
import { PaymentStatusControl } from '@/components/admin/PaymentStatusControl'
import { SensitiveDataReveal } from '@/components/admin/SensitiveDataReveal'
import {
  formatCurrency,
  formatDateTime,
  maskEmail,
  maskName,
  maskPhone,
  normalizeAdminSearchTerm,
} from '@/lib/admin-utils'

type SearchParams = Record<string, string | string[] | undefined>

type AdminRow = {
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
  submitted_at: string
}

type AdminSelectedRow = AdminRow & {
  payment_transaction_id: string | null
  form_data: unknown
}

const PASS_TYPE_OPTIONS = [
  'all',
  'delegate',
  'visitor',
  'startup',
  'hackathon',
  'media',
  'school',
  'sponsor',
  'stall-premium',
  'stall-powered',
  'stall-standard',
] as const

const PAYMENT_STATUS_OPTIONS = ['all', 'pending', 'initiated', 'paid', 'failed', 'refunded'] as const
const PAGE_SIZE_OPTIONS = [20, 50, 100] as const

const statusClassMap: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-800',
  initiated: 'bg-blue-100 text-blue-800',
  paid: 'bg-emerald-100 text-emerald-800',
  failed: 'bg-rose-100 text-rose-800',
  refunded: 'bg-slate-200 text-slate-700',
}

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Admin Dashboard | IC2026',
  robots: {
    index: false,
    follow: false,
  },
}

function getFirstValue(value: string | string[] | undefined) {
  if (Array.isArray(value)) {
    return value[0] || ''
  }
  return value || ''
}

function toPositiveInteger(value: string, fallback: number) {
  const numeric = Number.parseInt(value, 10)
  if (!Number.isFinite(numeric) || numeric <= 0) {
    return fallback
  }
  return numeric
}

function clampPageSize(value: string) {
  const parsed = toPositiveInteger(value, PAGE_SIZE_OPTIONS[0])
  if (PAGE_SIZE_OPTIONS.includes(parsed as (typeof PAGE_SIZE_OPTIONS)[number])) {
    return parsed
  }
  return PAGE_SIZE_OPTIONS[0]
}

function normalizeSearchTerm(value: string) {
  return normalizeAdminSearchTerm(value)
}

function createQueryString(params: {
  page: number
  pageSize: number
  passType: string
  paymentStatus: string
  search: string
  selectedId?: string
}) {
  const query = new URLSearchParams()
  query.set('page', String(params.page))
  query.set('pageSize', String(params.pageSize))

  if (params.passType !== 'all') {
    query.set('passType', params.passType)
  }

  if (params.paymentStatus !== 'all') {
    query.set('paymentStatus', params.paymentStatus)
  }

  if (params.search) {
    query.set('search', params.search)
  }

  if (params.selectedId) {
    query.set('selectedId', params.selectedId)
  }

  return query.toString()
}

function toJsonPreview(value: unknown) {
  try {
    return JSON.stringify(value, null, 2)
  } catch {
    return 'Unable to parse form data'
  }
}

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams?: SearchParams | Promise<SearchParams>
}) {
  const resolvedSearchParams = await Promise.resolve(searchParams ?? {})

  const page = toPositiveInteger(getFirstValue(resolvedSearchParams.page), 1)
  const pageSize = clampPageSize(getFirstValue(resolvedSearchParams.pageSize))

  const passTypeRaw = getFirstValue(resolvedSearchParams.passType)
  const passType = PASS_TYPE_OPTIONS.includes(passTypeRaw as (typeof PASS_TYPE_OPTIONS)[number])
    ? passTypeRaw
    : 'all'

  const paymentStatusRaw = getFirstValue(resolvedSearchParams.paymentStatus)
  const paymentStatus = PAYMENT_STATUS_OPTIONS.includes(
    paymentStatusRaw as (typeof PAYMENT_STATUS_OPTIONS)[number]
  )
    ? paymentStatusRaw
    : 'all'
  const selectedId = getFirstValue(resolvedSearchParams.selectedId).trim()

  const search = normalizeSearchTerm(getFirstValue(resolvedSearchParams.search))

  const from = (page - 1) * pageSize
  const to = from + pageSize - 1

  const supabase = getSupabaseAdmin()
  let query = supabase
    .from('registrations')
    .select(
      'id, pass_type, full_name, company_name, email, phone, aadhaar, cin, amount_expected, amount_paid, payment_status, payment_provider, submitted_at',
      { count: 'exact' }
    )
    .order('submitted_at', { ascending: false })
    .range(from, to)

  if (passType !== 'all') {
    query = query.eq('pass_type', passType)
  }

  if (paymentStatus !== 'all') {
    query = query.eq('payment_status', paymentStatus)
  }

  if (search) {
    const pattern = `%${search}%`
    query = query.or(
      `full_name.ilike.${pattern},email.ilike.${pattern},phone.ilike.${pattern},company_name.ilike.${pattern}`
    )
  }

  const { data, error, count } = await query

  const rows = (data || []) as AdminRow[]
  const totalCount = Math.max(count || 0, rows.length)
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize))
  const previousPage = page > 1 ? page - 1 : null
  const nextPage = page < totalPages ? page + 1 : null

  const pendingCount = rows.filter((row) => row.payment_status === 'pending').length
  const paidCount = rows.filter((row) => row.payment_status === 'paid').length
  const pageAmount = rows.reduce((sum, row) => sum + row.amount_paid, 0)

  let selectedRecord: AdminSelectedRow | null = null
  if (selectedId) {
    const selectedInRows = rows.find((row) => row.id === selectedId)
    if (selectedInRows) {
      const { data: selectedData } = await supabase
        .from('registrations')
        .select(
          'id, pass_type, full_name, company_name, email, phone, aadhaar, cin, amount_expected, amount_paid, payment_status, payment_provider, payment_transaction_id, submitted_at, form_data'
        )
        .eq('id', selectedId)
        .maybeSingle()
      selectedRecord = (selectedData || null) as AdminSelectedRow | null
    } else {
      const { data: selectedData } = await supabase
        .from('registrations')
        .select(
          'id, pass_type, full_name, company_name, email, phone, aadhaar, cin, amount_expected, amount_paid, payment_status, payment_provider, payment_transaction_id, submitted_at, form_data'
        )
        .eq('id', selectedId)
        .maybeSingle()
      selectedRecord = (selectedData || null) as AdminSelectedRow | null
    }
  }

  const exportHref = `/api/admin/registrations/export?${createQueryString({
    page: 1,
    pageSize,
    passType,
    paymentStatus,
    search,
  })}`
  const closePanelHref = `/admin?${createQueryString({
    page,
    pageSize,
    passType,
    paymentStatus,
    search,
  })}`

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Protected Admin Zone</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Registrations Dashboard</h1>
        <p className="mt-2 text-sm text-slate-600">
          Data is fetched server-side from Supabase and sensitive identifiers are masked by default.
        </p>
      </header>

      <section className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-slate-500">Filtered Records</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">{totalCount}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-slate-500">Pending On This Page</p>
          <p className="mt-2 text-2xl font-semibold text-amber-700">{pendingCount}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-slate-500">Paid On This Page</p>
          <p className="mt-2 text-2xl font-semibold text-emerald-700">{paidCount}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-slate-500">Collected (This Page)</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">{formatCurrency(pageAmount)}</p>
        </div>
      </section>

      <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <form className="grid gap-4 lg:grid-cols-5" method="GET">
          <label className="text-sm font-medium text-slate-700">
            Pass Type
            <select
              name="passType"
              defaultValue={passType}
              className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-300 transition focus:ring"
            >
              {PASS_TYPE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm font-medium text-slate-700">
            Payment Status
            <select
              name="paymentStatus"
              defaultValue={paymentStatus}
              className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-300 transition focus:ring"
            >
              {PAYMENT_STATUS_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm font-medium text-slate-700">
            Search
            <input
              name="search"
              defaultValue={search}
              placeholder="Name, email, phone, company"
              className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-300 transition focus:ring"
            />
          </label>

          <label className="text-sm font-medium text-slate-700">
            Page Size
            <select
              name="pageSize"
              defaultValue={String(pageSize)}
              className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-300 transition focus:ring"
            >
              {PAGE_SIZE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <input type="hidden" name="page" value="1" />

          <div className="flex items-end gap-3">
            <button
              type="submit"
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              Apply Filters
            </button>
            <Link
              href="/admin"
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Reset
            </Link>
            <Link
              href={exportHref}
              className="rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100"
            >
              Export CSV
            </Link>
          </div>
        </form>
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Submitted</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Pass Type</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Name</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Contact</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Company</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">IDs</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Payment</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row) => {
                const badgeClass = statusClassMap[row.payment_status] || 'bg-slate-100 text-slate-700'
                return (
                  <tr key={row.id} className="align-top">
                    <td className="px-4 py-3 text-slate-600">{formatDateTime(row.submitted_at)}</td>
                    <td className="px-4 py-3 font-medium text-slate-900">{row.pass_type}</td>
                    <td className="px-4 py-3 text-slate-800">{maskName(row.full_name)}</td>
                    <td className="px-4 py-3 text-slate-700">
                      <p>{maskEmail(row.email)}</p>
                      <p>{maskPhone(row.phone)}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-700">{row.company_name || '-'}</td>
                    <td className="px-4 py-3 text-slate-700">
                      <p>Aadhaar: {row.aadhaar || '-'}</p>
                      <p>CIN: {row.cin || '-'}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      <p className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${badgeClass}`}>
                        {row.payment_status}
                      </p>
                      <p className="mt-1">Expected: {formatCurrency(row.amount_expected)}</p>
                      <p>Paid: {formatCurrency(row.amount_paid)}</p>
                      <p className="text-xs text-slate-500">{row.payment_provider || 'n/a'}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      <div className="space-y-3">
                        <Link
                          href={`/admin?${createQueryString({
                            page,
                            pageSize,
                            passType,
                            paymentStatus,
                            search,
                            selectedId: row.id,
                          })}`}
                          className="inline-flex rounded-md border border-slate-300 px-2 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                        >
                          View
                        </Link>
                        <PaymentStatusControl registrationId={row.id} currentStatus={row.payment_status} />
                      </div>
                    </td>
                  </tr>
                )
              })}
              {!rows.length && !error && (
                <tr>
                  <td className="px-4 py-8 text-center text-slate-500" colSpan={8}>
                    No records match the selected filters.
                  </td>
                </tr>
              )}
              {error && (
                <tr>
                  <td className="px-4 py-8 text-center text-rose-700" colSpan={8}>
                    Unable to load records right now. Please retry in a moment.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-200 bg-slate-50 px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-slate-600">
            Page {Math.min(page, totalPages)} of {totalPages}
          </p>
          <div className="flex items-center gap-2">
            {previousPage ? (
              <Link
                href={`/admin?${createQueryString({
                  page: previousPage,
                  pageSize,
                  passType,
                  paymentStatus,
                  search,
                })}`}
                className="rounded-md border border-slate-300 bg-white px-3 py-1.5 font-medium text-slate-700 transition hover:bg-slate-100"
              >
                Previous
              </Link>
            ) : (
              <span className="rounded-md border border-slate-200 bg-slate-100 px-3 py-1.5 text-slate-400">Previous</span>
            )}

            {nextPage ? (
              <Link
                href={`/admin?${createQueryString({
                  page: nextPage,
                  pageSize,
                  passType,
                  paymentStatus,
                  search,
                })}`}
                className="rounded-md border border-slate-300 bg-white px-3 py-1.5 font-medium text-slate-700 transition hover:bg-slate-100"
              >
                Next
              </Link>
            ) : (
              <span className="rounded-md border border-slate-200 bg-slate-100 px-3 py-1.5 text-slate-400">Next</span>
            )}
          </div>
        </div>
      </section>

      {selectedRecord ? (
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Record Details</p>
              <h2 className="mt-1 text-xl font-bold text-slate-900">{selectedRecord.pass_type}</h2>
              <p className="text-sm text-slate-500">Submitted {formatDateTime(selectedRecord.submitted_at)}</p>
            </div>
            <Link
              href={closePanelHref}
              className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Close Panel
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
              <p><span className="font-semibold">Name (masked):</span> {maskName(selectedRecord.full_name)}</p>
              <p><span className="font-semibold">Email (masked):</span> {maskEmail(selectedRecord.email)}</p>
              <p><span className="font-semibold">Phone (masked):</span> {maskPhone(selectedRecord.phone)}</p>
              <p><span className="font-semibold">Aadhaar:</span> {selectedRecord.aadhaar || '-'}</p>
              <p><span className="font-semibold">CIN:</span> {selectedRecord.cin || '-'}</p>
              <p><span className="font-semibold">Payment Status:</span> {selectedRecord.payment_status}</p>
              <p><span className="font-semibold">Expected:</span> {formatCurrency(selectedRecord.amount_expected)}</p>
              <p><span className="font-semibold">Paid:</span> {formatCurrency(selectedRecord.amount_paid)}</p>
              <p><span className="font-semibold">Provider:</span> {selectedRecord.payment_provider || 'n/a'}</p>
              <p><span className="font-semibold">Tx ID:</span> {selectedRecord.payment_transaction_id || '-'}</p>
            </div>

            <SensitiveDataReveal registrationId={selectedRecord.id} />
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="mb-2 text-sm font-semibold text-slate-900">Submitted Form Payload</p>
            <pre className="max-h-80 overflow-auto whitespace-pre-wrap wrap-break-word text-xs text-slate-700">
              {toJsonPreview(selectedRecord.form_data)}
            </pre>
          </div>
        </section>
      ) : null}
    </div>
  )
}
