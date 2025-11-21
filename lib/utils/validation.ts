import { z } from 'zod'

// Job seeker profile validation
export const jobSeekerProfileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name too long'),
  location: z.string().optional(),
  role_title: z.string().min(2, 'Role title must be at least 2 characters').max(100, 'Role title too long'),
  experience_level: z.enum(['entry', 'mid', 'senior', 'lead']),
  skills: z.string().min(1, 'Please enter at least one skill').max(500, 'Skills list too long'),
  linkedin_url: z.string().url('Please enter a valid LinkedIn URL').optional().or(z.literal('')),
  github_url: z.string().url('Please enter a valid GitHub URL').optional().or(z.literal('')),
  portfolio_url: z.string().url('Please enter a valid portfolio URL').optional().or(z.literal('')),
  personal_website_url: z.string().url('Please enter a valid website URL').optional().or(z.literal('')),
})

export type JobSeekerProfileData = z.infer<typeof jobSeekerProfileSchema>

// Job posting validation
export const jobPostingSchema = z.object({
  title: z.string().min(5, 'Job title must be at least 5 characters').max(100, 'Job title too long'),
  category: z.enum(['ai-role', 'ai-training']),
  city: z.string().optional(),
  country: z.string().min(2, 'Please specify a country').max(100, 'Country name too long'),
  remote: z.boolean(),
  employment_type: z.enum(['full-time', 'part-time', 'contract', 'internship']),
  salary_min: z.number().min(0).optional(),
  salary_max: z.number().min(0).optional(),
  currency: z.string().default('USD'),
  description: z.string().min(50, 'Description must be at least 50 characters').max(10000, 'Description too long'),
  requirements: z.string().min(50, 'Requirements must be at least 50 characters').max(10000, 'Requirements too long'),
  benefits: z.string().optional(),
  external_url: z.string().url('Please enter a valid URL').optional().or(z.literal('')),
  application_method: z.enum(['internal', 'external']),
  posting_type: z.enum(['standard', 'featured']),
}).refine((data) => {
  // Validate salary range logic
  if (data.salary_min && data.salary_max) {
    return data.salary_min <= data.salary_max
  }
  return true
}, {
  message: 'Minimum salary cannot be greater than maximum salary',
  path: ['salary_min']
})

export type JobPostingData = z.infer<typeof jobPostingSchema>

// Employer registration validation
export const employerRegistrationSchema = z.object({
  company_name: z.string().min(2, 'Company name must be at least 2 characters').max(100, 'Company name too long'),
  company_website: z.string().url('Please enter a valid website URL'),
  contact_email: z.string().email('Please enter a valid email address'),
})

export type EmployerRegistrationData = z.infer<typeof employerRegistrationSchema>

// Job seeker registration validation
export const jobSeekerRegistrationSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain uppercase, lowercase, and numbers'),
  confirmPassword: z.string(),
  acceptTerms: z.boolean().refine(val => val === true, 'You must accept the terms and conditions'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
})

export type JobSeekerRegistrationData = z.infer<typeof jobSeekerRegistrationSchema>

// Login validation
export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
})

export type LoginData = z.infer<typeof loginSchema>

// Job alert subscription
export const jobAlertSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  job_types: z.array(z.enum(['full-time', 'part-time', 'contract', 'internship'])).min(1, 'Select at least one job type'),
  categories: z.array(z.enum(['ai-role', 'ai-training'])).min(1, 'Select at least one category'),
  locations: z.array(z.string()).optional(),
  remote_only: z.boolean(),
  salary_min: z.number().min(0).optional(),
  acceptTerms: z.boolean().refine(val => val === true, 'You must accept the terms and conditions'),
})

export type JobAlertData = z.infer<typeof jobAlertSchema>

// Contact form validation
export const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name too long'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters').max(200, 'Subject too long'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(2000, 'Message too long'),
})

export type ContactData = z.infer<typeof contactSchema>

// Resume upload validation (file validation is done on upload)
export const resumeValidation = {
  maxSize: 10 * 1024 * 1024, // 10MB
  allowedTypes: ['application/pdf'],
  maxPages: 50, // Reasonable limit to prevent large uploads
}