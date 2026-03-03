import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from '/utils/supabase/info';

const supabaseUrl = `https://${projectId}.supabase.co`;

// Create a singleton instance of the Supabase client
export const supabase = createClient(supabaseUrl, publicAnonKey);
