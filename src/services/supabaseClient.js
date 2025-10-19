import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://vgjzntxyghfmibcleyno.supabase.co'; // Remplace par l'URL de ton projet Supabase
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZnanpudHh5Z2hmbWliY2xleW5vIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMzNjYxOTUsImV4cCI6MjA2ODk0MjE5NX0.bYQhVpTGLnRuoFA2NufygG_Y0-FzhMBIh2wQu4Tnsz4'; // Remplace par ta clé anonyme

export const supabase = createClient(supabaseUrl, supabaseAnonKey); 