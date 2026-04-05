import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase-admin'
import { logAdminAudit } from '@/lib/admin-audit'

const ALLOWED_FIELDS = ['full_name', 'email', 'phone', 'aadhaar', 'cin', 'payment_transaction_id'] as const

type AllowedField = (typeof ALLOWED_FIELDS)[number]

type UnmaskBody = {
  reason?: string
  fields?: string[]
}

function normalizeFields(fields: string[] | undefined) {
  const safeSet = new Set<AllowedField>()
  ;(fields || []).forEach((field) => {
    if (ALLOWED_FIELDS.includes(field as AllowedField)) {
      safeSet.add(field as AllowedField)
    }
  })

  if (!safeSet.size) {
    ALLOWED_FIELDS.forEach((field) => safeSet.add(field))
  }

  return Array.from(safeSet)
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params
  if (!id) {
    return NextResponse.json({ message: 'Registration id is required.' }, { status: 400 })
  }

  let body: UnmaskBody = {}
  try {
    body = (await request.json()) as UnmaskBody
  } catch {
    return NextResponse.json({ message: 'Invalid JSON payload.' }, { status: 400 })
  }

  const reason = (body.reason || '').trim()
  if (reason.length < 10) {
    return NextResponse.json(
      { message: 'Reason is required and must be at least 10 characters.' },
      { status: 400 }
    )
  }

  const fields = normalizeFields(body.fields)

  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('registrations')
    .select('id, full_name, email, phone, aadhaar, cin, payment_transaction_id')
    .eq('id', id)
    .maybeSingle()

  if (error) {
    console.error('Admin unmask query failed:', error)
    return NextResponse.json({ message: 'Unable to fetch registration details.' }, { status: 500 })
  }

  if (!data) {
    return NextResponse.json({ message: 'Registration not found.' }, { status: 404 })
  }

  const responseData: Partial<Record<AllowedField, string | null>> = {}
  fields.forEach((field) => {
    responseData[field] = data[field]
  })

  const auditLogged = await logAdminAudit({
    action: 'UNMASK_FIELDS',
    request,
    registrationId: id,
    reason,
    metadata: {
      fields,
    },
  })

  if (!auditLogged) {
    return NextResponse.json(
      { message: 'Unable to log access request. Unmask operation was blocked.' },
      { status: 500 }
    )
  }

  return NextResponse.json({
    success: true,
    fields: responseData,
  })
}
