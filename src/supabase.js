
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'TON_URL_SUPABASE';

const SUPABASE_ANON_KEY = 'TA_CLE_PUBLIQUE_SUPABASE';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);
