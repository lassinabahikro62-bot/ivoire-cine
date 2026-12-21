
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://tkpvknxatthllqnqewht.supabase.co';

const SUPABASE_ANON_KEY = 'sb_publishable_l2p5keXp6l-PKvjh0ehODw_WShlksJ7';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);
