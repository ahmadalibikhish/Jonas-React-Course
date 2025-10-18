import { createClient } from '@supabase/supabase-js';

export const supabaseUrl = 'https://rjuphataieuslgzdkhjb.supabase.co';

const supabaseKey =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJqdXBoYXRhaWV1c2xnemRraGpiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU1ODQyNzQsImV4cCI6MjA3MTE2MDI3NH0.kTTnAx1iVxcJ0CpcAqYY2SgUNcQqsw1iMt01BKpKSfM';

const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
