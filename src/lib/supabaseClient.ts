import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://wgugsxbuvpwoancunoyd.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndndWdzeGJ1dnB3b2FuY3Vub3lkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU0MDQwNDUsImV4cCI6MjEwMDk4MDA0NX0.vgrXVr9YyPUxute46b_hFSn3lzRuKpD84ggopMPfDYM';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
