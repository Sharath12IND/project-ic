import { z } from 'zod'

type SubmitRegistrationArgs = {
  passType: string
  data: Record<string, string>
  schema: z.ZodTypeAny
  setErrors: (errors: Record<string, string>) => void
  setSubmitting: (value: boolean) => void
  setSubmitted: (value: boolean) => void
}

function toFieldErrors(error: z.ZodError): Record<string, string> {
  const fieldErrors: Record<string, string> = {}
  error.issues.forEach((issue) => {
    const key = issue.path[0] as string
    if (!fieldErrors[key]) {
      fieldErrors[key] = issue.message
    }
  })
  return fieldErrors
}

export async function submitRegistration({
  passType,
  data,
  schema,
  setErrors,
  setSubmitting,
  setSubmitted,
}: SubmitRegistrationArgs) {
  const result = schema.safeParse(data)
  if (!result.success) {
    setErrors(toFieldErrors(result.error))
    return
  }

  setSubmitting(true)
  try {
    const response = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        passType,
        data: result.data,
      }),
    })

    const payload = await response.json().catch(() => ({}))
    if (!response.ok) {
      const serverFieldErrors = payload?.fieldErrors
      if (serverFieldErrors && typeof serverFieldErrors === 'object') {
        setErrors(serverFieldErrors)
      } else {
        setErrors({ form: payload?.message || 'Submission failed. Please try again.' })
      }
      return
    }

    setSubmitted(true)
  } catch {
    setErrors({ form: 'Network error. Please check your connection and try again.' })
  } finally {
    setSubmitting(false)
  }
}
