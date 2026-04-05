'use client'

import { useState, useTransition } from 'react'

type RevealResponse = {
  full_name?: string | null
  email?: string | null
  phone?: string | null
  aadhaar?: string | null
  cin?: string | null
  payment_transaction_id?: string | null
}

type SensitiveDataRevealProps = {
  registrationId: string
}

export function SensitiveDataReveal({ registrationId }: SensitiveDataRevealProps) {
  const [reason, setReason] = useState('')
  const [error, setError] = useState('')
  const [revealedData, setRevealedData] = useState<RevealResponse | null>(null)
  const [isPending, startTransition] = useTransition()

  const reveal = () => {
    setError('')
    startTransition(async () => {
      try {
        const response = await fetch(`/api/admin/registration/${registrationId}/unmask`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            reason,
            fields: ['full_name', 'email', 'phone', 'aadhaar', 'cin', 'payment_transaction_id'],
          }),
        })

        const payload = await response.json().catch(() => ({}))
        if (!response.ok) {
          setError(payload?.message || 'Unable to reveal sensitive values.')
          return
        }

        setRevealedData((payload?.fields || {}) as RevealResponse)
      } catch {
        setError('Network error while revealing data.')
      }
    })
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <p className="text-sm font-semibold text-slate-900">Sensitive Data Access</p>
      <p className="mt-1 text-xs text-slate-600">
        Enter a reason to unmask this record. This action is audit logged.
      </p>
      <textarea
        value={reason}
        onChange={(event) => setReason(event.target.value)}
        placeholder="Reason for access (minimum 10 characters)"
        className="mt-3 min-h-20 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 outline-none ring-blue-300 transition focus:ring"
      />
      <button
        type="button"
        onClick={reveal}
        disabled={isPending}
        className="mt-3 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? 'Revealing...' : 'Reveal Values'}
      </button>
      {error ? <p className="mt-2 text-xs text-rose-700">{error}</p> : null}

      {revealedData ? (
        <div className="mt-4 space-y-1 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-slate-700">
          <p><span className="font-semibold">Name:</span> {revealedData.full_name || '-'}</p>
          <p><span className="font-semibold">Email:</span> {revealedData.email || '-'}</p>
          <p><span className="font-semibold">Phone:</span> {revealedData.phone || '-'}</p>
          <p><span className="font-semibold">Aadhaar:</span> {revealedData.aadhaar || '-'}</p>
          <p><span className="font-semibold">CIN:</span> {revealedData.cin || '-'}</p>
          <p><span className="font-semibold">Transaction ID:</span> {revealedData.payment_transaction_id || '-'}</p>
        </div>
      ) : null}
    </div>
  )
}
