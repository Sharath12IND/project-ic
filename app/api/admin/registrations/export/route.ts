import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase-admin'
import {
  maskEmail,
  maskIdentifier,
  maskName,
  maskPhone,
  normalizeAdminSearchTerm,
} from '@/lib/admin-utils'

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
    'full_name_masked',
    'email_masked',
    'phone_masked',
    'company_name',
    'aadhaar_masked',
    'cin_masked',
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
        maskName(row.full_name),
        maskEmail(row.email),
        maskPhone(row.phone),
        row.company_name || '',
        row.aadhaar ? maskIdentifier(row.aadhaar) : '',
        row.cin ? maskIdentifier(row.cin) : '',
        row.payment_status,
        row.amount_expected,
        row.amount_paid,
        row.payment_provider || '',
      ]
        .map(escapeCsv)
        .join(',')
    )
  })

  const now = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)
  const fileName = `registrations-export-${now}.csv`

  return new NextResponse(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${fileName}"`,
      'Cache-Control': 'no-store',
    },
  })
}
