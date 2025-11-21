import { format, formatDistanceToNow, parseISO } from 'date-fns'

// Common date formatting utilities for the AI Job Board

/**
 * Format a date string or Date object for display
 * Input: "2025-01-15T10:30:00Z" or new Date()
 * Output: "Jan 15, 2025"
 */
export function formatDate(date: string | Date | null | undefined): string {
  if (!date) return 'N/A'

  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return format(dateObj, 'MMM dd, yyyy')
}

/**
 * Format a date string or Date object for card display
 * Input: "2025-01-15T10:30:00Z" or new Date()
 * Output: "Jan 15"
 */
export function formatDateShort(date: string | Date | null | undefined): string {
  if (!date) return 'N/A'

  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return format(dateObj, 'MMM dd')
}

/**
 * Format relative time (e.g., "2 days ago", "in 3 hours")
 * Input: "2025-01-15T10:30:00Z" or new Date()
 * Output: "2 days ago"
 */
export function formatRelativeTime(date: string | Date | null | undefined): string {
  if (!date) return 'N/A'

  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return formatDistanceToNow(dateObj, { addSuffix: true })
}

/**
 * Format salary range
 * Input: { min: 50000, max: 80000, currency: 'USD' }
 * Output: "$50K - $80K"
 */
export function formatSalaryRange(
  min: number | null | undefined,
  max: number | null | undefined,
  currency: string = 'USD'
): string {
  const formatSalary = (amount: number): string => {
    if (amount < 1000) return `$${amount}`
    if (amount < 1000000) return `$${Math.round(amount / 1000)}K`
    return `$${Math.round(amount / 1000000)}M`
  }

  if (!min && !max) return 'Salary not disclosed'

  if (min && max) {
    if (min === max) return formatSalary(min)
    return `${formatSalary(min)} - ${formatSalary(max)}`
  }

  if (min) return `From ${formatSalary(min)}`
  if (max) return `Up to ${formatSalary(max)}`

  return 'Salary not disclosed'
}

/**
 * Check if a date is in the past
 * Useful for expired jobs
 */
export function isDateInPast(date: string | Date | null | undefined): boolean {
  if (!date) return false

  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return dateObj < new Date()
}

/**
 * Calculate days remaining until expiry
 * Input: ISO date string or Date object
 * Output: number of days remaining (negative if expired)
 */
export function getDaysUntilExpiry(date: string | Date | null | undefined): number {
  if (!date) return 0

  const dateObj = typeof date === 'string' ? parseISO(date) : date
  const now = new Date()
  const diffTime = dateObj.getTime() - now.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

  return diffDays
}

/**
 * Format job posting deadline/status
 * Input: expiryDate string or Date
 * Output: "Expires in 3 days" or "Expired 2 days ago"
 */
export function formatJobExpiry(date: string | Date | null | undefined): string {
  if (!date) return ''

  const daysRemaining = getDaysUntilExpiry(date)

  if (daysRemaining > 0) {
    if (daysRemaining === 1) return 'Expires tomorrow'
    if (daysRemaining <= 7) return `Expires in ${daysRemaining} days`
    return `Expires ${formatDate(date)}`
  } else {
    if (daysRemaining === 0) return 'Expires today'
    return formatRelativeTime(date)
  }
}

/**
 * Get application deadline warning level
 * Returns 'urgent' | 'warning' | 'normal'
 */
export function getDeadlineWarningLevel(date: string | Date | null | undefined): 'urgent' | 'warning' | 'normal' {
  const daysRemaining = getDaysUntilExpiry(date)

  if (daysRemaining <= 0) return 'urgent' // expired
  if (daysRemaining <= 3) return 'urgent' // 3 days or less
  if (daysRemaining <= 7) return 'warning' // 7 days or less
  return 'normal'
}