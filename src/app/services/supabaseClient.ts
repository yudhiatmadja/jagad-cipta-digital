import { createClient } from '@supabase/supabase-js';

// NOTE: In a Next.js environment, you would use process.env.NEXT_PUBLIC_SUPABASE_URL
// For this demo, we are setting up the structure.

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// We only initialize if keys are present to prevent crashes in the demo environment
export const supabase = (supabaseUrl && supabaseKey) 
  ? createClient(supabaseUrl, supabaseKey) 
  : null;