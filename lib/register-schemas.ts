import { z } from 'zod'

const phone = z.string().min(10, 'Enter a valid phone number').max(15)
const email = z.string().email('Enter a valid email')
const name = z.string().min(2, 'Name is required')

export const hackathonSchema = z.object({
  name,
  email,
  phone,
  institution: z.string().min(2, 'Institution is required'),
  year: z.string().min(1, 'Select your year'),
  teamName: z.string().min(2, 'Team name is required'),
  teamSize: z.string().min(1, 'Select team size'),
  domain: z.string().min(1, 'Select a domain'),
})

export const startupSchema = z.object({
  name,
  email,
  phone,
  startupName: z.string().min(2, 'Startup name is required'),
  designation: z.string().min(2, 'Designation is required'),
  pitchSummary: z.string().min(20, 'Provide at least a brief pitch summary'),
})

export const schoolSchema = z.object({
  studentName: name,
  email,
  parentPhone: phone,
  schoolName: z.string().min(2, 'School name is required'),
  studentClass: z.string().min(1, 'Select class'),
  city: z.string().min(2, 'City is required'),
})

export const delegateSchema = z.object({
  name,
  email,
  phone,
  institution: z.string().min(2, 'Institution/Organisation is required'),
  designation: z.string().min(2, 'Designation is required'),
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
  outletName: z.string().min(2, 'Media outlet name is required'),
  designation: z.string().min(2, 'Designation is required'),
  pressCardNumber: z.string().optional(),
})

export const stallSchema = z.object({
  companyName: z.string().min(2, 'Company name is required'),
  contactName: name,
  email,
  phone,
  productDescription: z.string().min(10, 'Describe your product/service briefly'),
})

export type HackathonForm = z.infer<typeof hackathonSchema>
export type StartupForm = z.infer<typeof startupSchema>
export type SchoolForm = z.infer<typeof schoolSchema>
export type DelegateForm = z.infer<typeof delegateSchema>
export type VisitorForm = z.infer<typeof visitorSchema>
export type MediaForm = z.infer<typeof mediaSchema>
export type StallForm = z.infer<typeof stallSchema>
