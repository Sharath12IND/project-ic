import { NextRequest } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase-admin'
import type { Json } from '@/lib/supabase-types'

export type AdminAuditAction = 'UNMASK_FIELDS' | 'UPDATE_PAYMENT_STATUS'

type LogAdminAuditArgs = {
  action: AdminAuditAction
  request: NextRequest
  registrationId: string
  reason?: string
  metadata?: Json
}

function getClientIp(request: NextRequest) {
  const xForwardedFor = request.headers.get('x-forwarded-for')
  if (xForwardedFor) {
    return xForwardedFor.split(',')[0]?.trim() || 'unknown'
  }

  return request.headers.get('x-real-ip') || 'unknown'
}

export function getAdminUsername(request: NextRequest) {
  return request.headers.get('x-admin-user') || 'unknown-admin'
}

export async function logAdminAudit({
  action,
  request,
  registrationId,
  reason,
  metadata,
}: LogAdminAuditArgs) {
  const supabase = getSupabaseAdmin()
  const { error } = await supabase.from('admin_audit_logs').insert({
    action,
    registration_id: registrationId,
    admin_username: getAdminUsername(request),
    reason: reason || null,
    metadata: metadata || {},
    ip_address: getClientIp(request),
  })

  if (error) {
    console.error('Admin audit log failed:', error)
    return false
  }

  return true
}
