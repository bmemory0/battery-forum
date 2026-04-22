import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Standard client for public/anon access
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Service client for server-side admin access (bypasses RLS)
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY
export const supabaseAdmin = supabaseServiceKey 
  ? createClient(supabaseUrl, supabaseServiceKey)
  : supabase
