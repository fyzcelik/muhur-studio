const publicEnvironment = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
};

export function getSupabaseEnvironment() {
  if (!publicEnvironment.supabaseUrl || !publicEnvironment.supabaseAnonKey) {
    throw new Error(
      "Supabase bağlantısı için NEXT_PUBLIC_SUPABASE_URL ve NEXT_PUBLIC_SUPABASE_ANON_KEY gereklidir.",
    );
  }

  return {
    url: publicEnvironment.supabaseUrl,
    anonKey: publicEnvironment.supabaseAnonKey,
  };
}
