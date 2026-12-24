/**
 * Supabase şeması oluşturulduğunda bu tipleri CLI ile üretin:
 * npx supabase gen types typescript --project-id <project-id> > src/types/database.ts
 */
export type Database = Record<string, never>;
