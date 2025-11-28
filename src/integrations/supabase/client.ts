import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://vgyyfooiipxmlmkgunal.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZneXlmb29paXB4bWxta2d1bmFsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQzMjEyMDMsImV4cCI6MjA3OTg5NzIwM30.sJhlPYnlvVEISoH0cv7z1KeqeKmkwFSUhBcWZfF5r84';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
