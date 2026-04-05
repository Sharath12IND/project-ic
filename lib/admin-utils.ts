export const ADMIN_PAYMENT_STATUS_OPTIONS = [
  'pending',
  'initiated',
  'paid',
  'failed',
  'refunded',
] as const

export type AdminPaymentStatus = (typeof ADMIN_PAYMENT_STATUS_OPTIONS)[number]

export function maskName(value: string) {
  return value
    .split(/\s+/)
    .filter(Boolean)
    .map((token) => {
      if (token.length <= 1) return '*'
      return `${token[0]}${'*'.repeat(token.length - 1)}`
    })
    .join(' ')
}

export function maskPhone(value: string) {
  const clean = value.replace(/\s+/g, '')
  if (!clean) return ''
  if (clean.length <= 4) {
    return '*'.repeat(clean.length)
  }
  return `${'*'.repeat(clean.length - 4)}${clean.slice(-4)}`
}

export function maskEmail(value: string) {
  const [local, domain] = value.split('@')
  if (!local || !domain) {
    return maskIdentifier(value, 2)
  }

  const visibleLocal = local.length <= 2 ? local[0] || '' : local.slice(0, 2)
  const hiddenLocal = '*'.repeat(Math.max(local.length - visibleLocal.length, 1))
  return `${visibleLocal}${hiddenLocal}@${domain}`
}

export function maskIdentifier(value: string, visible = 4) {
  const clean = value.trim()
  if (!clean) return ''
  if (clean.length <= visible) {
    return '*'.repeat(clean.length)
  }
  return `${'*'.repeat(clean.length - visible)}${clean.slice(-visible)}`
}

export function normalizeAdminSearchTerm(value: string) {
  return value.replace(/[^a-zA-Z0-9@.\s+_-]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80)
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount)
}

export function formatDateTime(value: string) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return 'Unknown'
  }
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date)
}
