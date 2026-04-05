import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase-admin'
import { ADMIN_PAYMENT_STATUS_OPTIONS, type AdminPaymentStatus } from '@/lib/admin-utils'
import { logAdminAudit } from '@/lib/admin-audit'

type UpdateStatusBody = {
  paymentStatus?: string
}

function normalizeStatus(value: string | undefined): AdminPaymentStatus | null {
  if (!value) return null
  const normalized = value.trim().toLowerCase()
  if (ADMIN_PAYMENT_STATUS_OPTIONS.includes(normalized as AdminPaymentStatus)) {
    return normalized as AdminPaymentStatus
  }
  return null
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params
  if (!id) {
    return NextResponse.json({ message: 'Registration id is required.' }, { status: 400 })
  }

  let body: UpdateStatusBody = {}
  try {
    body = (await request.json()) as UpdateStatusBody
  } catch {
    return NextResponse.json({ message: 'Invalid JSON payload.' }, { status: 400 })
  }

  const paymentStatus = normalizeStatus(body.paymentStatus)
  if (!paymentStatus) {
    return NextResponse.json({ message: 'Invalid payment status.' }, { status: 400 })
  }

  const updatePayload: {
    payment_status: AdminPaymentStatus
    paid_at?: string | null
    amount_paid?: number
  } = {
    payment_status: paymentStatus,
  }

  if (paymentStatus === 'paid') {
    const supabaseForAmount = getSupabaseAdmin()
    const { data: existing, error: existingError } = await supabaseForAmount
      .from('registrations')
      .select('amount_expected')
      .eq('id', id)
      .maybeSingle()

    if (existingError || !existing) {
      return NextResponse.json({ message: 'Registration not found.' }, { status: 404 })
    }

    updatePayload.amount_paid = existing.amount_expected
    updatePayload.paid_at = new Date().toISOString()
  }

  if (paymentStatus !== 'paid') {
    updatePayload.paid_at = null
  }

  const supabase = getSupabaseAdmin()
  const { data: updated, error } = await supabase
    .from('registrations')
    .update(updatePayload)
    .eq('id', id)
    .select('id, payment_status, amount_paid, paid_at')
    .maybeSingle()

  if (error) {
    console.error('Admin payment status update failed:', error)
    return NextResponse.json({ message: 'Unable to update payment status.' }, { status: 500 })
  }

  if (!updated) {
    return NextResponse.json({ message: 'Registration not found.' }, { status: 404 })
  }

  await logAdminAudit({
    action: 'UPDATE_PAYMENT_STATUS',
    request,
    registrationId: id,
    reason: 'Payment status updated from admin dashboard',
    metadata: {
      paymentStatus,
      paidAt: updated.paid_at,
    },
  })

  return NextResponse.json({
    success: true,
    message: 'Payment status updated.',
    record: updated,
  })
}
