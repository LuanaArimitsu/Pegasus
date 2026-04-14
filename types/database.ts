export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      organizations: {
        Row: {
          id: string;
          name: string;
          slug: string;
          plan: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          plan?: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["organizations"]["Insert"]>;
      };
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          avatar_url: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          avatar_url?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Insert"]>;
      };
      organization_users: {
        Row: {
          id: string;
          organization_id: string;
          profile_id: string;
          role_key: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          organization_id: string;
          profile_id: string;
          role_key: string;
          created_at?: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["organization_users"]["Insert"]
        >;
      };
      receivables: {
        Row: {
          id: string;
          organization_id: string;
          description: string;
          amount: number;
          status: string;
          due_date: string;
          metadata: Json | null;
        };
        Insert: {
          id?: string;
          organization_id: string;
          description: string;
          amount: number;
          status: string;
          due_date: string;
          metadata?: Json | null;
        };
        Update: Partial<Database["public"]["Tables"]["receivables"]["Insert"]>;
      };
      payables: {
        Row: {
          id: string;
          organization_id: string;
          description: string;
          amount: number;
          status: string;
          due_date: string;
          metadata: Json | null;
        };
        Insert: {
          id?: string;
          organization_id: string;
          description: string;
          amount: number;
          status: string;
          due_date: string;
          metadata?: Json | null;
        };
        Update: Partial<Database["public"]["Tables"]["payables"]["Insert"]>;
      };
      audit_logs: {
        Row: {
          id: string;
          organization_id: string;
          actor_id: string | null;
          action: string;
          module: string;
          payload: Json | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          organization_id: string;
          actor_id?: string | null;
          action: string;
          module: string;
          payload?: Json | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["audit_logs"]["Insert"]>;
      };
    };
  };
}
