import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase-admin'

export const dynamic = 'force-dynamic'

const PASS_TYPE_OPTIONS = [
  'all', 'delegate', 'visitor', 'startup', 'hackathon', 'media',
  'school', 'sponsor', 'stall-premium', 'stall-powered', 'stall-standard',
] as const

const PAYMENT_STATUS_OPTIONS = ['all', 'pending', 'initiated', 'paid', 'failed', 'refunded'] as const

export async function GET(request: NextRequest) {
  try {
    const params = request.nextUrl.searchParams
    const page = Math.max(1, parseInt(params.get('page') || '1', 10))
    const pageSize = Math.min(100, Math.max(1, parseInt(params.get('pageSize') || '20', 10)))
    const passTypeRaw = params.get('passType') || 'all'
    const passType = PASS_TYPE_OPTIONS.includes(passTypeRaw as typeof PASS_TYPE_OPTIONS[number])
      ? passTypeRaw
      : 'all'
    const paymentStatusRaw = params.get('paymentStatus') || 'all'
    const paymentStatus = PAYMENT_STATUS_OPTIONS.includes(paymentStatusRaw as typeof PAYMENT_STATUS_OPTIONS[number])
      ? paymentStatusRaw
      : 'all'
    const search = (params.get('search') || '').replace(/[^a-zA-Z0-9@.\s+_-]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80)

    const from = (page - 1) * pageSize
    const to = from + pageSize - 1

    const supabase = getSupabaseAdmin()
    let query = supabase
      .from('registrations')
      .select(
        'id, pass_type, full_name, company_name, email, phone, aadhaar, cin, amount_expected, amount_paid, payment_status, payment_provider, payment_transaction_id, submitted_at, form_data',
        { count: 'exact' }
      )
      .order('submitted_at', { ascending: false })
      .range(from, to)

    if (passType !== 'all') query = query.eq('pass_type', passType)
    if (paymentStatus !== 'all') query = query.eq('payment_status', paymentStatus)
    if (search) {
      const pattern = `%${search}%`
      query = query.or(
        `full_name.ilike.${pattern},email.ilike.${pattern},phone.ilike.${pattern},company_name.ilike.${pattern}`
      )
    }

    const { data, error, count } = await query

    if (error) {
      console.error('Registrations list failed:', error)
      return NextResponse.json({ message: 'Unable to fetch registrations.' }, { status: 500 })
    }

    return NextResponse.json({
      rows: data || [],
      totalCount: count || 0,
      page,
      pageSize,
    })
  } catch (error) {
    console.error('Registrations error:', error)
    return NextResponse.json({ message: 'Internal error.' }, { status: 500 })
  }
}
