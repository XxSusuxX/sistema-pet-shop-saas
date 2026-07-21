import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

if (!isSupabaseConfigured) {
  console.warn(
    "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY environment variables. Using a no-op client."
  );
}

function createNoopQueryBuilder() {
  return {
    select: async () => ({ data: [], error: null }),
    insert: () => createNoopQueryBuilder(),
    update: () => createNoopQueryBuilder(),
    delete: () => createNoopQueryBuilder(),
    upsert: async () => ({ data: null, error: { message: "Supabase is not configured" } }),
    eq: () => createNoopQueryBuilder(),
    maybeSingle: async () => ({ data: null, error: null }),
    single: async () => ({ data: null, error: { message: "Supabase is not configured" } }),
  };
}

function createNoopAuth() {
  return {
    getSession: async () => ({ data: { session: null }, error: { message: "Supabase is not configured" } }),
    signUp: async () => ({ data: { user: null, session: null }, error: { message: "Supabase is not configured" } }),
    signInWithPassword: async () => ({ data: { user: null, session: null }, error: { message: "Supabase is not configured" } }),
    signInWithOAuth: async () => ({ data: { url: null }, error: { message: "Supabase is not configured" } }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => undefined } } }),
  };
}

function createNoopClient() {
  return {
    from: () => createNoopQueryBuilder(),
    auth: createNoopAuth(),
  } as unknown as SupabaseClient;
}

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : createNoopClient();
