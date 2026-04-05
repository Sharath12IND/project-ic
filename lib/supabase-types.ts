export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      admin_audit_logs: {
        Row: {
          id: string
          action: string
          registration_id: string
          admin_username: string
          reason: string | null
          metadata: Json
          ip_address: string | null
          created_at: string
        }
        Insert: {
          id?: string
          action: string
          registration_id: string
          admin_username: string
          reason?: string | null
          metadata?: Json
          ip_address?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          action?: string
          registration_id?: string
          admin_username?: string
          reason?: string | null
          metadata?: Json
          ip_address?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'admin_audit_logs_registration_id_fkey'
            columns: ['registration_id']
            isOneToOne: false
            referencedRelation: 'registrations'
            referencedColumns: ['id']
          },
        ]
      }
      registrations: {
        Row: {
          id: string
          pass_type: string
          pass_label: string
          stall_type: string | null
          full_name: string
          company_name: string | null
          email: string
          phone: string
          aadhaar: string | null
          cin: string | null
          gst_number: string | null
          institution: string | null
          designation: string | null
          amount_expected: number
          amount_paid: number
          currency: string
          payment_status: string
          payment_provider: string | null
          payment_order_id: string | null
          payment_transaction_id: string | null
          paid_at: string | null
          form_data: Json
          submitted_at: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          pass_type: string
          pass_label: string
          stall_type?: string | null
          full_name: string
          company_name?: string | null
          email: string
          phone: string
          aadhaar?: string | null
          cin?: string | null
          gst_number?: string | null
          institution?: string | null
          designation?: string | null
          amount_expected: number
          amount_paid?: number
          currency?: string
          payment_status?: string
          payment_provider?: string | null
          payment_order_id?: string | null
          payment_transaction_id?: string | null
          paid_at?: string | null
          form_data: Json
          submitted_at?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          pass_type?: string
          pass_label?: string
          stall_type?: string | null
          full_name?: string
          company_name?: string | null
          email?: string
          phone?: string
          aadhaar?: string | null
          cin?: string | null
          gst_number?: string | null
          institution?: string | null
          designation?: string | null
          amount_expected?: number
          amount_paid?: number
          currency?: string
          payment_status?: string
          payment_provider?: string | null
          payment_order_id?: string | null
          payment_transaction_id?: string | null
          paid_at?: string | null
          form_data?: Json
          submitted_at?: string
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}
