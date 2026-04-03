import { z } from 'zod'

const phone = z.string().min(10, 'Please enter a valid phone number').max(15, 'Phone number is too long')
const email = z.string().min(1, 'Email is required').email('Please enter a valid email address')
const name = z.string().min(2, 'Full name is required')

export const hackathonSchema = z.object({
  name,
  email,
  phone,
  institution: z.string().min(2, 'Institution name is required'),
  year: z.string().min(1, 'Please select your year of study'),
  teamName: z.string().min(2, 'Team name is required'),
  teamSize: z.string().min(1, 'Please select your team size'),
})

export const startupSchema = z.object({
  name,
  email,
  phone,
  startupName: z.string().min(2, 'Startup or company name is required'),
  designation: z.string().min(2, 'Your designation is required'),
  pitchSummary: z.string().min(20, 'Please provide at least a brief pitch summary (min 20 characters)'),
})

export const schoolSchema = z.object({
  studentName: z.string().min(2, 'Student name is required'),
  email: z.string().min(1, 'Email is required').email('Please enter a valid email address'),
  parentPhone: z.string().min(10, 'Please enter a valid phone number').max(15, 'Phone number is too long'),
  schoolName: z.string().min(2, 'School name is required'),
  studentClass: z.string().min(1, 'Please select a class'),
  city: z.string().min(2, 'City is required'),
})

export const delegateSchema = z.object({
  name,
  email,
  phone,
  institution: z.string().min(2, 'Institution or organisation name is required'),
  designation: z.string().min(2, 'Your designation is required'),
})

export const visitorSchema = z.object({
  name,
  email,
  phone,
  organisation: z.string().optional(),
})

export const mediaSchema = z.object({
  name,
  email,
  phone,
  outletName: z.string().min(2, 'Media outlet or publication name is required'),
  designation: z.string().min(2, 'Your designation is required'),
  pressCardNumber: z.string().optional(),
})

export const stallSchema = z.object({
  companyName: z.string().min(2, 'Company or organisation name is required'),
  contactName: z.string().min(2, 'Contact person name is required'),
  email: z.string().min(1, 'Email is required').email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number').max(15, 'Phone number is too long'),
  productDescription: z.string().min(10, 'Please describe what you will showcase (min 10 characters)'),
})

export type HackathonForm = z.infer<typeof hackathonSchema>
export type StartupForm = z.infer<typeof startupSchema>
export type SchoolForm = z.infer<typeof schoolSchema>
export type DelegateForm = z.infer<typeof delegateSchema>
export type VisitorForm = z.infer<typeof visitorSchema>
export type MediaForm = z.infer<typeof mediaSchema>
export type StallForm = z.infer<typeof stallSchema>
