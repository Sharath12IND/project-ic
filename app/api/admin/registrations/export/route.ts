import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase-admin'
import { normalizeAdminSearchTerm } from '@/lib/admin-utils'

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
const EXPORT_LIMIT = 5000

type ExportRow = {
  submitted_at: string
  pass_type: string
  full_name: string
  email: string
  phone: string
  company_name: string | null
  aadhaar: string | null
  cin: string | null
  payment_status: string
  amount_expected: number
  amount_paid: number
  payment_provider: string | null
}

function escapeCsv(value: string | number | null | undefined) {
  const raw = value == null ? '' : String(value)
  if (raw.includes(',') || raw.includes('"') || raw.includes('\n')) {
    return `"${raw.replace(/"/g, '""')}"`
  }
  return raw
}

function maskIdentifier(value: string | null, visibleDigits = 4) {
  if (!value) return ''
  const clean = value.trim().replace(/\s+/g, '')
  if (clean.length <= visibleDigits) return '*'.repeat(clean.length)
  return `${'*'.repeat(clean.length - visibleDigits)}${clean.slice(-visibleDigits)}`
}

function maskEmail(value: string) {
  const [local, domain] = value.split('@')
  if (!local || !domain) return '***'
  const vis = local.length <= 2 ? local[0] || '' : local.slice(0, 2)
  return `${vis}${'*'.repeat(Math.max(local.length - vis.length, 1))}@${domain}`
}

function maskPhone(value: string) {
  const clean = value.replace(/\s+/g, '')
  if (clean.length <= 4) return '*'.repeat(clean.length)
  return `${'*'.repeat(clean.length - 4)}${clean.slice(-4)}`
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams

  const passTypeRaw = searchParams.get('passType') || 'all'
  const passType = PASS_TYPE_OPTIONS.includes(passTypeRaw as (typeof PASS_TYPE_OPTIONS)[number])
    ? passTypeRaw
    : 'all'

  const paymentStatusRaw = searchParams.get('paymentStatus') || 'all'
  const paymentStatus = PAYMENT_STATUS_OPTIONS.includes(
    paymentStatusRaw as (typeof PAYMENT_STATUS_OPTIONS)[number]
  )
    ? paymentStatusRaw
    : 'all'

  const search = normalizeAdminSearchTerm(searchParams.get('search') || '')

  // ?masked=true will mask PII in the export
  const shouldMask = searchParams.get('masked') === 'true'

  const supabase = getSupabaseAdmin()
  let query = supabase
    .from('registrations')
    .select(
      'submitted_at, pass_type, full_name, email, phone, company_name, aadhaar, cin, payment_status, amount_expected, amount_paid, payment_provider'
    )
    .order('submitted_at', { ascending: false })
    .limit(EXPORT_LIMIT)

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

  const { data, error } = await query
  if (error) {
    console.error('Admin CSV export failed:', error)
    return NextResponse.json({ message: 'Unable to export records right now.' }, { status: 500 })
  }

  const rows = (data || []) as ExportRow[]
  const header = [
    'submitted_at',
    'pass_type',
    'full_name',
    'email',
    'phone',
    'company_name',
    'aadhaar',
    'cin',
    'payment_status',
    'amount_expected',
    'amount_paid',
    'payment_provider',
  ]

  const lines = [header.join(',')]
  rows.forEach((row) => {
    lines.push(
      [
        row.submitted_at,
        row.pass_type,
        row.full_name,
        shouldMask ? maskEmail(row.email) : row.email,
        shouldMask ? maskPhone(row.phone) : row.phone,
        row.company_name || '',
        shouldMask ? maskIdentifier(row.aadhaar) : (row.aadhaar || ''),
        shouldMask ? maskIdentifier(row.cin, 6) : (row.cin || ''),
        row.payment_status,
        row.amount_expected,
        row.amount_paid,
        row.payment_provider || '',
      ]
        .map(escapeCsv)
        .join(',')
    )
  })

  const suffix = shouldMask ? 'masked' : 'full'
  const now = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)
  const fileName = `registrations-${suffix}-${now}.csv`

  return new NextResponse(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${fileName}"`,
      'Cache-Control': 'no-store',
    },
  })
}
