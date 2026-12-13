import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase connection details are missing')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface ChecklistRow {
  checked: Record<string, boolean>
  updated_by: string | null
  updated_at: string
}
