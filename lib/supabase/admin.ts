import { createClient } from "@supabase/supabase-js";
import { appEnv } from "@/lib/env";
import type { Database } from "@/types/database";

export function createSupabaseAdminClient() {
  return createClient<Database>(
    appEnv.supabaseUrl,
    appEnv.supabaseServiceRoleKey,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    },
  );
}
