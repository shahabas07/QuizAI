import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ayyhvcgbxokfhnxfbiit.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF5eWh2Y2dieG9rZmhueGZiaWl0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTIyMzI2NzQsImV4cCI6MjA2NzgwODY3NH0.LIfDds7YMILiFJA2bgZt9bbAg7NWlII9pJ3Df7GmeVI';

export const supabase = createClient(supabaseUrl, supabaseKey);
