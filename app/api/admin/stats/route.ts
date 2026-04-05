import { NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase-admin'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const supabase = getSupabaseAdmin()

    // Total counts by pass type
    const { data: allRows, error: allError } = await supabase
      .from('registrations')
      .select('pass_type, payment_status, amount_expected, amount_paid, submitted_at')

    if (allError) {
      console.error('Stats query failed:', allError)
      return NextResponse.json({ message: 'Unable to fetch stats.' }, { status: 500 })
    }

    const rows = allRows || []
    const totalRegistrations = rows.length
    const totalRevenue = rows.reduce((s, r) => s + (r.amount_paid || 0), 0)
    const totalExpected = rows.reduce((s, r) => s + (r.amount_expected || 0), 0)

    // By pass type
    const byPassType: Record<string, number> = {}
    rows.forEach((r) => {
      byPassType[r.pass_type] = (byPassType[r.pass_type] || 0) + 1
    })

    // By payment status
    const byStatus: Record<string, number> = {}
    rows.forEach((r) => {
      byStatus[r.payment_status] = (byStatus[r.payment_status] || 0) + 1
    })

    // Revenue by pass type
    const revenueByPassType: Record<string, number> = {}
    rows.forEach((r) => {
      revenueByPassType[r.pass_type] = (revenueByPassType[r.pass_type] || 0) + (r.amount_paid || 0)
    })

    // Daily registrations (last 30 days)
    const dailyCounts: Record<string, number> = {}
    const now = new Date()
    for (let i = 29; i >= 0; i--) {
      const d = new Date(now)
      d.setDate(d.getDate() - i)
      dailyCounts[d.toISOString().split('T')[0]] = 0
    }
    rows.forEach((r) => {
      if (r.submitted_at) {
        const day = new Date(r.submitted_at).toISOString().split('T')[0]
        if (day in dailyCounts) {
          dailyCounts[day]++
        }
      }
    })

    return NextResponse.json({
      totalRegistrations,
      totalRevenue,
      totalExpected,
      paidCount: byStatus['paid'] || 0,
      pendingCount: byStatus['pending'] || 0,
      byPassType,
      byStatus,
      revenueByPassType,
      dailyCounts,
    })
  } catch (error) {
    console.error('Stats error:', error)
    return NextResponse.json({ message: 'Internal error.' }, { status: 500 })
  }
}
