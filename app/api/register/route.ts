import { NextRequest, NextResponse } from 'next/server'
import path from 'path'
import fs from 'fs'
import * as XLSX from 'xlsx'
import {
  delegateSchema,
  hackathonSchema,
  mediaSchema,
  schoolSchema,
  startupSchema,
  stallSchema,
  visitorSchema,
} from '@/lib/register-schemas'
import type { ZodIssue } from 'zod'

type AnyForm = Record<string, string>

const FORM_SCHEMAS = {
  delegate: delegateSchema,
  visitor: visitorSchema,
  startup: startupSchema,
  hackathon: hackathonSchema,
  media: mediaSchema,
  school: schoolSchema,
} as const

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

function resolveWorkbookPath() {
  const cwd = process.cwd()
  const candidates = [
    path.resolve(cwd, 'data', 'registration_details'),
    path.resolve(cwd, 'ic-fr', 'data', 'registration_details'),
    path.resolve(cwd, 'Music', 'ic2026', 'ic-fr', 'data', 'registration_details'),
  ]

  const existing = candidates.find((candidate) => fs.existsSync(candidate))
  return existing ?? candidates[0]
}

function appendToWorkbook(filePath: string, sheetName: string, passType: string, rowData: AnyForm) {
  const dir = path.dirname(filePath)
  fs.mkdirSync(dir, { recursive: true })

  const workbook = fs.existsSync(filePath)
    ? XLSX.read(fs.readFileSync(filePath), { type: 'buffer' })
    : XLSX.utils.book_new()

  const now = new Date().toISOString()
  const row = {
    submittedAt: now,
    passType,
    ...rowData,
  }

  const existing = workbook.Sheets[sheetName]
  if (!existing) {
    const newSheet = XLSX.utils.json_to_sheet([row])
    workbook.Sheets[sheetName] = newSheet
    workbook.SheetNames.push(sheetName)
  } else {
    XLSX.utils.sheet_add_json(existing, [row], { skipHeader: true, origin: -1 })
  }

  const workbookBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'buffer' })
  fs.writeFileSync(filePath, workbookBuffer)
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

    const workbookPath = resolveWorkbookPath()
    const sheetName = getSheetName(passType)
    appendToWorkbook(workbookPath, sheetName, passType, parsed.data)

    return NextResponse.json({ success: true, message: 'Registration submitted successfully.' })
  } catch (error) {
    console.error('Registration save failed:', error)
    return NextResponse.json(
      { message: 'Unable to save registration at the moment. Please try again.' },
      { status: 500 }
    )
  }
}
