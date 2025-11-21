'use server'

import { createClient } from '@/lib/supabase/server'
import { Database } from '@/lib/supabase/types'

export async function getApprovedJobs({
  limit = 12,
  offset = 0,
}: {
  limit?: number
  offset?: number
} = {}) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('jobs')
    .select('*')
    .eq('status', 'approved')
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) {
    console.error('Error fetching approved jobs:', error)
    return []
  }

  return data as Database['public']['Tables']['jobs']['Row'][]
}

export async function getJobById(id: string) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('jobs')
    .select('*')
    .eq('id', id)
    .eq('status', 'approved')
    .single()

  if (error || !data) {
    console.error('Error fetching job by ID:', error)
    return null
  }

  return data as Database['public']['Tables']['jobs']['Row']
}

export async function getFeaturedJobs(limit = 5) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('jobs')
    .select('*')
    .eq('status', 'approved')
    .eq('featured', true)
    .order('updated_at', { ascending: false })
    .limit(limit)

  if (error) {
    console.error('Error fetching featured jobs:', error)
    return []
  }

  return data as Database['public']['Tables']['jobs']['Row'][]
}