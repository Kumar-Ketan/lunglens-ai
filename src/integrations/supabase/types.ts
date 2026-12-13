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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      consultations: {
        Row: {
          amount_paise: number
          concern: string | null
          created_at: string
          currency: string
          detected_condition: string
          doctor_id: string
          doctor_name: string
          id: string
          is_test_payment: boolean
          paid_at: string | null
          patient_name: string
          patient_phone: string
          payment_method: string | null
          payment_ref: string | null
          razorpay_order_id: string | null
          scan_id: string
          slot_at: string
          specialty: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_paise: number
          concern?: string | null
          created_at?: string
          currency?: string
          detected_condition: string
          doctor_id: string
          doctor_name: string
          id?: string
          is_test_payment?: boolean
          paid_at?: string | null
          patient_name: string
          patient_phone: string
          payment_method?: string | null
          payment_ref?: string | null
          razorpay_order_id?: string | null
          scan_id: string
          slot_at: string
          specialty: string
          status?: string
          user_id: string
        }
        Update: {
          amount_paise?: number
          concern?: string | null
          created_at?: string
          currency?: string
          detected_condition?: string
          doctor_id?: string
          doctor_name?: string
          id?: string
          is_test_payment?: boolean
          paid_at?: string | null
          patient_name?: string
          patient_phone?: string
          payment_method?: string | null
          payment_ref?: string | null
          razorpay_order_id?: string | null
          scan_id?: string
          slot_at?: string
          specialty?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "consultations_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "scans"
            referencedColumns: ["id"]
          },
        ]
      }
      scans: {
        Row: {
          ai_error: string | null
          ai_findings: Json | null
          ai_image_quality: string | null
          ai_impression: string | null
          ai_label: string | null
          ai_normal: number | null
          ai_pneumonia: number | null
          ai_status: string
          ai_tb: number | null
          created_at: string
          file_name: string
          file_type: string
          heatmap_path: string | null
          id: string
          image_path: string
          model_version: string
          notes: string | null
          patient_ref: string | null
          tb_label: string
          tb_probability: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_error?: string | null
          ai_findings?: Json | null
          ai_image_quality?: string | null
          ai_impression?: string | null
          ai_label?: string | null
          ai_normal?: number | null
          ai_pneumonia?: number | null
          ai_status?: string
          ai_tb?: number | null
          created_at?: string
          file_name: string
          file_type: string
          heatmap_path?: string | null
          id?: string
          image_path: string
          model_version?: string
          notes?: string | null
          patient_ref?: string | null
          tb_label: string
          tb_probability: number
          user_id?: string
        }
        Update: {
          ai_error?: string | null
          ai_findings?: Json | null
          ai_image_quality?: string | null
          ai_impression?: string | null
          ai_label?: string | null
          ai_normal?: number | null
          ai_pneumonia?: number | null
          ai_status?: string
          ai_tb?: number | null
          created_at?: string
          file_name?: string
          file_type?: string
          heatmap_path?: string | null
          id?: string
          image_path?: string
          model_version?: string
          notes?: string | null
          patient_ref?: string | null
          tb_label?: string
          tb_probability?: number
          user_id?: string
        }
        Relationships: []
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
