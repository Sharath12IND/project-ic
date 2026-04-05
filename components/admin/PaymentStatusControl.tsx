'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import type { AdminPaymentStatus } from '@/lib/admin-utils'
import { ADMIN_PAYMENT_STATUS_OPTIONS } from '@/lib/admin-utils'

type PaymentStatusControlProps = {
  registrationId: string
  currentStatus: string
}

export function PaymentStatusControl({ registrationId, currentStatus }: PaymentStatusControlProps) {
  const router = useRouter()
  const [selectedStatus, setSelectedStatus] = useState<AdminPaymentStatus>(
    ADMIN_PAYMENT_STATUS_OPTIONS.includes(currentStatus as AdminPaymentStatus)
      ? (currentStatus as AdminPaymentStatus)
      : 'pending'
  )
  const [feedback, setFeedback] = useState('')
  const [isPending, startTransition] = useTransition()

  const updateStatus = () => {
    setFeedback('')
    startTransition(async () => {
      try {
        const response = await fetch(`/api/admin/registration/${registrationId}/status`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ paymentStatus: selectedStatus }),
        })

        const payload = await response.json().catch(() => ({}))
        if (!response.ok) {
          setFeedback(payload?.message || 'Update failed.')
          return
        }

        setFeedback('Updated')
        router.refresh()
      } catch {
        setFeedback('Network error')
      }
    })
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <select
          value={selectedStatus}
          onChange={(event) => setSelectedStatus(event.target.value as AdminPaymentStatus)}
          className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs text-slate-700"
        >
          {ADMIN_PAYMENT_STATUS_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={updateStatus}
          disabled={isPending}
          className="rounded-md bg-slate-900 px-2 py-1 text-xs font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? 'Saving...' : 'Save'}
        </button>
      </div>
      {feedback ? <p className="text-xs text-slate-500">{feedback}</p> : null}
    </div>
  )
}
