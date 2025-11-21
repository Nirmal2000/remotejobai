export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      admin_users: {
        Row: {
          can_approve_jobs: boolean
          can_manage_users: boolean
          can_view_resumes: boolean
          created_at: string
          email: string
          id: string
          name: string
          role: string
          updated_at: string
        }
        Insert: {
          can_approve_jobs?: boolean
          can_manage_users?: boolean
          can_view_resumes?: boolean
          created_at?: string
          email: string
          id?: string
          name: string
          role?: string
          updated_at?: string
        }
        Update: {
          can_approve_jobs?: boolean
          can_manage_users?: boolean
          can_view_resumes?: boolean
          created_at?: string
          email?: string
          id?: string
          name?: string
          role?: string
          updated_at?: string
        }
        Relationships: []
      }
      api_logs: {
        Row: {
          api_name: string
          created_at: string
          duration_ms: number | null
          endpoint: string
          error_message: string | null
          id: string
          job_id: string | null
          method: string
          request_payload: Json | null
          response_body: Json | null
          response_status: number | null
        }
        Insert: {
          api_name: string
          created_at?: string
          duration_ms?: number | null
          endpoint: string
          error_message?: string | null
          id?: string
          job_id?: string | null
          method: string
          request_payload?: Json | null
          response_body?: Json | null
          response_status?: number | null
        }
        Update: {
          api_name?: string
          created_at?: string
          duration_ms?: number | null
          endpoint?: string
          error_message?: string | null
          id?: string
          job_id?: string | null
          method?: string
          request_payload?: Json | null
          response_body?: Json | null
          response_status?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "api_logs_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      applications: {
        Row: {
          created_at: string
          id: string
          job_id: string
          job_seeker_id: string
          resume_file_path: string
          status: string
        }
        Insert: {
          created_at?: string
          id?: string
          job_id: string
          job_seeker_id: string
          resume_file_path: string
          status?: string
        }
        Update: {
          created_at?: string
          id?: string
          job_id?: string
          job_seeker_id?: string
          resume_file_path?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "applications_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "applications_job_seeker_id_fkey"
            columns: ["job_seeker_id"]
            isOneToOne: false
            referencedRelation: "job_seekers"
            referencedColumns: ["id"]
          },
        ]
      }
      employers: {
        Row: {
          company_name: string
          company_website: string
          contact_email: string
          created_at: string
          id: string
          terms_acceptance_ip: unknown
          terms_accepted: boolean
          terms_accepted_at: string | null
          updated_at: string
        }
        Insert: {
          company_name: string
          company_website: string
          contact_email: string
          created_at?: string
          id?: string
          terms_acceptance_ip?: unknown
          terms_accepted?: boolean
          terms_accepted_at?: string | null
          updated_at?: string
        }
        Update: {
          company_name?: string
          company_website?: string
          contact_email?: string
          created_at?: string
          id?: string
          terms_acceptance_ip?: unknown
          terms_accepted?: boolean
          terms_accepted_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      job_alerts: {
        Row: {
          created_at: string
          filters: Json
          id: string
          job_seeker_id: string
          last_sent_at: string | null
          status: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          filters: Json
          id?: string
          job_seeker_id: string
          last_sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          filters?: Json
          id?: string
          job_seeker_id?: string
          last_sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "job_alerts_job_seeker_id_fkey"
            columns: ["job_seeker_id"]
            isOneToOne: false
            referencedRelation: "job_seekers"
            referencedColumns: ["id"]
          },
        ]
      }
      job_seekers: {
        Row: {
          country: string
          created_at: string
          email: string
          email_opt_in: boolean
          experience_level: string | null
          first_name: string
          github_url: string | null
          id: string
          last_name: string
          linkedin_url: string | null
          personal_website_url: string | null
          portfolio_url: string | null
          primary_skills: string[] | null
          resume_uploaded: boolean
          role_title: string | null
          skills: string[] | null
          terms_acceptance_ip: unknown
          terms_accepted: boolean
          terms_accepted_at: string | null
          updated_at: string
          years_experience: string
        }
        Insert: {
          country: string
          created_at?: string
          email: string
          email_opt_in?: boolean
          experience_level?: string | null
          first_name: string
          github_url?: string | null
          id?: string
          last_name: string
          linkedin_url?: string | null
          personal_website_url?: string | null
          portfolio_url?: string | null
          primary_skills?: string[] | null
          resume_uploaded?: boolean
          role_title?: string | null
          skills?: string[] | null
          terms_acceptance_ip?: unknown
          terms_accepted?: boolean
          terms_accepted_at?: string | null
          updated_at?: string
          years_experience: string
        }
        Update: {
          country?: string
          created_at?: string
          email?: string
          email_opt_in?: boolean
          experience_level?: string | null
          first_name?: string
          github_url?: string | null
          id?: string
          last_name?: string
          linkedin_url?: string | null
          personal_website_url?: string | null
          portfolio_url?: string | null
          primary_skills?: string[] | null
          resume_uploaded?: boolean
          role_title?: string | null
          skills?: string[] | null
          terms_acceptance_ip?: unknown
          terms_accepted?: boolean
          terms_accepted_at?: string | null
          updated_at?: string
          years_experience?: string
        }
        Relationships: []
      }
      jobs: {
        Row: {
          application_method: string
          benefits: string | null
          category: string
          city: string | null
          company_logo_url: string | null
          country: string | null
          created_at: string
          description: string
          employer_id: string
          employment_type: string
          external_url: string | null
          featured: boolean
          id: string
          posted_date: string
          remote: boolean
          requirements: string
          salary_currency: string | null
          salary_max: number | null
          salary_min: number | null
          slug: string
          status: string
          title: string
          updated_at: string
          valid_through: string | null
        }
        Insert: {
          application_method: string
          benefits?: string | null
          category: string
          city?: string | null
          company_logo_url?: string | null
          country?: string | null
          created_at?: string
          description: string
          employer_id: string
          employment_type: string
          external_url?: string | null
          featured?: boolean
          id?: string
          posted_date?: string
          remote?: boolean
          requirements: string
          salary_currency?: string | null
          salary_max?: number | null
          salary_min?: number | null
          slug: string
          status?: string
          title: string
          updated_at?: string
          valid_through?: string | null
        }
        Update: {
          application_method?: string
          benefits?: string | null
          category?: string
          city?: string | null
          company_logo_url?: string | null
          country?: string | null
          created_at?: string
          description?: string
          employer_id?: string
          employment_type?: string
          external_url?: string | null
          featured?: boolean
          id?: string
          posted_date?: string
          remote?: boolean
          requirements?: string
          salary_currency?: string | null
          salary_max?: number | null
          salary_min?: number | null
          slug?: string
          status?: string
          title?: string
          updated_at?: string
          valid_through?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "jobs_employer_id_fkey"
            columns: ["employer_id"]
            isOneToOne: false
            referencedRelation: "employers"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_transactions: {
        Row: {
          amount: number
          created_at: string
          currency: string
          id: string
          job_id: string
          metadata: Json | null
          provider: string
          provider_transaction_id: string
          status: string
        }
        Insert: {
          amount: number
          created_at?: string
          currency: string
          id?: string
          job_id: string
          metadata?: Json | null
          provider?: string
          provider_transaction_id: string
          status?: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          id?: string
          job_id?: string
          metadata?: Json | null
          provider?: string
          provider_transaction_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_transactions_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      resumes: {
        Row: {
          file_name: string
          file_path: string
          file_size_bytes: number
          id: string
          job_seeker_id: string
          mime_type: string
          updated_at: string
          uploaded_at: string
        }
        Insert: {
          file_name: string
          file_path: string
          file_size_bytes: number
          id?: string
          job_seeker_id: string
          mime_type?: string
          updated_at?: string
          uploaded_at?: string
        }
        Update: {
          file_name?: string
          file_path?: string
          file_size_bytes?: number
          id?: string
          job_seeker_id?: string
          mime_type?: string
          updated_at?: string
          uploaded_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "resumes_job_seeker_id_fkey"
            columns: ["job_seeker_id"]
            isOneToOne: false
            referencedRelation: "job_seekers"
            referencedColumns: ["id"]
          },
        ]
      }
      saved_jobs: {
        Row: {
          id: string
          job_id: string
          job_seeker_id: string
          saved_at: string
        }
        Insert: {
          id?: string
          job_id: string
          job_seeker_id: string
          saved_at?: string
        }
        Update: {
          id?: string
          job_id?: string
          job_seeker_id?: string
          saved_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_jobs_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "saved_jobs_job_seeker_id_fkey"
            columns: ["job_seeker_id"]
            isOneToOne: false
            referencedRelation: "job_seekers"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
