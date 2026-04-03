import { NextRequest, NextResponse } from 'next/server'
import {
  delegateSchema,
  hackathonSchema,
  mediaSchema,
  schoolSchema,
  sponsorSchema,
  startupSchema,
  stallSchema,
  visitorSchema,
} from '@/lib/register-schemas'
import type { ZodIssue } from 'zod'
import { getSupabaseAdmin } from '@/lib/supabase-admin'

type AnyForm = Record<string, string>

const FORM_SCHEMAS = {
  delegate: delegateSchema,
  visitor: visitorSchema,
  startup: startupSchema,
  hackathon: hackathonSchema,
  media: mediaSchema,
  school: schoolSchema,
  sponsor: sponsorSchema,
} as const

const PASS_PRICING: Record<string, number> = {
  delegate: 1200,
  visitor: 800,
  startup: 1200,
  hackathon: 1000,
  media: 0,
  school: 500,
  'stall-premium': 9440,
  'stall-powered': 7670,
  'stall-standard': 5900,
  sponsor: 0,
}

function getSchema(passType: string) {
  if (passType.startsWith('stall-')) {
    return stallSchema
  }
  return FORM_SCHEMAS[passType as keyof typeof FORM_SCHEMAS]
}

function getSheetName(passType: string) {
  if (passType.startsWith('stall-')) {
    const tier = passType.replace('stall-', '').trim()
    const prettyTier = tier ? `${tier.charAt(0).toUpperCase()}${tier.slice(1)}` : 'General'
    return `Stall ${prettyTier}`.slice(0, 31)
  }

  const pretty = passType
    .split('-')
    .map((chunk) => (chunk ? `${chunk.charAt(0).toUpperCase()}${chunk.slice(1)}` : chunk))
    .join(' ')

  return pretty.slice(0, 31)
}

function toFieldErrors(issues: ZodIssue[]) {
  const fieldErrors: Record<string, string> = {}
  issues.forEach((issue) => {
    const field = issue.path[0]
    if (typeof field === 'string' && !fieldErrors[field]) {
      fieldErrors[field] = issue.message
    }
  })
  return fieldErrors
}

function parseCurrencyAmount(value: string | undefined) {
  if (!value) return 0
  const cleaned = value.replace(/[,\s]/g, '')
  const amount = Number(cleaned)
  if (!Number.isFinite(amount) || amount < 0) return 0
  return Number(amount.toFixed(2))
}

function parseTransferDate(value: string | undefined) {
  if (!value) return null
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return null
  return date.toISOString()
}

function toRegistrationRow(passType: string, data: AnyForm) {
  const isSponsor = passType === 'sponsor'
  const amountExpected = isSponsor ? parseCurrencyAmount(data.amount) : (PASS_PRICING[passType] ?? 0)
  const isSchool = passType === 'school'
  const isStall = passType.startsWith('stall-')

  const fullName = isSponsor
    ? data.contactName
    : isSchool
    ? data.studentName
    : isStall
      ? data.contactName
      : data.name

  const phone = isSchool ? data.parentPhone : data.phone
  const stallType = isStall ? passType.replace('stall-', '') : null

  return {
    pass_type: passType,
    pass_label: getSheetName(passType),
    stall_type: stallType,
    full_name: fullName ?? null,
    company_name: data.companyName || data.startupName || null,
    email: data.email ?? null,
    phone: phone ?? null,
    aadhaar: data.aadhaar ?? null,
    cin: data.cin || null,
    gst_number: data.gstNumber || null,
    institution: data.institution || data.schoolName || data.organisation || data.outletName || data.companyName || null,
    designation: data.designation || null,
    amount_expected: amountExpected,
    amount_paid: isSponsor ? amountExpected : 0,
    currency: 'INR',
    payment_status: isSponsor ? 'initiated' : 'pending',
    payment_provider: isSponsor ? 'bank_transfer' : null,
    payment_transaction_id: isSponsor ? (data.transactionId ?? null) : null,
    paid_at: isSponsor ? parseTransferDate(data.transferDate) : null,
    form_data: data,
    submitted_at: new Date().toISOString(),
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const passType = String(body?.passType || '').trim()
    const data = (body?.data || {}) as AnyForm

    if (!passType) {
      return NextResponse.json({ message: 'Pass type is required.' }, { status: 400 })
    }

    const schema = getSchema(passType)
    if (!schema) {
      return NextResponse.json({ message: 'Invalid pass type.' }, { status: 400 })
    }

    const parsed = schema.safeParse(data)
    if (!parsed.success) {
      return NextResponse.json(
        {
          message: 'Please correct the highlighted fields.',
          fieldErrors: toFieldErrors(parsed.error.issues),
        },
        { status: 400 }
      )
    }

    const supabase = getSupabaseAdmin()
    const row = toRegistrationRow(passType, parsed.data)

    const { error } = await supabase
      .from('registrations')
      .insert(row)

    if (error) {
      console.error('Supabase insert failed:', error)
      return NextResponse.json(
        { message: 'Unable to save registration at the moment. Please try again.' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true, message: 'Registration submitted successfully.' })
  } catch (error) {
    console.error('Registration save failed:', error)
    return NextResponse.json(
      { message: 'Unable to save registration at the moment. Please try again.' },
      { status: 500 }
    )
  }
}
