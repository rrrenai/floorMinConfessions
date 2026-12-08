import { createClient } from "@supabase/supabase-js";

export type DailyEntry = {
  date_slug: string;
  video_path: string;
  spotify_url: string | null;
  daily_question: string;
  revealed_at: string;
  owner_id: string;
};

type Database = {
  public: {
    Tables: {
      daily_entries: {
        Row: DailyEntry;
        Insert: DailyEntry;
        Update: Partial<DailyEntry>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient<Database>(supabaseUrl, supabaseAnonKey, {
        auth: { storage: window.sessionStorage },
      })
    : null;

export const isSupabaseConfigured = supabase !== null;
