import { z } from 'zod'

const requiredText = (label: string, min = 1, minMessage?: string) =>
  z.preprocess(
    (value) => (typeof value === 'string' ? value.trim() : ''),
    z
      .string()
      .min(1, `${label} is required`)
      .refine((value) => value.length >= min, minMessage ?? `${label} must be at least ${min} characters`)
  )

const email = z.preprocess(
  (value) => (typeof value === 'string' ? value.trim() : ''),
  z.string().min(1, 'Email is required').email('Please enter a valid email address')
)

const phone = z.preprocess(
  (value) => (typeof value === 'string' ? value.replace(/\s+/g, '') : ''),
  z
    .string()
    .min(1, 'Phone number is required')
    .regex(/^[0-9]{10,15}$/, 'Please enter a valid phone number (10-15 digits)')
)

const aadhaar = z.preprocess(
  (value) => (typeof value === 'string' ? value.replace(/\s+/g, '') : ''),
  z
    .string()
    .min(1, 'Aadhaar number is required')
    .regex(/^\d{12}$/, 'Aadhaar number must be exactly 12 digits')
)

const cin = z.preprocess(
  (value) => (typeof value === 'string' ? value.trim().toUpperCase() : ''),
  z
    .string()
    .min(1, 'CIN is required')
    .regex(/^[A-Z0-9]{21}$/, 'CIN must be 21 alphanumeric characters')
)

const name = requiredText('Full name', 2, 'Full name must be at least 2 characters')

export const hackathonSchema = z.object({
  name,
  email,
  phone,
  aadhaar,
  institution: requiredText('Institution / College', 2, 'Institution / College must be at least 2 characters'),
  year: requiredText('Year of study'),
  teamName: requiredText('Team name', 2, 'Team name must be at least 2 characters'),
  teamSize: requiredText('Team size'),
})

export const startupSchema = z.object({
  name,
  email,
  phone,
  aadhaar,
  cin,
  startupName: requiredText('Startup / Company name', 2, 'Startup / Company name must be at least 2 characters'),
  designation: requiredText('Designation', 2, 'Designation must be at least 2 characters'),
  pitchSummary: requiredText('Pitch summary', 20, 'Pitch summary must be at least 20 characters'),
})

export const schoolSchema = z.object({
  studentName: requiredText('Student name', 2, 'Student name must be at least 2 characters'),
  email,
  parentPhone: phone,
  aadhaar,
  schoolName: requiredText('School name', 2, 'School name must be at least 2 characters'),
  studentClass: requiredText('Class'),
  city: requiredText('City', 2, 'City must be at least 2 characters'),
})

export const delegateSchema = z.object({
  name,
  email,
  phone,
  aadhaar,
  institution: requiredText('Institution / Organisation', 2, 'Institution / Organisation must be at least 2 characters'),
  designation: requiredText('Designation', 2, 'Designation must be at least 2 characters'),
})

export const visitorSchema = z.object({
  name,
  email,
  phone,
  aadhaar,
  organisation: z.preprocess((value) => (typeof value === 'string' ? value.trim() : ''), z.string()),
})

export const mediaSchema = z.object({
  name,
  email,
  phone,
  aadhaar,
  outletName: requiredText('Media outlet / Publication', 2, 'Media outlet / Publication must be at least 2 characters'),
  designation: requiredText('Designation', 2, 'Designation must be at least 2 characters'),
  pressCardNumber: z.preprocess((value) => (typeof value === 'string' ? value.trim() : ''), z.string()),
})

export const stallSchema = z.object({
  companyName: requiredText('Company / Organisation name', 2, 'Company / Organisation name must be at least 2 characters'),
  contactName: requiredText('Contact person name', 2, 'Contact person name must be at least 2 characters'),
  email,
  phone,
  aadhaar,
  cin,
  productDescription: requiredText('Product / Service description', 10, 'Product / Service description must be at least 10 characters'),
})

export const sponsorSchema = z.object({
  companyName: requiredText('Company name', 2, 'Company name must be at least 2 characters'),
  contactName: requiredText('Contact person name', 2, 'Contact person name must be at least 2 characters'),
  email,
  phone,
  sponsorshipType: requiredText('Sponsorship category'),
  amount: z.preprocess(
    (value) => (typeof value === 'string' ? value.replace(/[,\s]/g, '') : ''),
    z
      .string()
      .min(1, 'Transferred amount is required')
      .regex(/^\d+(\.\d{1,2})?$/, 'Enter a valid amount (numbers only)')
  ),
  transactionId: requiredText('Transaction ID / UTR number', 4, 'Transaction ID / UTR must be at least 4 characters'),
  transferDate: z.preprocess(
    (value) => (typeof value === 'string' ? value.trim() : ''),
    z
      .string()
      .min(1, 'Transfer date is required')
      .regex(/^\d{4}-\d{2}-\d{2}$/, 'Transfer date must be in YYYY-MM-DD format')
  ),
  gstNumber: z.preprocess((value) => (typeof value === 'string' ? value.trim().toUpperCase() : ''), z.string()),
  notes: z.preprocess((value) => (typeof value === 'string' ? value.trim() : ''), z.string()),
})

export type HackathonForm = z.infer<typeof hackathonSchema>
export type StartupForm = z.infer<typeof startupSchema>
export type SchoolForm = z.infer<typeof schoolSchema>
export type DelegateForm = z.infer<typeof delegateSchema>
export type VisitorForm = z.infer<typeof visitorSchema>
export type MediaForm = z.infer<typeof mediaSchema>
export type StallForm = z.infer<typeof stallSchema>
export type SponsorForm = z.infer<typeof sponsorSchema>
