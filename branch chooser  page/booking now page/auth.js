
 // auth.js
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const SUPABASE_URL = "https://gshfphlirunwzghugpyh.supabase.co";
const SUPABASE_KEY = "sb_publishable_JJUoQ771Sy0KJgdUOnFD_g_VIkpeB5X"; // sb_publishable nahi

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
