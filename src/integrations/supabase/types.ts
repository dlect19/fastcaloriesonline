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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      account_deletion_requests: {
        Row: {
          created_at: string
          id: string
          processed_at: string | null
          processed_by: string | null
          reason: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          processed_at?: string | null
          processed_by?: string | null
          reason?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          processed_at?: string | null
          processed_by?: string | null
          reason?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      activity_logs: {
        Row: {
          action: string
          created_at: string | null
          details: Json | null
          entity_id: string | null
          entity_type: string
          id: string
          ip_address: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string | null
          details?: Json | null
          entity_id?: string | null
          entity_type: string
          id?: string
          ip_address?: string | null
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string | null
          details?: Json | null
          entity_id?: string | null
          entity_type?: string
          id?: string
          ip_address?: string | null
          user_id?: string
        }
        Relationships: []
      }
      ad_impressions: {
        Row: {
          ad_placement_id: string | null
          advertisement_id: string | null
          created_at: string
          event_type: string
          id: string
          viewer_latitude: number | null
          viewer_longitude: number | null
          viewer_user_id: string | null
        }
        ComputedFields: never
        Insert: {
          ad_placement_id?: string | null
          advertisement_id?: string | null
          created_at?: string
          event_type?: string
          id?: string
          viewer_latitude?: number | null
          viewer_longitude?: number | null
          viewer_user_id?: string | null
        }
        Update: {
          ad_placement_id?: string | null
          advertisement_id?: string | null
          created_at?: string
          event_type?: string
          id?: string
          viewer_latitude?: number | null
          viewer_longitude?: number | null
          viewer_user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ad_impressions_ad_placement_id_fkey"
            columns: ["ad_placement_id"]
            isOneToOne: false
            referencedRelation: "ad_placements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ad_impressions_advertisement_id_fkey"
            columns: ["advertisement_id"]
            isOneToOne: false
            referencedRelation: "advertisements"
            referencedColumns: ["id"]
          },
        ]
      }
      ad_placements: {
        Row: {
          ad_pricing_id: string | null
          advertisement_id: string | null
          approved_at: string | null
          approved_by: string | null
          budget: number
          cpm_rate: number
          created_at: string
          cta_label: string | null
          description: string | null
          ends_at: string
          id: string
          image_url: string | null
          link_url: string | null
          placement_type: string
          rejection_reason: string | null
          spent: number
          starts_at: string
          status: string
          target_latitude: number | null
          target_longitude: number | null
          target_radius_km: number | null
          title: string
          total_clicks: number
          total_impressions: number
          updated_at: string
          user_id: string
          vendor_id: string | null
        }
        ComputedFields: never
        Insert: {
          ad_pricing_id?: string | null
          advertisement_id?: string | null
          approved_at?: string | null
          approved_by?: string | null
          budget?: number
          cpm_rate?: number
          created_at?: string
          cta_label?: string | null
          description?: string | null
          ends_at: string
          id?: string
          image_url?: string | null
          link_url?: string | null
          placement_type?: string
          rejection_reason?: string | null
          spent?: number
          starts_at: string
          status?: string
          target_latitude?: number | null
          target_longitude?: number | null
          target_radius_km?: number | null
          title: string
          total_clicks?: number
          total_impressions?: number
          updated_at?: string
          user_id: string
          vendor_id?: string | null
        }
        Update: {
          ad_pricing_id?: string | null
          advertisement_id?: string | null
          approved_at?: string | null
          approved_by?: string | null
          budget?: number
          cpm_rate?: number
          created_at?: string
          cta_label?: string | null
          description?: string | null
          ends_at?: string
          id?: string
          image_url?: string | null
          link_url?: string | null
          placement_type?: string
          rejection_reason?: string | null
          spent?: number
          starts_at?: string
          status?: string
          target_latitude?: number | null
          target_longitude?: number | null
          target_radius_km?: number | null
          title?: string
          total_clicks?: number
          total_impressions?: number
          updated_at?: string
          user_id?: string
          vendor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ad_placements_ad_pricing_id_fkey"
            columns: ["ad_pricing_id"]
            isOneToOne: false
            referencedRelation: "ad_pricing"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ad_placements_advertisement_id_fkey"
            columns: ["advertisement_id"]
            isOneToOne: false
            referencedRelation: "advertisements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ad_placements_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      ad_pricing: {
        Row: {
          cpm_rate: number
          created_at: string
          id: string
          is_active: boolean
          max_duration_days: number
          min_budget: number
          min_duration_days: number
          name: string
          placement_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cpm_rate?: number
          created_at?: string
          id?: string
          is_active?: boolean
          max_duration_days?: number
          min_budget?: number
          min_duration_days?: number
          name: string
          placement_type?: string
          updated_at?: string
        }
        Update: {
          cpm_rate?: number
          created_at?: string
          id?: string
          is_active?: boolean
          max_duration_days?: number
          min_budget?: number
          min_duration_days?: number
          name?: string
          placement_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      ad_wallet_transactions: {
        Row: {
          ad_wallet_id: string
          amount: number
          balance_after: number
          category: string
          created_at: string
          id: string
          metadata: Json | null
          notes: string | null
          reference: string | null
          transaction_type: string
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          ad_wallet_id: string
          amount: number
          balance_after?: number
          category: string
          created_at?: string
          id?: string
          metadata?: Json | null
          notes?: string | null
          reference?: string | null
          transaction_type: string
          vendor_id: string
        }
        Update: {
          ad_wallet_id?: string
          amount?: number
          balance_after?: number
          category?: string
          created_at?: string
          id?: string
          metadata?: Json | null
          notes?: string | null
          reference?: string | null
          transaction_type?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ad_wallet_transactions_ad_wallet_id_fkey"
            columns: ["ad_wallet_id"]
            isOneToOne: false
            referencedRelation: "ad_wallets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ad_wallet_transactions_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      ad_wallets: {
        Row: {
          balance: number
          created_at: string
          id: string
          total_funded: number
          total_spent: number
          updated_at: string
          user_id: string
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          balance?: number
          created_at?: string
          id?: string
          total_funded?: number
          total_spent?: number
          updated_at?: string
          user_id: string
          vendor_id: string
        }
        Update: {
          balance?: number
          created_at?: string
          id?: string
          total_funded?: number
          total_spent?: number
          updated_at?: string
          user_id?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ad_wallets_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: true
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      addon_groups: {
        Row: {
          created_at: string
          id: string
          is_required: boolean
          max_selections: number | null
          min_selections: number | null
          name: string
          outlet_id: string | null
          product_id: string | null
          selection_type: string
          sort_order: number | null
          updated_at: string
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_required?: boolean
          max_selections?: number | null
          min_selections?: number | null
          name: string
          outlet_id?: string | null
          product_id?: string | null
          selection_type?: string
          sort_order?: number | null
          updated_at?: string
          vendor_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_required?: boolean
          max_selections?: number | null
          min_selections?: number | null
          name?: string
          outlet_id?: string | null
          product_id?: string | null
          selection_type?: string
          sort_order?: number | null
          updated_at?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "addon_groups_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: false
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "addon_groups_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "addon_groups_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      addon_item_choices: {
        Row: {
          addon_item_id: string
          created_at: string
          description: string | null
          id: string
          name: string
          price: number
          sort_order: number | null
        }
        ComputedFields: never
        Insert: {
          addon_item_id: string
          created_at?: string
          description?: string | null
          id?: string
          name: string
          price?: number
          sort_order?: number | null
        }
        Update: {
          addon_item_id?: string
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          price?: number
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "addon_item_choices_addon_item_id_fkey"
            columns: ["addon_item_id"]
            isOneToOne: false
            referencedRelation: "addon_items"
            referencedColumns: ["id"]
          },
        ]
      }
      addon_items: {
        Row: {
          additional_price: number
          addon_group_id: string
          calories: number | null
          choice_required: boolean
          choice_selection_type: string
          created_at: string
          description: string | null
          has_choices: boolean
          id: string
          is_available: boolean
          linked_product_id: string | null
          name: string
          pricing_type: string
          sort_order: number | null
        }
        ComputedFields: never
        Insert: {
          additional_price?: number
          addon_group_id: string
          calories?: number | null
          choice_required?: boolean
          choice_selection_type?: string
          created_at?: string
          description?: string | null
          has_choices?: boolean
          id?: string
          is_available?: boolean
          linked_product_id?: string | null
          name: string
          pricing_type?: string
          sort_order?: number | null
        }
        Update: {
          additional_price?: number
          addon_group_id?: string
          calories?: number | null
          choice_required?: boolean
          choice_selection_type?: string
          created_at?: string
          description?: string | null
          has_choices?: boolean
          id?: string
          is_available?: boolean
          linked_product_id?: string | null
          name?: string
          pricing_type?: string
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "addon_items_addon_group_id_fkey"
            columns: ["addon_group_id"]
            isOneToOne: false
            referencedRelation: "addon_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "addon_items_linked_product_id_fkey"
            columns: ["linked_product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      addresses: {
        Row: {
          address_line: string
          city: string
          created_at: string
          id: string
          is_default: boolean | null
          label: string
          latitude: number | null
          longitude: number | null
          state: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          address_line: string
          city: string
          created_at?: string
          id?: string
          is_default?: boolean | null
          label?: string
          latitude?: number | null
          longitude?: number | null
          state: string
          user_id: string
        }
        Update: {
          address_line?: string
          city?: string
          created_at?: string
          id?: string
          is_default?: boolean | null
          label?: string
          latitude?: number | null
          longitude?: number | null
          state?: string
          user_id?: string
        }
        Relationships: []
      }
      admin_2fa_sessions: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          ip: string | null
          last_seen_at: string
          revoked_at: string | null
          token_hash: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at: string
          id?: string
          ip?: string | null
          last_seen_at?: string
          revoked_at?: string | null
          token_hash: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          ip?: string | null
          last_seen_at?: string
          revoked_at?: string | null
          token_hash?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      admin_2fa_settings: {
        Row: {
          backup_codes: NonNullable<Json>
          created_at: string
          last_totp_counter: number | null
          preferred_method: string
          totp_enabled: boolean
          totp_enrolled_at: string | null
          totp_secret: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          backup_codes?: NonNullable<Json>
          created_at?: string
          last_totp_counter?: number | null
          preferred_method?: string
          totp_enabled?: boolean
          totp_enrolled_at?: string | null
          totp_secret?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          backup_codes?: NonNullable<Json>
          created_at?: string
          last_totp_counter?: number | null
          preferred_method?: string
          totp_enabled?: boolean
          totp_enrolled_at?: string | null
          totp_secret?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      admin_lockouts: {
        Row: {
          created_at: string
          id: string
          locked_until: string
          reason: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          locked_until: string
          reason?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          locked_until?: string
          reason?: string | null
          user_id?: string
        }
        Relationships: []
      }
      admin_login_activity: {
        Row: {
          created_at: string
          device_fingerprint: string | null
          id: string
          ip: string | null
          location_city: string | null
          user_agent: string | null
          user_id: string
          was_new_device: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_fingerprint?: string | null
          id?: string
          ip?: string | null
          location_city?: string | null
          user_agent?: string | null
          user_id: string
          was_new_device?: boolean
        }
        Update: {
          created_at?: string
          device_fingerprint?: string | null
          id?: string
          ip?: string | null
          location_city?: string | null
          user_agent?: string | null
          user_id?: string
          was_new_device?: boolean
        }
        Relationships: []
      }
      admin_login_attempts: {
        Row: {
          created_at: string
          email: string | null
          failure_reason: string | null
          id: string
          ip: string | null
          outcome: string
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          failure_reason?: string | null
          id?: string
          ip?: string | null
          outcome: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          failure_reason?: string | null
          id?: string
          ip?: string | null
          outcome?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      admin_otp_codes: {
        Row: {
          attempts: number
          code_hash: string
          created_at: string
          expires_at: string
          id: string
          ip: string | null
          method: string
          used: boolean
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          code_hash: string
          created_at?: string
          expires_at: string
          id?: string
          ip?: string | null
          method?: string
          used?: boolean
          user_agent?: string | null
          user_id: string
        }
        Update: {
          attempts?: number
          code_hash?: string
          created_at?: string
          expires_at?: string
          id?: string
          ip?: string | null
          method?: string
          used?: boolean
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      admin_sensitive_audit: {
        Row: {
          action: string
          actor_email: string | null
          actor_id: string | null
          actor_name: string | null
          actor_role: string | null
          amount: number | null
          auth_method: string | null
          category: string
          correlation_id: string
          created_at: string
          currency: string | null
          environment: string | null
          error_message: string | null
          id: string
          ip_address: string | null
          new_value: Json | null
          old_value: Json | null
          outcome: string
          reason: string | null
          reference: string | null
          target_id: string | null
          target_label: string | null
          target_type: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_email?: string | null
          actor_id?: string | null
          actor_name?: string | null
          actor_role?: string | null
          amount?: number | null
          auth_method?: string | null
          category?: string
          correlation_id?: string
          created_at?: string
          currency?: string | null
          environment?: string | null
          error_message?: string | null
          id?: string
          ip_address?: string | null
          new_value?: Json | null
          old_value?: Json | null
          outcome?: string
          reason?: string | null
          reference?: string | null
          target_id?: string | null
          target_label?: string | null
          target_type?: string | null
          user_agent?: string | null
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_id?: string | null
          actor_name?: string | null
          actor_role?: string | null
          amount?: number | null
          auth_method?: string | null
          category?: string
          correlation_id?: string
          created_at?: string
          currency?: string | null
          environment?: string | null
          error_message?: string | null
          id?: string
          ip_address?: string | null
          new_value?: Json | null
          old_value?: Json | null
          outcome?: string
          reason?: string | null
          reference?: string | null
          target_id?: string | null
          target_label?: string | null
          target_type?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      admin_staff: {
        Row: {
          created_at: string | null
          id: string
          invite_accepted_at: string | null
          invite_code: string | null
          invite_email: string | null
          invited_by: string | null
          is_active: boolean | null
          is_protected: boolean
          last_activity_at: string | null
          permissions: string[] | null
          role: Database["public"]["Enums"]["admin_staff_role"]
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          invite_accepted_at?: string | null
          invite_code?: string | null
          invite_email?: string | null
          invited_by?: string | null
          is_active?: boolean | null
          is_protected?: boolean
          last_activity_at?: string | null
          permissions?: string[] | null
          role?: Database["public"]["Enums"]["admin_staff_role"]
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          invite_accepted_at?: string | null
          invite_code?: string | null
          invite_email?: string | null
          invited_by?: string | null
          is_active?: boolean | null
          is_protected?: boolean
          last_activity_at?: string | null
          permissions?: string[] | null
          role?: Database["public"]["Enums"]["admin_staff_role"]
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      admin_step_up_tokens: {
        Row: {
          action: string
          actor_id: string
          consumed_at: string | null
          created_at: string
          expires_at: string
          id: string
          ip_address: string | null
          target_id: string | null
          target_type: string | null
          token_hash: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id: string
          consumed_at?: string | null
          created_at?: string
          expires_at: string
          id?: string
          ip_address?: string | null
          target_id?: string | null
          target_type?: string | null
          token_hash: string
          user_agent?: string | null
        }
        Update: {
          action?: string
          actor_id?: string
          consumed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          ip_address?: string | null
          target_id?: string | null
          target_type?: string | null
          token_hash?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      advertisements: {
        Row: {
          ad_placement_id: string | null
          created_at: string
          cta_label: string | null
          description: string | null
          display_order: number | null
          ends_at: string | null
          id: string
          image_url: string
          is_active: boolean | null
          link_url: string | null
          starts_at: string | null
          target_audience: string | null
          target_latitude: number | null
          target_longitude: number | null
          target_radius_km: number | null
          title: string
          total_clicks: number
          total_impressions: number
        }
        ComputedFields: never
        Insert: {
          ad_placement_id?: string | null
          created_at?: string
          cta_label?: string | null
          description?: string | null
          display_order?: number | null
          ends_at?: string | null
          id?: string
          image_url: string
          is_active?: boolean | null
          link_url?: string | null
          starts_at?: string | null
          target_audience?: string | null
          target_latitude?: number | null
          target_longitude?: number | null
          target_radius_km?: number | null
          title: string
          total_clicks?: number
          total_impressions?: number
        }
        Update: {
          ad_placement_id?: string | null
          created_at?: string
          cta_label?: string | null
          description?: string | null
          display_order?: number | null
          ends_at?: string | null
          id?: string
          image_url?: string
          is_active?: boolean | null
          link_url?: string | null
          starts_at?: string | null
          target_audience?: string | null
          target_latitude?: number | null
          target_longitude?: number | null
          target_radius_km?: number | null
          title?: string
          total_clicks?: number
          total_impressions?: number
        }
        Relationships: [
          {
            foreignKeyName: "advertisements_ad_placement_id_fkey"
            columns: ["ad_placement_id"]
            isOneToOne: false
            referencedRelation: "ad_placements"
            referencedColumns: ["id"]
          },
        ]
      }
      ambassador_campaigns: {
        Row: {
          ambassador_id: string
          campaign_name: string
          created_at: string
          deliverables: string | null
          end_date: string | null
          id: string
          payment_amount: number
          start_date: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ambassador_id: string
          campaign_name: string
          created_at?: string
          deliverables?: string | null
          end_date?: string | null
          id?: string
          payment_amount?: number
          start_date?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          ambassador_id?: string
          campaign_name?: string
          created_at?: string
          deliverables?: string | null
          end_date?: string | null
          id?: string
          payment_amount?: number
          start_date?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ambassador_campaigns_ambassador_id_fkey"
            columns: ["ambassador_id"]
            isOneToOne: false
            referencedRelation: "ambassadors"
            referencedColumns: ["id"]
          },
        ]
      }
      ambassador_level_history: {
        Row: {
          ambassador_id: string
          from_level: number
          id: string
          to_level: number
          upgraded_at: string
        }
        ComputedFields: never
        Insert: {
          ambassador_id: string
          from_level: number
          id?: string
          to_level: number
          upgraded_at?: string
        }
        Update: {
          ambassador_id?: string
          from_level?: number
          id?: string
          to_level?: number
          upgraded_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ambassador_level_history_ambassador_id_fkey"
            columns: ["ambassador_id"]
            isOneToOne: false
            referencedRelation: "ambassadors"
            referencedColumns: ["id"]
          },
        ]
      }
      ambassador_performance: {
        Row: {
          ambassador_id: string
          conversion_rate: number | null
          id: string
          total_orders: number
          total_registrations: number
          total_revenue: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ambassador_id: string
          conversion_rate?: number | null
          id?: string
          total_orders?: number
          total_registrations?: number
          total_revenue?: number
          updated_at?: string
        }
        Update: {
          ambassador_id?: string
          conversion_rate?: number | null
          id?: string
          total_orders?: number
          total_registrations?: number
          total_revenue?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ambassador_performance_ambassador_id_fkey"
            columns: ["ambassador_id"]
            isOneToOne: false
            referencedRelation: "ambassadors"
            referencedColumns: ["id"]
          },
        ]
      }
      ambassador_registrations: {
        Row: {
          ambassador_id: string
          id: string
          promo_code_used: string
          registered_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ambassador_id: string
          id?: string
          promo_code_used: string
          registered_at?: string
          user_id: string
        }
        Update: {
          ambassador_id?: string
          id?: string
          promo_code_used?: string
          registered_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ambassador_registrations_ambassador_id_fkey"
            columns: ["ambassador_id"]
            isOneToOne: false
            referencedRelation: "ambassadors"
            referencedColumns: ["id"]
          },
        ]
      }
      ambassador_tiers: {
        Row: {
          created_at: string
          id: string
          level: number
          min_orders: number
          min_registrations: number
          min_revenue: number
          name: string
          reward_description: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          level: number
          min_orders?: number
          min_registrations?: number
          min_revenue?: number
          name: string
          reward_description?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          level?: number
          min_orders?: number
          min_registrations?: number
          min_revenue?: number
          name?: string
          reward_description?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      ambassadors: {
        Row: {
          created_at: string
          created_by: string | null
          current_level: number
          discount_percentage: number
          email: string | null
          id: string
          is_active: boolean
          name: string
          notes: string | null
          package_type: string
          phone: string | null
          promo_code: string
          social_handle: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          current_level?: number
          discount_percentage?: number
          email?: string | null
          id?: string
          is_active?: boolean
          name: string
          notes?: string | null
          package_type?: string
          phone?: string | null
          promo_code: string
          social_handle?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          current_level?: number
          discount_percentage?: number
          email?: string | null
          id?: string
          is_active?: boolean
          name?: string
          notes?: string | null
          package_type?: string
          phone?: string | null
          promo_code?: string
          social_handle?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      api_usage_log: {
        Row: {
          api: string | null
          billable_elements: number
          cache_status: string | null
          cost_estimate_usd: number
          created_at: string
          endpoint: string
          environment: string | null
          function_name: string | null
          id: string
          ip_hash: string | null
          latency_ms: number | null
          meta: Json | null
          outcome: string
          provider: string
          status_code: number | null
          user_hash: string | null
        }
        ComputedFields: never
        Insert: {
          api?: string | null
          billable_elements?: number
          cache_status?: string | null
          cost_estimate_usd?: number
          created_at?: string
          endpoint: string
          environment?: string | null
          function_name?: string | null
          id?: string
          ip_hash?: string | null
          latency_ms?: number | null
          meta?: Json | null
          outcome?: string
          provider: string
          status_code?: number | null
          user_hash?: string | null
        }
        Update: {
          api?: string | null
          billable_elements?: number
          cache_status?: string | null
          cost_estimate_usd?: number
          created_at?: string
          endpoint?: string
          environment?: string | null
          function_name?: string | null
          id?: string
          ip_hash?: string | null
          latency_ms?: number | null
          meta?: Json | null
          outcome?: string
          provider?: string
          status_code?: number | null
          user_hash?: string | null
        }
        Relationships: []
      }
      assisted_order_audit: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          details: Json | null
          id: string
          order_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          details?: Json | null
          id?: string
          order_id: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          details?: Json | null
          id?: string
          order_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assisted_order_audit_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      assisted_orders: {
        Row: {
          bank_transfer_instructions: string | null
          channel_reference: string | null
          created_at: string
          created_by: string
          customer_channel: string
          id: string
          last_modified_by: string | null
          order_id: string
          payment_link: string | null
          payment_method: string
          payment_reference: string | null
          payment_status: string
          payment_verified_at: string | null
          payment_verified_by: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bank_transfer_instructions?: string | null
          channel_reference?: string | null
          created_at?: string
          created_by: string
          customer_channel: string
          id?: string
          last_modified_by?: string | null
          order_id: string
          payment_link?: string | null
          payment_method: string
          payment_reference?: string | null
          payment_status?: string
          payment_verified_at?: string | null
          payment_verified_by?: string | null
          updated_at?: string
        }
        Update: {
          bank_transfer_instructions?: string | null
          channel_reference?: string | null
          created_at?: string
          created_by?: string
          customer_channel?: string
          id?: string
          last_modified_by?: string | null
          order_id?: string
          payment_link?: string | null
          payment_method?: string
          payment_reference?: string | null
          payment_status?: string
          payment_verified_at?: string | null
          payment_verified_by?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assisted_orders_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_notification_logs: {
        Row: {
          created_at: string | null
          error_message: string | null
          failed_count: number | null
          id: string
          schedule_id: string | null
          schedule_name: string | null
          sent_count: number | null
          status: string
          target_audience: string
          targeted_count: number | null
          template_id: string | null
          template_title: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          error_message?: string | null
          failed_count?: number | null
          id?: string
          schedule_id?: string | null
          schedule_name?: string | null
          sent_count?: number | null
          status?: string
          target_audience?: string
          targeted_count?: number | null
          template_id?: string | null
          template_title?: string | null
        }
        Update: {
          created_at?: string | null
          error_message?: string | null
          failed_count?: number | null
          id?: string
          schedule_id?: string | null
          schedule_name?: string | null
          sent_count?: number | null
          status?: string
          target_audience?: string
          targeted_count?: number | null
          template_id?: string | null
          template_title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "auto_notification_logs_schedule_id_fkey"
            columns: ["schedule_id"]
            isOneToOne: false
            referencedRelation: "auto_notification_schedules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auto_notification_logs_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "auto_notification_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_notification_schedules: {
        Row: {
          active_days: number[] | null
          active_hours_end: number | null
          active_hours_start: number | null
          category: string | null
          created_at: string | null
          created_by: string
          ends_at: string | null
          id: string
          interval_minutes: number
          is_active: boolean | null
          last_sent_at: string | null
          name: string
          starts_at: string
          target_audience: string
          total_sent: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          active_days?: number[] | null
          active_hours_end?: number | null
          active_hours_start?: number | null
          category?: string | null
          created_at?: string | null
          created_by: string
          ends_at?: string | null
          id?: string
          interval_minutes?: number
          is_active?: boolean | null
          last_sent_at?: string | null
          name: string
          starts_at?: string
          target_audience?: string
          total_sent?: number | null
          updated_at?: string | null
        }
        Update: {
          active_days?: number[] | null
          active_hours_end?: number | null
          active_hours_start?: number | null
          category?: string | null
          created_at?: string | null
          created_by?: string
          ends_at?: string | null
          id?: string
          interval_minutes?: number
          is_active?: boolean | null
          last_sent_at?: string | null
          name?: string
          starts_at?: string
          target_audience?: string
          total_sent?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      auto_notification_templates: {
        Row: {
          body: string
          category: string
          created_at: string | null
          created_by: string
          id: string
          is_active: boolean | null
          target_audience: string
          title: string
          updated_at: string | null
          url: string | null
        }
        ComputedFields: never
        Insert: {
          body: string
          category?: string
          created_at?: string | null
          created_by: string
          id?: string
          is_active?: boolean | null
          target_audience?: string
          title: string
          updated_at?: string | null
          url?: string | null
        }
        Update: {
          body?: string
          category?: string
          created_at?: string | null
          created_by?: string
          id?: string
          is_active?: boolean | null
          target_audience?: string
          title?: string
          updated_at?: string | null
          url?: string | null
        }
        Relationships: []
      }
      calorie_logs: {
        Row: {
          calories: number
          carbs_grams: number | null
          confidence: string | null
          created_at: string
          fats_grams: number | null
          fiber_grams: number | null
          food_classes: string[] | null
          food_items: string[] | null
          id: string
          image_url: string | null
          log_date: string
          meal_type: string | null
          nutrient_tags: string[] | null
          order_id: string | null
          protein_grams: number | null
          source: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          calories?: number
          carbs_grams?: number | null
          confidence?: string | null
          created_at?: string
          fats_grams?: number | null
          fiber_grams?: number | null
          food_classes?: string[] | null
          food_items?: string[] | null
          id?: string
          image_url?: string | null
          log_date?: string
          meal_type?: string | null
          nutrient_tags?: string[] | null
          order_id?: string | null
          protein_grams?: number | null
          source?: string
          user_id: string
        }
        Update: {
          calories?: number
          carbs_grams?: number | null
          confidence?: string | null
          created_at?: string
          fats_grams?: number | null
          fiber_grams?: number | null
          food_classes?: string[] | null
          food_items?: string[] | null
          id?: string
          image_url?: string | null
          log_date?: string
          meal_type?: string | null
          nutrient_tags?: string[] | null
          order_id?: string | null
          protein_grams?: number | null
          source?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "calorie_logs_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      campaigns: {
        Row: {
          advertisement_id: string | null
          campaign_type: string
          created_at: string | null
          created_by: string
          description: string | null
          id: string
          image_url: string | null
          is_pushed_to_carousel: boolean | null
          prompt_used: string | null
          status: string
          storage_path: string | null
          title: string
          updated_at: string | null
          vendor_id: string | null
          vendor_name: string | null
        }
        ComputedFields: never
        Insert: {
          advertisement_id?: string | null
          campaign_type?: string
          created_at?: string | null
          created_by: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_pushed_to_carousel?: boolean | null
          prompt_used?: string | null
          status?: string
          storage_path?: string | null
          title: string
          updated_at?: string | null
          vendor_id?: string | null
          vendor_name?: string | null
        }
        Update: {
          advertisement_id?: string | null
          campaign_type?: string
          created_at?: string | null
          created_by?: string
          description?: string | null
          id?: string
          image_url?: string | null
          is_pushed_to_carousel?: boolean | null
          prompt_used?: string | null
          status?: string
          storage_path?: string | null
          title?: string
          updated_at?: string | null
          vendor_id?: string | null
          vendor_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "campaigns_advertisement_id_fkey"
            columns: ["advertisement_id"]
            isOneToOne: false
            referencedRelation: "advertisements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaigns_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      checkout_integrity_events: {
        Row: {
          checkout_attempt_key: string | null
          created_at: string
          delivery_quote_id: string | null
          detail: string | null
          event_type: string
          existing_order_id: string | null
          expected_fee: number | null
          id: string
          order_id: string | null
          outlet_id: string | null
          submitted_fee: number | null
          user_id: string | null
          vendor_id: string | null
        }
        ComputedFields: never
        Insert: {
          checkout_attempt_key?: string | null
          created_at?: string
          delivery_quote_id?: string | null
          detail?: string | null
          event_type: string
          existing_order_id?: string | null
          expected_fee?: number | null
          id?: string
          order_id?: string | null
          outlet_id?: string | null
          submitted_fee?: number | null
          user_id?: string | null
          vendor_id?: string | null
        }
        Update: {
          checkout_attempt_key?: string | null
          created_at?: string
          delivery_quote_id?: string | null
          detail?: string | null
          event_type?: string
          existing_order_id?: string | null
          expected_fee?: number | null
          id?: string
          order_id?: string | null
          outlet_id?: string | null
          submitted_fee?: number | null
          user_id?: string | null
          vendor_id?: string | null
        }
        Relationships: []
      }
      combo_addon_groups: {
        Row: {
          addon_group_id: string
          combo_id: string
          created_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          addon_group_id: string
          combo_id: string
          created_at?: string
          id?: string
        }
        Update: {
          addon_group_id?: string
          combo_id?: string
          created_at?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "combo_addon_groups_addon_group_id_fkey"
            columns: ["addon_group_id"]
            isOneToOne: false
            referencedRelation: "addon_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "combo_addon_groups_combo_id_fkey"
            columns: ["combo_id"]
            isOneToOne: false
            referencedRelation: "combos"
            referencedColumns: ["id"]
          },
        ]
      }
      combo_items: {
        Row: {
          combo_id: string
          created_at: string | null
          id: string
          product_id: string | null
          quantity: number | null
          takeaway_pack_id: string | null
        }
        ComputedFields: never
        Insert: {
          combo_id: string
          created_at?: string | null
          id?: string
          product_id?: string | null
          quantity?: number | null
          takeaway_pack_id?: string | null
        }
        Update: {
          combo_id?: string
          created_at?: string | null
          id?: string
          product_id?: string | null
          quantity?: number | null
          takeaway_pack_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "combo_items_combo_id_fkey"
            columns: ["combo_id"]
            isOneToOne: false
            referencedRelation: "combos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "combo_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "combo_items_takeaway_pack_id_fkey"
            columns: ["takeaway_pack_id"]
            isOneToOne: false
            referencedRelation: "takeaway_packs"
            referencedColumns: ["id"]
          },
        ]
      }
      combos: {
        Row: {
          combo_price: number
          created_at: string | null
          description: string | null
          id: string
          image_url: string | null
          is_available: boolean | null
          name: string
          original_price: number
          outlet_id: string | null
          updated_at: string | null
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          combo_price: number
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          is_available?: boolean | null
          name: string
          original_price: number
          outlet_id?: string | null
          updated_at?: string | null
          vendor_id: string
        }
        Update: {
          combo_price?: number
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          is_available?: boolean | null
          name?: string
          original_price?: number
          outlet_id?: string | null
          updated_at?: string | null
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "combos_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: false
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "combos_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      commission_overrides: {
        Row: {
          commission_type: string
          created_at: string
          created_by: string | null
          entity_id: string
          entity_type: string
          fixed_value: number | null
          id: string
          max_value: number | null
          min_value: number | null
          notes: string | null
          percentage_value: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          commission_type?: string
          created_at?: string
          created_by?: string | null
          entity_id: string
          entity_type: string
          fixed_value?: number | null
          id?: string
          max_value?: number | null
          min_value?: number | null
          notes?: string | null
          percentage_value?: number | null
          updated_at?: string
        }
        Update: {
          commission_type?: string
          created_at?: string
          created_by?: string | null
          entity_id?: string
          entity_type?: string
          fixed_value?: number | null
          id?: string
          max_value?: number | null
          min_value?: number | null
          notes?: string | null
          percentage_value?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      coverage_areas: {
        Row: {
          color: string
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          is_coming_soon: boolean
          name: string
          polygon: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          is_coming_soon?: boolean
          name: string
          polygon?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          color?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          is_coming_soon?: boolean
          name?: string
          polygon?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      cuisine_categories: {
        Row: {
          created_at: string | null
          icon: string | null
          id: string
          name: string
          parent_id: string | null
          sort_order: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          icon?: string | null
          id?: string
          name: string
          parent_id?: string | null
          sort_order?: number | null
        }
        Update: {
          created_at?: string | null
          icon?: string | null
          id?: string
          name?: string
          parent_id?: string | null
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "cuisine_categories_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "cuisine_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_promo_stats: {
        Row: {
          created_at: string | null
          environment: string | null
          high_discount_winners: number | null
          id: string
          stat_date: string
          total_promo_cost: number | null
          total_revenue: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          environment?: string | null
          high_discount_winners?: number | null
          id?: string
          stat_date?: string
          total_promo_cost?: number | null
          total_revenue?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          environment?: string | null
          high_discount_winners?: number | null
          id?: string
          stat_date?: string
          total_promo_cost?: number | null
          total_revenue?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      daily_spin_usage: {
        Row: {
          created_at: string | null
          free_spins_used: number | null
          id: string
          spin_date: string
          try_again_used: boolean | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          free_spins_used?: number | null
          id?: string
          spin_date?: string
          try_again_used?: boolean | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          free_spins_used?: number | null
          id?: string
          spin_date?: string
          try_again_used?: boolean | null
          user_id?: string
        }
        Relationships: []
      }
      delivery_companies: {
        Row: {
          address: string | null
          bank_account_number: string | null
          bank_code: string | null
          bank_name: string | null
          city: string | null
          commission_rate: number
          created_at: string
          email: string | null
          id: string
          is_active: boolean
          is_email_verified: boolean | null
          is_verified: boolean
          logo_url: string | null
          name: string
          paystack_recipient_code: string | null
          phone: string | null
          slug: string | null
          state: string | null
          updated_at: string
          user_id: string
          verified_at: string | null
          verified_by: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          bank_account_number?: string | null
          bank_code?: string | null
          bank_name?: string | null
          city?: string | null
          commission_rate?: number
          created_at?: string
          email?: string | null
          id?: string
          is_active?: boolean
          is_email_verified?: boolean | null
          is_verified?: boolean
          logo_url?: string | null
          name: string
          paystack_recipient_code?: string | null
          phone?: string | null
          slug?: string | null
          state?: string | null
          updated_at?: string
          user_id: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          address?: string | null
          bank_account_number?: string | null
          bank_code?: string | null
          bank_name?: string | null
          city?: string | null
          commission_rate?: number
          created_at?: string
          email?: string | null
          id?: string
          is_active?: boolean
          is_email_verified?: boolean | null
          is_verified?: boolean
          logo_url?: string | null
          name?: string
          paystack_recipient_code?: string | null
          phone?: string | null
          slug?: string | null
          state?: string | null
          updated_at?: string
          user_id?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: []
      }
      delivery_company_staff: {
        Row: {
          created_at: string
          delivery_company_id: string
          id: string
          is_active: boolean
          role: Database["public"]["Enums"]["delivery_company_staff_role"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delivery_company_id: string
          id?: string
          is_active?: boolean
          role?: Database["public"]["Enums"]["delivery_company_staff_role"]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          delivery_company_id?: string
          id?: string
          is_active?: boolean
          role?: Database["public"]["Enums"]["delivery_company_staff_role"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "delivery_company_staff_delivery_company_id_fkey"
            columns: ["delivery_company_id"]
            isOneToOne: false
            referencedRelation: "delivery_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      delivery_distance_cache: {
        Row: {
          cache_key: string | null
          coord_key: string
          created_at: string
          customer_address_id: string | null
          customer_latitude: number
          customer_longitude: number
          delivery_fee: number | null
          distance_km: number
          duration_minutes: number | null
          environment: string
          expires_at: string
          google_place_id: string | null
          hit_count: number
          id: string
          provider_version: string
          source: string
          updated_at: string
          vendor_id: string | null
          vendor_latitude: number
          vendor_longitude: number
        }
        ComputedFields: never
        Insert: {
          cache_key?: string | null
          coord_key: string
          created_at?: string
          customer_address_id?: string | null
          customer_latitude: number
          customer_longitude: number
          delivery_fee?: number | null
          distance_km: number
          duration_minutes?: number | null
          environment?: string
          expires_at?: string
          google_place_id?: string | null
          hit_count?: number
          id?: string
          provider_version?: string
          source?: string
          updated_at?: string
          vendor_id?: string | null
          vendor_latitude: number
          vendor_longitude: number
        }
        Update: {
          cache_key?: string | null
          coord_key?: string
          created_at?: string
          customer_address_id?: string | null
          customer_latitude?: number
          customer_longitude?: number
          delivery_fee?: number | null
          distance_km?: number
          duration_minutes?: number | null
          environment?: string
          expires_at?: string
          google_place_id?: string | null
          hit_count?: number
          id?: string
          provider_version?: string
          source?: string
          updated_at?: string
          vendor_id?: string | null
          vendor_latitude?: number
          vendor_longitude?: number
        }
        Relationships: []
      }
      delivery_quotes: {
        Row: {
          base_fee: number
          checkout_fingerprint: string | null
          consumed_order_id: string | null
          created_at: string
          customer_address_id: string | null
          delivery_fee: number
          delivery_type: string | null
          dest_lat: number
          dest_lng: number
          distance_km: number | null
          expires_at: string
          id: string
          is_estimate: boolean
          meta: NonNullable<Json>
          outlet_id: string | null
          source: string | null
          surge_fee: number
          user_id: string | null
          vendor_id: string | null
        }
        ComputedFields: never
        Insert: {
          base_fee?: number
          checkout_fingerprint?: string | null
          consumed_order_id?: string | null
          created_at?: string
          customer_address_id?: string | null
          delivery_fee: number
          delivery_type?: string | null
          dest_lat: number
          dest_lng: number
          distance_km?: number | null
          expires_at: string
          id?: string
          is_estimate?: boolean
          meta?: NonNullable<Json>
          outlet_id?: string | null
          source?: string | null
          surge_fee?: number
          user_id?: string | null
          vendor_id?: string | null
        }
        Update: {
          base_fee?: number
          checkout_fingerprint?: string | null
          consumed_order_id?: string | null
          created_at?: string
          customer_address_id?: string | null
          delivery_fee?: number
          delivery_type?: string | null
          dest_lat?: number
          dest_lng?: number
          distance_km?: number | null
          expires_at?: string
          id?: string
          is_estimate?: boolean
          meta?: NonNullable<Json>
          outlet_id?: string | null
          source?: string | null
          surge_fee?: number
          user_id?: string | null
          vendor_id?: string | null
        }
        Relationships: []
      }
      dispatch_offers: {
        Row: {
          created_at: string | null
          customer_address: string | null
          delivery_fee: number
          dispatch_request_id: string
          distance_bonus: number | null
          distance_km: number
          estimated_delivery_minutes: number | null
          estimated_pickup_minutes: number | null
          expires_at: string
          id: string
          platform_fee: number | null
          priority_tier: string
          responded_at: string | null
          rider_profile_id: string
          rider_share: number
          rider_user_id: string
          status: string | null
          subsidy_amount: number | null
          time_period: string | null
          time_surge_bonus: number | null
          total_surge_bonus: number | null
          vendor_address: string | null
          vendor_name: string | null
          weather_condition: string | null
          weather_surge_bonus: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          customer_address?: string | null
          delivery_fee: number
          dispatch_request_id: string
          distance_bonus?: number | null
          distance_km: number
          estimated_delivery_minutes?: number | null
          estimated_pickup_minutes?: number | null
          expires_at: string
          id?: string
          platform_fee?: number | null
          priority_tier: string
          responded_at?: string | null
          rider_profile_id: string
          rider_share: number
          rider_user_id: string
          status?: string | null
          subsidy_amount?: number | null
          time_period?: string | null
          time_surge_bonus?: number | null
          total_surge_bonus?: number | null
          vendor_address?: string | null
          vendor_name?: string | null
          weather_condition?: string | null
          weather_surge_bonus?: number | null
        }
        Update: {
          created_at?: string | null
          customer_address?: string | null
          delivery_fee?: number
          dispatch_request_id?: string
          distance_bonus?: number | null
          distance_km?: number
          estimated_delivery_minutes?: number | null
          estimated_pickup_minutes?: number | null
          expires_at?: string
          id?: string
          platform_fee?: number | null
          priority_tier?: string
          responded_at?: string | null
          rider_profile_id?: string
          rider_share?: number
          rider_user_id?: string
          status?: string | null
          subsidy_amount?: number | null
          time_period?: string | null
          time_surge_bonus?: number | null
          total_surge_bonus?: number | null
          vendor_address?: string | null
          vendor_name?: string | null
          weather_condition?: string | null
          weather_surge_bonus?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "dispatch_offers_dispatch_request_id_fkey"
            columns: ["dispatch_request_id"]
            isOneToOne: false
            referencedRelation: "dispatch_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatch_offers_rider_profile_id_fkey"
            columns: ["rider_profile_id"]
            isOneToOne: false
            referencedRelation: "rider_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatch_offers_rider_profile_id_fkey"
            columns: ["rider_profile_id"]
            isOneToOne: false
            referencedRelation: "rider_profiles_safe"
            referencedColumns: ["id"]
          },
        ]
      }
      dispatch_requests: {
        Row: {
          accepted_at: string | null
          accepted_by_rider_id: string | null
          accepted_by_rider_profile_id: string | null
          created_at: string | null
          customer_latitude: number | null
          customer_longitude: number | null
          delivery_distance_km: number | null
          delivery_fee: number
          destination_source: string | null
          environment: string | null
          expires_at: string
          id: string
          max_retries: number | null
          order_id: string
          outlet_id: string | null
          priority_tier: string | null
          retry_count: number | null
          retry_round: number | null
          search_radius_km: number | null
          status: string | null
          superseded_by_request_id: string | null
          vendor_id: string
          vendor_latitude: number
          vendor_longitude: number
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          accepted_by_rider_id?: string | null
          accepted_by_rider_profile_id?: string | null
          created_at?: string | null
          customer_latitude?: number | null
          customer_longitude?: number | null
          delivery_distance_km?: number | null
          delivery_fee?: number
          destination_source?: string | null
          environment?: string | null
          expires_at: string
          id?: string
          max_retries?: number | null
          order_id: string
          outlet_id?: string | null
          priority_tier?: string | null
          retry_count?: number | null
          retry_round?: number | null
          search_radius_km?: number | null
          status?: string | null
          superseded_by_request_id?: string | null
          vendor_id: string
          vendor_latitude: number
          vendor_longitude: number
        }
        Update: {
          accepted_at?: string | null
          accepted_by_rider_id?: string | null
          accepted_by_rider_profile_id?: string | null
          created_at?: string | null
          customer_latitude?: number | null
          customer_longitude?: number | null
          delivery_distance_km?: number | null
          delivery_fee?: number
          destination_source?: string | null
          environment?: string | null
          expires_at?: string
          id?: string
          max_retries?: number | null
          order_id?: string
          outlet_id?: string | null
          priority_tier?: string | null
          retry_count?: number | null
          retry_round?: number | null
          search_radius_km?: number | null
          status?: string | null
          superseded_by_request_id?: string | null
          vendor_id?: string
          vendor_latitude?: number
          vendor_longitude?: number
        }
        Relationships: [
          {
            foreignKeyName: "dispatch_requests_accepted_by_rider_profile_id_fkey"
            columns: ["accepted_by_rider_profile_id"]
            isOneToOne: false
            referencedRelation: "rider_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatch_requests_accepted_by_rider_profile_id_fkey"
            columns: ["accepted_by_rider_profile_id"]
            isOneToOne: false
            referencedRelation: "rider_profiles_safe"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatch_requests_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatch_requests_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: false
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispatch_requests_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      dispute_images: {
        Row: {
          created_at: string
          dispute_id: string | null
          id: string
          image_url: string
          order_id: string
          storage_path: string
          uploaded_by: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dispute_id?: string | null
          id?: string
          image_url: string
          order_id: string
          storage_path: string
          uploaded_by: string
        }
        Update: {
          created_at?: string
          dispute_id?: string | null
          id?: string
          image_url?: string
          order_id?: string
          storage_path?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "dispute_images_dispute_id_fkey"
            columns: ["dispute_id"]
            isOneToOne: false
            referencedRelation: "disputes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dispute_images_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      disputes: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string
          created_by: string
          customer_id: string | null
          customer_images: string[] | null
          customer_name: string | null
          customer_refund_reference: string | null
          delivery_fee: number | null
          environment: string
          fault_party: string
          id: string
          notes: string | null
          order_id: string
          order_number: string
          order_total: number | null
          platform_debit_reference: string | null
          platform_deduction: number
          reason: string
          refund_amount: number
          rejection_reason: string | null
          resolved_at: string | null
          resolved_by: string | null
          rider_debit_reference: string | null
          rider_deduction: number
          rider_id: string | null
          rider_name: string | null
          status: string
          updated_at: string
          vendor_debit_reference: string | null
          vendor_deduction: number
          vendor_id: string | null
          vendor_name: string | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          created_by: string
          customer_id?: string | null
          customer_images?: string[] | null
          customer_name?: string | null
          customer_refund_reference?: string | null
          delivery_fee?: number | null
          environment?: string
          fault_party: string
          id?: string
          notes?: string | null
          order_id: string
          order_number: string
          order_total?: number | null
          platform_debit_reference?: string | null
          platform_deduction?: number
          reason: string
          refund_amount: number
          rejection_reason?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          rider_debit_reference?: string | null
          rider_deduction?: number
          rider_id?: string | null
          rider_name?: string | null
          status?: string
          updated_at?: string
          vendor_debit_reference?: string | null
          vendor_deduction?: number
          vendor_id?: string | null
          vendor_name?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          created_by?: string
          customer_id?: string | null
          customer_images?: string[] | null
          customer_name?: string | null
          customer_refund_reference?: string | null
          delivery_fee?: number | null
          environment?: string
          fault_party?: string
          id?: string
          notes?: string | null
          order_id?: string
          order_number?: string
          order_total?: number | null
          platform_debit_reference?: string | null
          platform_deduction?: number
          reason?: string
          refund_amount?: number
          rejection_reason?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          rider_debit_reference?: string | null
          rider_deduction?: number
          rider_id?: string | null
          rider_name?: string | null
          status?: string
          updated_at?: string
          vendor_debit_reference?: string | null
          vendor_deduction?: number
          vendor_id?: string | null
          vendor_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "disputes_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      drug_categories: {
        Row: {
          created_at: string
          description: string | null
          icon: string | null
          id: string
          name: string
          sort_order: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          name: string
          sort_order?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          name?: string
          sort_order?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      drug_database: {
        Row: {
          category_id: string | null
          common_dosage_instructions: string | null
          contraindications: string[] | null
          created_at: string
          default_dosage_duration_days: number | null
          default_dosage_frequency: string | null
          default_quantity_per_dose: number | null
          description: string | null
          dosage_form: string
          generic_name: string | null
          id: string
          image_url: string | null
          is_active: boolean
          manufacturer: string | null
          name: string
          requires_prescription: boolean
          side_effects: string[] | null
          strength: string | null
          target_age_group: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          common_dosage_instructions?: string | null
          contraindications?: string[] | null
          created_at?: string
          default_dosage_duration_days?: number | null
          default_dosage_frequency?: string | null
          default_quantity_per_dose?: number | null
          description?: string | null
          dosage_form?: string
          generic_name?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          manufacturer?: string | null
          name: string
          requires_prescription?: boolean
          side_effects?: string[] | null
          strength?: string | null
          target_age_group?: string
          updated_at?: string
        }
        Update: {
          category_id?: string | null
          common_dosage_instructions?: string | null
          contraindications?: string[] | null
          created_at?: string
          default_dosage_duration_days?: number | null
          default_dosage_frequency?: string | null
          default_quantity_per_dose?: number | null
          description?: string | null
          dosage_form?: string
          generic_name?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          manufacturer?: string | null
          name?: string
          requires_prescription?: boolean
          side_effects?: string[] | null
          strength?: string | null
          target_age_group?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "drug_database_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "drug_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      drug_reminders: {
        Row: {
          activated_at: string | null
          created_at: string
          days_of_week: number[] | null
          dosage: string | null
          drug_name: string
          drug_usage_tracking_id: string | null
          end_date: string | null
          frequency: string
          id: string
          instruction_source: string | null
          instructions: string | null
          is_active: boolean | null
          notes: string | null
          prescription_order_id: string | null
          reminder_times: string[]
          source: string
          start_date: string | null
          status: string
          timezone: string | null
          updated_at: string
          user_id: string
          verification_status: string | null
        }
        ComputedFields: never
        Insert: {
          activated_at?: string | null
          created_at?: string
          days_of_week?: number[] | null
          dosage?: string | null
          drug_name: string
          drug_usage_tracking_id?: string | null
          end_date?: string | null
          frequency: string
          id?: string
          instruction_source?: string | null
          instructions?: string | null
          is_active?: boolean | null
          notes?: string | null
          prescription_order_id?: string | null
          reminder_times: string[]
          source?: string
          start_date?: string | null
          status?: string
          timezone?: string | null
          updated_at?: string
          user_id: string
          verification_status?: string | null
        }
        Update: {
          activated_at?: string | null
          created_at?: string
          days_of_week?: number[] | null
          dosage?: string | null
          drug_name?: string
          drug_usage_tracking_id?: string | null
          end_date?: string | null
          frequency?: string
          id?: string
          instruction_source?: string | null
          instructions?: string | null
          is_active?: boolean | null
          notes?: string | null
          prescription_order_id?: string | null
          reminder_times?: string[]
          source?: string
          start_date?: string | null
          status?: string
          timezone?: string | null
          updated_at?: string
          user_id?: string
          verification_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "drug_reminders_drug_usage_tracking_id_fkey"
            columns: ["drug_usage_tracking_id"]
            isOneToOne: false
            referencedRelation: "drug_usage_tracking"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "drug_reminders_prescription_order_id_fkey"
            columns: ["prescription_order_id"]
            isOneToOne: false
            referencedRelation: "prescription_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      drug_usage_tracking: {
        Row: {
          completion_percentage: number | null
          created_at: string
          doses_remaining: number | null
          doses_taken: number
          drug_name: string
          id: string
          is_completed: boolean
          last_taken_at: string | null
          next_dose_at: string | null
          prescription_order_id: string
          started_at: string | null
          total_doses: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completion_percentage?: never
          created_at?: string
          doses_remaining?: never
          doses_taken?: number
          drug_name: string
          id?: string
          is_completed?: boolean
          last_taken_at?: string | null
          next_dose_at?: string | null
          prescription_order_id: string
          started_at?: string | null
          total_doses?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          completion_percentage?: never
          created_at?: string
          doses_remaining?: never
          doses_taken?: number
          drug_name?: string
          id?: string
          is_completed?: boolean
          last_taken_at?: string | null
          next_dose_at?: string | null
          prescription_order_id?: string
          started_at?: string | null
          total_doses?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "drug_usage_tracking_prescription_order_id_fkey"
            columns: ["prescription_order_id"]
            isOneToOne: false
            referencedRelation: "prescription_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          provider: string | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          provider?: string | null
          recipient_email: string
          status?: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          provider?: string | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_verification_otps: {
        Row: {
          created_at: string | null
          email: string
          expires_at: string
          id: string
          otp_code: string
          platform: string
          used: boolean | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email: string
          expires_at: string
          id?: string
          otp_code: string
          platform: string
          used?: boolean | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string
          expires_at?: string
          id?: string
          otp_code?: string
          platform?: string
          used?: boolean | null
          user_id?: string | null
        }
        Relationships: []
      }
      environment_switch_logs: {
        Row: {
          confirmation_text: string
          created_at: string | null
          from_environment: string
          id: string
          ip_address: string | null
          switched_by: string
          to_environment: string
        }
        ComputedFields: never
        Insert: {
          confirmation_text: string
          created_at?: string | null
          from_environment: string
          id?: string
          ip_address?: string | null
          switched_by: string
          to_environment: string
        }
        Update: {
          confirmation_text?: string
          created_at?: string | null
          from_environment?: string
          id?: string
          ip_address?: string | null
          switched_by?: string
          to_environment?: string
        }
        Relationships: []
      }
      event_organizer_members: {
        Row: {
          created_at: string
          id: string
          organizer_id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          organizer_id: string
          role?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          organizer_id?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_organizer_members_organizer_id_fkey"
            columns: ["organizer_id"]
            isOneToOne: false
            referencedRelation: "event_organizers"
            referencedColumns: ["id"]
          },
        ]
      }
      event_organizers: {
        Row: {
          bank_account_name: string | null
          bank_account_number: string | null
          bank_name: string | null
          bio: string | null
          contact_email: string | null
          contact_phone: string | null
          created_at: string
          id: string
          is_active: boolean
          is_verified: boolean
          logo_url: string | null
          metadata: NonNullable<Json>
          name: string
          owner_user_id: string | null
          payout_account: Json | null
          payout_period_hours: number | null
          paystack_recipient_code: string | null
          slug: string | null
          social_links: NonNullable<Json>
          updated_at: string
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          bank_account_name?: string | null
          bank_account_number?: string | null
          bank_name?: string | null
          bio?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          is_verified?: boolean
          logo_url?: string | null
          metadata?: NonNullable<Json>
          name: string
          owner_user_id?: string | null
          payout_account?: Json | null
          payout_period_hours?: number | null
          paystack_recipient_code?: string | null
          slug?: string | null
          social_links?: NonNullable<Json>
          updated_at?: string
          website_url?: string | null
        }
        Update: {
          bank_account_name?: string | null
          bank_account_number?: string | null
          bank_name?: string | null
          bio?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          is_verified?: boolean
          logo_url?: string | null
          metadata?: NonNullable<Json>
          name?: string
          owner_user_id?: string | null
          payout_account?: Json | null
          payout_period_hours?: number | null
          paystack_recipient_code?: string | null
          slug?: string | null
          social_links?: NonNullable<Json>
          updated_at?: string
          website_url?: string | null
        }
        Relationships: []
      }
      event_promo_code_redemptions: {
        Row: {
          created_at: string
          discount_amount: number
          event_id: string
          id: string
          order_id: string | null
          promo_code_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          discount_amount?: number
          event_id: string
          id?: string
          order_id?: string | null
          promo_code_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          discount_amount?: number
          event_id?: string
          id?: string
          order_id?: string | null
          promo_code_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_promo_code_redemptions_promo_code_id_fkey"
            columns: ["promo_code_id"]
            isOneToOne: false
            referencedRelation: "event_promo_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      event_promo_codes: {
        Row: {
          applies_to_ticket_type_ids: string[]
          code: string
          created_at: string
          created_by: string | null
          description: string | null
          discount_type: string
          discount_value: number
          event_id: string
          expires_at: string | null
          id: string
          is_active: boolean
          max_discount: number | null
          max_uses: number | null
          max_uses_per_user: number | null
          metadata: NonNullable<Json>
          min_subtotal: number
          starts_at: string | null
          updated_at: string
          uses_count: number
        }
        ComputedFields: never
        Insert: {
          applies_to_ticket_type_ids?: string[]
          code: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          discount_type?: string
          discount_value?: number
          event_id: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          max_discount?: number | null
          max_uses?: number | null
          max_uses_per_user?: number | null
          metadata?: NonNullable<Json>
          min_subtotal?: number
          starts_at?: string | null
          updated_at?: string
          uses_count?: number
        }
        Update: {
          applies_to_ticket_type_ids?: string[]
          code?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          discount_type?: string
          discount_value?: number
          event_id?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          max_discount?: number | null
          max_uses?: number | null
          max_uses_per_user?: number | null
          metadata?: NonNullable<Json>
          min_subtotal?: number
          starts_at?: string | null
          updated_at?: string
          uses_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "event_promo_codes_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      event_reminders_sent: {
        Row: {
          event_id: string | null
          id: string
          reference_id: string | null
          reminder_type: string
          sent_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          event_id?: string | null
          id?: string
          reference_id?: string | null
          reminder_type: string
          sent_at?: string
          user_id: string
        }
        Update: {
          event_id?: string | null
          id?: string
          reference_id?: string | null
          reminder_type?: string
          sent_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_reminders_sent_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      event_seats: {
        Row: {
          created_at: string
          event_id: string
          held_by_user_id: string | null
          hold_expires_at: string | null
          id: string
          layout_id: string
          metadata: NonNullable<Json>
          position_x: number | null
          position_y: number | null
          row_label: string | null
          seat_number: string | null
          section_id: string | null
          status: string
          ticket_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id: string
          held_by_user_id?: string | null
          hold_expires_at?: string | null
          id?: string
          layout_id: string
          metadata?: NonNullable<Json>
          position_x?: number | null
          position_y?: number | null
          row_label?: string | null
          seat_number?: string | null
          section_id?: string | null
          status?: string
          ticket_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          event_id?: string
          held_by_user_id?: string | null
          hold_expires_at?: string | null
          id?: string
          layout_id?: string
          metadata?: NonNullable<Json>
          position_x?: number | null
          position_y?: number | null
          row_label?: string | null
          seat_number?: string | null
          section_id?: string | null
          status?: string
          ticket_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_seats_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_seats_layout_id_fkey"
            columns: ["layout_id"]
            isOneToOne: false
            referencedRelation: "event_venue_layouts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_seats_section_id_fkey"
            columns: ["section_id"]
            isOneToOne: false
            referencedRelation: "event_venue_sections"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_seats_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "event_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      event_ticket_bundles: {
        Row: {
          bundle_price: number
          created_at: string
          description: string | null
          event_id: string
          group_size: number
          id: string
          is_active: boolean
          metadata: NonNullable<Json>
          name: string
          qty_available: number | null
          qty_sold: number
          sales_end: string | null
          sales_start: string | null
          ticket_type_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bundle_price: number
          created_at?: string
          description?: string | null
          event_id: string
          group_size: number
          id?: string
          is_active?: boolean
          metadata?: NonNullable<Json>
          name: string
          qty_available?: number | null
          qty_sold?: number
          sales_end?: string | null
          sales_start?: string | null
          ticket_type_id?: string | null
          updated_at?: string
        }
        Update: {
          bundle_price?: number
          created_at?: string
          description?: string | null
          event_id?: string
          group_size?: number
          id?: string
          is_active?: boolean
          metadata?: NonNullable<Json>
          name?: string
          qty_available?: number | null
          qty_sold?: number
          sales_end?: string | null
          sales_start?: string | null
          ticket_type_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_ticket_bundles_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_ticket_bundles_ticket_type_id_fkey"
            columns: ["ticket_type_id"]
            isOneToOne: false
            referencedRelation: "event_ticket_types"
            referencedColumns: ["id"]
          },
        ]
      }
      event_ticket_orders: {
        Row: {
          created_at: string
          environment: string
          event_id: string
          id: string
          metadata: NonNullable<Json>
          order_number: string
          paid_at: string | null
          payment_method: string | null
          payment_reference: string | null
          payment_status: Database["public"]["Enums"]["event_order_payment_status"]
          subtotal: number
          total: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          environment?: string
          event_id: string
          id?: string
          metadata?: NonNullable<Json>
          order_number: string
          paid_at?: string | null
          payment_method?: string | null
          payment_reference?: string | null
          payment_status?: Database["public"]["Enums"]["event_order_payment_status"]
          subtotal?: number
          total?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          environment?: string
          event_id?: string
          id?: string
          metadata?: NonNullable<Json>
          order_number?: string
          paid_at?: string | null
          payment_method?: string | null
          payment_reference?: string | null
          payment_status?: Database["public"]["Enums"]["event_order_payment_status"]
          subtotal?: number
          total?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_ticket_orders_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      event_ticket_types: {
        Row: {
          created_at: string
          description: string | null
          event_id: string
          id: string
          image_url: string | null
          is_active: boolean
          max_per_customer: number
          name: string
          price: number
          qty_available: number
          qty_sold: number
          sales_end: string | null
          sales_start: string | null
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          event_id: string
          id?: string
          image_url?: string | null
          is_active?: boolean
          max_per_customer?: number
          name: string
          price: number
          qty_available?: number
          qty_sold?: number
          sales_end?: string | null
          sales_start?: string | null
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          event_id?: string
          id?: string
          image_url?: string | null
          is_active?: boolean
          max_per_customer?: number
          name?: string
          price?: number
          qty_available?: number
          qty_sold?: number
          sales_end?: string | null
          sales_start?: string | null
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_ticket_types_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      event_tickets: {
        Row: {
          bundle_id: string | null
          checked_in_at: string | null
          checked_in_by: string | null
          created_at: string
          event_id: string
          group_lead_user_id: string | null
          id: string
          metadata: NonNullable<Json>
          order_id: string
          price: number
          qr_token: string
          seat_id: string | null
          status: Database["public"]["Enums"]["event_ticket_status"]
          ticket_code: string
          ticket_type_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bundle_id?: string | null
          checked_in_at?: string | null
          checked_in_by?: string | null
          created_at?: string
          event_id: string
          group_lead_user_id?: string | null
          id?: string
          metadata?: NonNullable<Json>
          order_id: string
          price: number
          qr_token: string
          seat_id?: string | null
          status?: Database["public"]["Enums"]["event_ticket_status"]
          ticket_code: string
          ticket_type_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          bundle_id?: string | null
          checked_in_at?: string | null
          checked_in_by?: string | null
          created_at?: string
          event_id?: string
          group_lead_user_id?: string | null
          id?: string
          metadata?: NonNullable<Json>
          order_id?: string
          price?: number
          qr_token?: string
          seat_id?: string | null
          status?: Database["public"]["Enums"]["event_ticket_status"]
          ticket_code?: string
          ticket_type_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_tickets_bundle_id_fkey"
            columns: ["bundle_id"]
            isOneToOne: false
            referencedRelation: "event_ticket_bundles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_tickets_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_tickets_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "event_ticket_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_tickets_seat_id_fkey"
            columns: ["seat_id"]
            isOneToOne: false
            referencedRelation: "event_seats"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_tickets_ticket_type_id_fkey"
            columns: ["ticket_type_id"]
            isOneToOne: false
            referencedRelation: "event_ticket_types"
            referencedColumns: ["id"]
          },
        ]
      }
      event_venue_layouts: {
        Row: {
          created_at: string
          event_id: string
          id: string
          is_active: boolean
          layout_json: NonNullable<Json>
          layout_type: string
          name: string
          svg_url: string | null
          total_seats: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id: string
          id?: string
          is_active?: boolean
          layout_json?: NonNullable<Json>
          layout_type?: string
          name: string
          svg_url?: string | null
          total_seats?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          event_id?: string
          id?: string
          is_active?: boolean
          layout_json?: NonNullable<Json>
          layout_type?: string
          name?: string
          svg_url?: string | null
          total_seats?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_venue_layouts_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      event_venue_sections: {
        Row: {
          capacity: number
          color: string | null
          created_at: string
          id: string
          layout_id: string
          metadata: NonNullable<Json>
          name: string
          sort_order: number
          ticket_type_id: string | null
        }
        ComputedFields: never
        Insert: {
          capacity?: number
          color?: string | null
          created_at?: string
          id?: string
          layout_id: string
          metadata?: NonNullable<Json>
          name: string
          sort_order?: number
          ticket_type_id?: string | null
        }
        Update: {
          capacity?: number
          color?: string | null
          created_at?: string
          id?: string
          layout_id?: string
          metadata?: NonNullable<Json>
          name?: string
          sort_order?: number
          ticket_type_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_venue_sections_layout_id_fkey"
            columns: ["layout_id"]
            isOneToOne: false
            referencedRelation: "event_venue_layouts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_venue_sections_ticket_type_id_fkey"
            columns: ["ticket_type_id"]
            isOneToOne: false
            referencedRelation: "event_ticket_types"
            referencedColumns: ["id"]
          },
        ]
      }
      event_voucher_templates: {
        Row: {
          combo_id: string | null
          created_at: string
          delivery_rule: Database["public"]["Enums"]["voucher_delivery_rule"]
          event_id: string
          expires_at: string | null
          expires_hours_after_event: number | null
          id: string
          is_active: boolean
          name: string
          redemption_mode: Database["public"]["Enums"]["voucher_redemption_mode"]
          reward_type: Database["public"]["Enums"]["voucher_reward_type"]
          sponsor: Database["public"]["Enums"]["voucher_sponsor"]
          sponsor_cost_per_voucher: number
          ticket_type_id: string
          updated_at: string
          vendor_id: string | null
        }
        ComputedFields: never
        Insert: {
          combo_id?: string | null
          created_at?: string
          delivery_rule?: Database["public"]["Enums"]["voucher_delivery_rule"]
          event_id: string
          expires_at?: string | null
          expires_hours_after_event?: number | null
          id?: string
          is_active?: boolean
          name: string
          redemption_mode?: Database["public"]["Enums"]["voucher_redemption_mode"]
          reward_type?: Database["public"]["Enums"]["voucher_reward_type"]
          sponsor?: Database["public"]["Enums"]["voucher_sponsor"]
          sponsor_cost_per_voucher?: number
          ticket_type_id: string
          updated_at?: string
          vendor_id?: string | null
        }
        Update: {
          combo_id?: string | null
          created_at?: string
          delivery_rule?: Database["public"]["Enums"]["voucher_delivery_rule"]
          event_id?: string
          expires_at?: string | null
          expires_hours_after_event?: number | null
          id?: string
          is_active?: boolean
          name?: string
          redemption_mode?: Database["public"]["Enums"]["voucher_redemption_mode"]
          reward_type?: Database["public"]["Enums"]["voucher_reward_type"]
          sponsor?: Database["public"]["Enums"]["voucher_sponsor"]
          sponsor_cost_per_voucher?: number
          ticket_type_id?: string
          updated_at?: string
          vendor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_voucher_templates_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_voucher_templates_ticket_type_id_fkey"
            columns: ["ticket_type_id"]
            isOneToOne: false
            referencedRelation: "event_ticket_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_voucher_templates_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      event_vouchers: {
        Row: {
          combo_id: string | null
          created_at: string
          event_id: string
          expires_at: string | null
          id: string
          qr_token: string
          redeemed_at: string | null
          redeemed_by: string | null
          redeemed_order_id: string | null
          redeemed_vendor_id: string | null
          redemption_method:
            | Database["public"]["Enums"]["voucher_redemption_method"]
            | null
          reserved_at: string | null
          reserved_order_id: string | null
          reward_type: Database["public"]["Enums"]["voucher_reward_type"]
          sponsor: Database["public"]["Enums"]["voucher_sponsor"]
          sponsor_cost: number
          status: Database["public"]["Enums"]["voucher_status"]
          template_id: string
          ticket_id: string
          updated_at: string
          user_id: string
          vendor_id: string | null
          voucher_code: string
        }
        ComputedFields: never
        Insert: {
          combo_id?: string | null
          created_at?: string
          event_id: string
          expires_at?: string | null
          id?: string
          qr_token: string
          redeemed_at?: string | null
          redeemed_by?: string | null
          redeemed_order_id?: string | null
          redeemed_vendor_id?: string | null
          redemption_method?:
            | Database["public"]["Enums"]["voucher_redemption_method"]
            | null
          reserved_at?: string | null
          reserved_order_id?: string | null
          reward_type?: Database["public"]["Enums"]["voucher_reward_type"]
          sponsor?: Database["public"]["Enums"]["voucher_sponsor"]
          sponsor_cost?: number
          status?: Database["public"]["Enums"]["voucher_status"]
          template_id: string
          ticket_id: string
          updated_at?: string
          user_id: string
          vendor_id?: string | null
          voucher_code: string
        }
        Update: {
          combo_id?: string | null
          created_at?: string
          event_id?: string
          expires_at?: string | null
          id?: string
          qr_token?: string
          redeemed_at?: string | null
          redeemed_by?: string | null
          redeemed_order_id?: string | null
          redeemed_vendor_id?: string | null
          redemption_method?:
            | Database["public"]["Enums"]["voucher_redemption_method"]
            | null
          reserved_at?: string | null
          reserved_order_id?: string | null
          reward_type?: Database["public"]["Enums"]["voucher_reward_type"]
          sponsor?: Database["public"]["Enums"]["voucher_sponsor"]
          sponsor_cost?: number
          status?: Database["public"]["Enums"]["voucher_status"]
          template_id?: string
          ticket_id?: string
          updated_at?: string
          user_id?: string
          vendor_id?: string | null
          voucher_code?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_vouchers_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_vouchers_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "event_voucher_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_vouchers_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "event_tickets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_vouchers_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          banner_url: string | null
          capacity: number | null
          created_at: string
          created_by: string | null
          created_by_type: string
          description: string | null
          end_time: string | null
          event_date: string
          id: string
          last_modified_at: string | null
          last_modified_by: string | null
          location_lat: number | null
          location_lng: number | null
          location_text: string | null
          metadata: NonNullable<Json>
          name: string
          organizer: string | null
          organizer_access_token: string | null
          organizer_id: string | null
          organizer_user_id: string | null
          slug: string | null
          start_time: string | null
          status: Database["public"]["Enums"]["event_status"]
          terms: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          banner_url?: string | null
          capacity?: number | null
          created_at?: string
          created_by?: string | null
          created_by_type?: string
          description?: string | null
          end_time?: string | null
          event_date: string
          id?: string
          last_modified_at?: string | null
          last_modified_by?: string | null
          location_lat?: number | null
          location_lng?: number | null
          location_text?: string | null
          metadata?: NonNullable<Json>
          name: string
          organizer?: string | null
          organizer_access_token?: string | null
          organizer_id?: string | null
          organizer_user_id?: string | null
          slug?: string | null
          start_time?: string | null
          status?: Database["public"]["Enums"]["event_status"]
          terms?: string | null
          updated_at?: string
        }
        Update: {
          banner_url?: string | null
          capacity?: number | null
          created_at?: string
          created_by?: string | null
          created_by_type?: string
          description?: string | null
          end_time?: string | null
          event_date?: string
          id?: string
          last_modified_at?: string | null
          last_modified_by?: string | null
          location_lat?: number | null
          location_lng?: number | null
          location_text?: string | null
          metadata?: NonNullable<Json>
          name?: string
          organizer?: string | null
          organizer_access_token?: string | null
          organizer_id?: string | null
          organizer_user_id?: string | null
          slug?: string | null
          start_time?: string | null
          status?: Database["public"]["Enums"]["event_status"]
          terms?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "events_organizer_id_fkey"
            columns: ["organizer_id"]
            isOneToOne: false
            referencedRelation: "event_organizers"
            referencedColumns: ["id"]
          },
        ]
      }
      expense_requisitions: {
        Row: {
          account_name: string | null
          account_number: string | null
          amount: number
          approved_at: string | null
          approved_by: string | null
          approved_by_name: string | null
          bank_code: string | null
          bank_name: string | null
          category: string
          created_at: string
          description: string | null
          environment: string
          id: string
          paid_at: string | null
          paid_by: string | null
          payment_method: string | null
          payment_note: string | null
          paystack_reference: string | null
          paystack_transfer_code: string | null
          rejection_reason: string | null
          requested_by: string
          requested_by_name: string
          status: string
          title: string
          transfer_reference: string | null
          transfer_state: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_name?: string | null
          account_number?: string | null
          amount: number
          approved_at?: string | null
          approved_by?: string | null
          approved_by_name?: string | null
          bank_code?: string | null
          bank_name?: string | null
          category?: string
          created_at?: string
          description?: string | null
          environment?: string
          id?: string
          paid_at?: string | null
          paid_by?: string | null
          payment_method?: string | null
          payment_note?: string | null
          paystack_reference?: string | null
          paystack_transfer_code?: string | null
          rejection_reason?: string | null
          requested_by: string
          requested_by_name: string
          status?: string
          title: string
          transfer_reference?: string | null
          transfer_state?: string | null
          updated_at?: string
        }
        Update: {
          account_name?: string | null
          account_number?: string | null
          amount?: number
          approved_at?: string | null
          approved_by?: string | null
          approved_by_name?: string | null
          bank_code?: string | null
          bank_name?: string | null
          category?: string
          created_at?: string
          description?: string | null
          environment?: string
          id?: string
          paid_at?: string | null
          paid_by?: string | null
          payment_method?: string | null
          payment_note?: string | null
          paystack_reference?: string | null
          paystack_transfer_code?: string | null
          rejection_reason?: string | null
          requested_by?: string
          requested_by_name?: string
          status?: string
          title?: string
          transfer_reference?: string | null
          transfer_state?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      expense_transfer_attempts: {
        Row: {
          amount: number
          created_at: string
          created_by: string | null
          environment: string
          fee_evidence: Json | null
          fee_kobo: number | null
          fee_refund_kobo: number | null
          fee_refund_tx_id: string | null
          fee_tx_id: string | null
          finalized_at: string | null
          id: string
          last_event: string | null
          last_event_at: string | null
          ledger_tx_id: string | null
          provider_message: string | null
          recipient_code: string | null
          reference: string
          requisition_id: string
          reversal_tx_id: string | null
          source: string
          state: string
          transfer_code: string | null
          updated_at: string
          verified_snapshot: Json | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          created_by?: string | null
          environment: string
          fee_evidence?: Json | null
          fee_kobo?: number | null
          fee_refund_kobo?: number | null
          fee_refund_tx_id?: string | null
          fee_tx_id?: string | null
          finalized_at?: string | null
          id?: string
          last_event?: string | null
          last_event_at?: string | null
          ledger_tx_id?: string | null
          provider_message?: string | null
          recipient_code?: string | null
          reference: string
          requisition_id: string
          reversal_tx_id?: string | null
          source?: string
          state?: string
          transfer_code?: string | null
          updated_at?: string
          verified_snapshot?: Json | null
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string | null
          environment?: string
          fee_evidence?: Json | null
          fee_kobo?: number | null
          fee_refund_kobo?: number | null
          fee_refund_tx_id?: string | null
          fee_tx_id?: string | null
          finalized_at?: string | null
          id?: string
          last_event?: string | null
          last_event_at?: string | null
          ledger_tx_id?: string | null
          provider_message?: string | null
          recipient_code?: string | null
          reference?: string
          requisition_id?: string
          reversal_tx_id?: string | null
          source?: string
          state?: string
          transfer_code?: string | null
          updated_at?: string
          verified_snapshot?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "expense_transfer_attempts_requisition_id_fkey"
            columns: ["requisition_id"]
            isOneToOne: false
            referencedRelation: "expense_requisitions"
            referencedColumns: ["id"]
          },
        ]
      }
      faqs: {
        Row: {
          answer: string
          category: string
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          platform: string
          question: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer: string
          category?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          platform?: string
          question: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          answer?: string
          category?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          platform?: string
          question?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      favorites: {
        Row: {
          created_at: string | null
          id: string
          user_id: string
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          user_id: string
          vendor_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          user_id?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "favorites_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      free_meal_audit: {
        Row: {
          claimed_at: string | null
          created_at: string
          customer_extra_spend: number
          environment: string
          expired_at: string | null
          id: string
          meal_value: number
          notes: string | null
          period_end: string
          period_start: string
          platform_cost: number
          promo_id: string
          qualified_at: string | null
          qualifying_order_id: string | null
          redemption_id: string | null
          status: string
          updated_at: string
          user_id: string
          vendor_credit: number
          vendor_paid_at: string | null
        }
        ComputedFields: never
        Insert: {
          claimed_at?: string | null
          created_at?: string
          customer_extra_spend?: number
          environment?: string
          expired_at?: string | null
          id?: string
          meal_value?: number
          notes?: string | null
          period_end: string
          period_start?: string
          platform_cost?: number
          promo_id: string
          qualified_at?: string | null
          qualifying_order_id?: string | null
          redemption_id?: string | null
          status?: string
          updated_at?: string
          user_id: string
          vendor_credit?: number
          vendor_paid_at?: string | null
        }
        Update: {
          claimed_at?: string | null
          created_at?: string
          customer_extra_spend?: number
          environment?: string
          expired_at?: string | null
          id?: string
          meal_value?: number
          notes?: string | null
          period_end?: string
          period_start?: string
          platform_cost?: number
          promo_id?: string
          qualified_at?: string | null
          qualifying_order_id?: string | null
          redemption_id?: string | null
          status?: string
          updated_at?: string
          user_id?: string
          vendor_credit?: number
          vendor_paid_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "free_meal_audit_promo_id_fkey"
            columns: ["promo_id"]
            isOneToOne: false
            referencedRelation: "free_meal_promos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "free_meal_audit_qualifying_order_id_fkey"
            columns: ["qualifying_order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "free_meal_audit_redemption_id_fkey"
            columns: ["redemption_id"]
            isOneToOne: false
            referencedRelation: "free_meal_redemptions"
            referencedColumns: ["id"]
          },
        ]
      }
      free_meal_progress: {
        Row: {
          created_at: string
          highest_order_amount: number
          id: string
          is_eligible: boolean
          period_start: string
          promo_id: string
          qualifying_order_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          highest_order_amount?: number
          id?: string
          is_eligible?: boolean
          period_start?: string
          promo_id: string
          qualifying_order_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          highest_order_amount?: number
          id?: string
          is_eligible?: boolean
          period_start?: string
          promo_id?: string
          qualifying_order_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "free_meal_progress_promo_id_fkey"
            columns: ["promo_id"]
            isOneToOne: false
            referencedRelation: "free_meal_promos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "free_meal_progress_qualifying_order_id_fkey"
            columns: ["qualifying_order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      free_meal_promo_items: {
        Row: {
          created_at: string
          id: string
          max_free_quantity: number
          product_id: string | null
          promo_id: string
          quantity: number
          sort_order: number | null
          takeaway_pack_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          max_free_quantity?: number
          product_id?: string | null
          promo_id: string
          quantity?: number
          sort_order?: number | null
          takeaway_pack_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          max_free_quantity?: number
          product_id?: string | null
          promo_id?: string
          quantity?: number
          sort_order?: number | null
          takeaway_pack_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "free_meal_promo_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "free_meal_promo_items_promo_id_fkey"
            columns: ["promo_id"]
            isOneToOne: false
            referencedRelation: "free_meal_promos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "free_meal_promo_items_takeaway_pack_id_fkey"
            columns: ["takeaway_pack_id"]
            isOneToOne: false
            referencedRelation: "takeaway_packs"
            referencedColumns: ["id"]
          },
        ]
      }
      free_meal_promos: {
        Row: {
          banner_image_url: string | null
          banner_text: string | null
          created_at: string
          created_by: string
          id: string
          is_active: boolean
          max_redemptions_per_period: number
          meal_value: number
          order_threshold: number
          outlet_id: string | null
          product_id: string
          product_image_url: string | null
          product_name: string
          promo_period_days: number
          show_in_carousel: boolean
          updated_at: string
          vendor_id: string
          vendor_name: string
        }
        ComputedFields: never
        Insert: {
          banner_image_url?: string | null
          banner_text?: string | null
          created_at?: string
          created_by: string
          id?: string
          is_active?: boolean
          max_redemptions_per_period?: number
          meal_value: number
          order_threshold: number
          outlet_id?: string | null
          product_id: string
          product_image_url?: string | null
          product_name: string
          promo_period_days?: number
          show_in_carousel?: boolean
          updated_at?: string
          vendor_id: string
          vendor_name: string
        }
        Update: {
          banner_image_url?: string | null
          banner_text?: string | null
          created_at?: string
          created_by?: string
          id?: string
          is_active?: boolean
          max_redemptions_per_period?: number
          meal_value?: number
          order_threshold?: number
          outlet_id?: string | null
          product_id?: string
          product_image_url?: string | null
          product_name?: string
          promo_period_days?: number
          show_in_carousel?: boolean
          updated_at?: string
          vendor_id?: string
          vendor_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "free_meal_promos_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: false
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "free_meal_promos_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "free_meal_promos_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      free_meal_redemptions: {
        Row: {
          id: string
          meal_value: number
          order_id: string | null
          promo_id: string
          qualifying_order_id: string | null
          redeemed_at: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          meal_value: number
          order_id?: string | null
          promo_id: string
          qualifying_order_id?: string | null
          redeemed_at?: string
          status?: string
          user_id: string
        }
        Update: {
          id?: string
          meal_value?: number
          order_id?: string | null
          promo_id?: string
          qualifying_order_id?: string | null
          redeemed_at?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "free_meal_redemptions_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "free_meal_redemptions_promo_id_fkey"
            columns: ["promo_id"]
            isOneToOne: false
            referencedRelation: "free_meal_promos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "free_meal_redemptions_qualifying_order_id_fkey"
            columns: ["qualifying_order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      google_api_daily_usage: {
        Row: {
          api: string
          blocked: number
          cap: number | null
          day: string
          elements: number
          environment: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          api: string
          blocked?: number
          cap?: number | null
          day: string
          elements?: number
          environment: string
          updated_at?: string
        }
        Update: {
          api?: string
          blocked?: number
          cap?: number | null
          day?: string
          elements?: number
          environment?: string
          updated_at?: string
        }
        Relationships: []
      }
      google_api_rate_buckets: {
        Row: {
          bucket_key: string
          hits: number
          window_start: string
        }
        ComputedFields: never
        Insert: {
          bucket_key: string
          hits?: number
          window_start: string
        }
        Update: {
          bucket_key?: string
          hits?: number
          window_start?: string
        }
        Relationships: []
      }
      ledger_adjustments_audit: {
        Row: {
          after_amount: number | null
          before_amount: number | null
          created_at: string
          delta: number | null
          environment: string
          id: string
          metadata: Json | null
          order_id: string | null
          order_number: string | null
          performed_by: string | null
          reason: string | null
          scope: string
          transaction_id: string | null
          wallet_id: string | null
          wallet_kind: string | null
        }
        ComputedFields: never
        Insert: {
          after_amount?: number | null
          before_amount?: number | null
          created_at?: string
          delta?: number | null
          environment?: string
          id?: string
          metadata?: Json | null
          order_id?: string | null
          order_number?: string | null
          performed_by?: string | null
          reason?: string | null
          scope: string
          transaction_id?: string | null
          wallet_id?: string | null
          wallet_kind?: string | null
        }
        Update: {
          after_amount?: number | null
          before_amount?: number | null
          created_at?: string
          delta?: number | null
          environment?: string
          id?: string
          metadata?: Json | null
          order_id?: string | null
          order_number?: string | null
          performed_by?: string | null
          reason?: string | null
          scope?: string
          transaction_id?: string | null
          wallet_id?: string | null
          wallet_kind?: string | null
        }
        Relationships: []
      }
      legal_acceptances: {
        Row: {
          accepted_at: string
          document_id: string
          document_type: string
          document_version: number
          id: string
          ip_address: string | null
          role: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string
          document_id: string
          document_type: string
          document_version: number
          id?: string
          ip_address?: string | null
          role: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          accepted_at?: string
          document_id?: string
          document_type?: string
          document_version?: number
          id?: string
          ip_address?: string | null
          role?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "legal_acceptances_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "legal_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      legal_documents: {
        Row: {
          content: string
          created_at: string
          document_type: string
          force_reaccept: boolean
          id: string
          is_current: boolean
          published_by: string | null
          requires_acceptance: boolean
          title: string
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          document_type: string
          force_reaccept?: boolean
          id?: string
          is_current?: boolean
          published_by?: string | null
          requires_acceptance?: boolean
          title: string
          updated_at?: string
          version?: number
        }
        Update: {
          content?: string
          created_at?: string
          document_type?: string
          force_reaccept?: boolean
          id?: string
          is_current?: boolean
          published_by?: string | null
          requires_acceptance?: boolean
          title?: string
          updated_at?: string
          version?: number
        }
        Relationships: []
      }
      medication_doses: {
        Row: {
          client_key: string
          created_at: string
          drug_usage_tracking_id: string | null
          id: string
          reminder_id: string
          scheduled_for: string
          snoozed_until: string | null
          status: string
          taken_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_key: string
          created_at?: string
          drug_usage_tracking_id?: string | null
          id?: string
          reminder_id: string
          scheduled_for: string
          snoozed_until?: string | null
          status?: string
          taken_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          client_key?: string
          created_at?: string
          drug_usage_tracking_id?: string | null
          id?: string
          reminder_id?: string
          scheduled_for?: string
          snoozed_until?: string | null
          status?: string
          taken_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "medication_doses_reminder_id_fkey"
            columns: ["reminder_id"]
            isOneToOne: false
            referencedRelation: "drug_reminders"
            referencedColumns: ["id"]
          },
        ]
      }
      medication_reminder_diagnostics: {
        Row: {
          created_at: string
          detail: string | null
          event_type: string
          id: string
          platform: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: string | null
          event_type: string
          id?: string
          platform?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          detail?: string | null
          event_type?: string
          id?: string
          platform?: string | null
          user_id?: string
        }
        Relationships: []
      }
      medication_settings: {
        Row: {
          calendar_sync_enabled: boolean
          created_at: string
          id: string
          notifications_enabled: boolean
          privacy_mode: boolean
          snooze_minutes: number
          sound_enabled: boolean
          updated_at: string
          user_id: string
          vibration_enabled: boolean
        }
        ComputedFields: never
        Insert: {
          calendar_sync_enabled?: boolean
          created_at?: string
          id?: string
          notifications_enabled?: boolean
          privacy_mode?: boolean
          snooze_minutes?: number
          sound_enabled?: boolean
          updated_at?: string
          user_id: string
          vibration_enabled?: boolean
        }
        Update: {
          calendar_sync_enabled?: boolean
          created_at?: string
          id?: string
          notifications_enabled?: boolean
          privacy_mode?: boolean
          snooze_minutes?: number
          sound_enabled?: boolean
          updated_at?: string
          user_id?: string
          vibration_enabled?: boolean
        }
        Relationships: []
      }
      order_chat_messages: {
        Row: {
          content: string | null
          created_at: string | null
          id: string
          is_read: boolean | null
          media_url: string | null
          message_type: string
          order_id: string
          sender_id: string
          sender_role: string
          storage_path: string | null
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          media_url?: string | null
          message_type?: string
          order_id: string
          sender_id: string
          sender_role: string
          storage_path?: string | null
        }
        Update: {
          content?: string | null
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          media_url?: string | null
          message_type?: string
          order_id?: string
          sender_id?: string
          sender_role?: string
          storage_path?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "order_chat_messages_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      order_financials: {
        Row: {
          company_revenue: number
          created_at: string | null
          environment: string | null
          id: string
          logistics_commission_amount: number | null
          logistics_commission_percentage: number | null
          menu_price: number
          order_id: string
          outlet_id: string | null
          promo_discount_amount: number
          promo_source: string | null
          promo_type: string | null
          revenue_status: string
          rider_commission_amount: number | null
          rider_commission_percentage: number | null
          service_fee_amount: number | null
          vendor_commission_amount: number
          vendor_commission_percentage: number
          vendor_payout: number
        }
        ComputedFields: never
        Insert: {
          company_revenue: number
          created_at?: string | null
          environment?: string | null
          id?: string
          logistics_commission_amount?: number | null
          logistics_commission_percentage?: number | null
          menu_price: number
          order_id: string
          outlet_id?: string | null
          promo_discount_amount?: number
          promo_source?: string | null
          promo_type?: string | null
          revenue_status?: string
          rider_commission_amount?: number | null
          rider_commission_percentage?: number | null
          service_fee_amount?: number | null
          vendor_commission_amount: number
          vendor_commission_percentage: number
          vendor_payout: number
        }
        Update: {
          company_revenue?: number
          created_at?: string | null
          environment?: string | null
          id?: string
          logistics_commission_amount?: number | null
          logistics_commission_percentage?: number | null
          menu_price?: number
          order_id?: string
          outlet_id?: string | null
          promo_discount_amount?: number
          promo_source?: string | null
          promo_type?: string | null
          revenue_status?: string
          rider_commission_amount?: number | null
          rider_commission_percentage?: number | null
          service_fee_amount?: number | null
          vendor_commission_amount?: number
          vendor_commission_percentage?: number
          vendor_payout?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_financials_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_financials_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: false
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
        ]
      }
      order_item_addons: {
        Row: {
          additional_price: number
          addon_group_name: string
          addon_item_name: string
          calories: number | null
          created_at: string
          id: string
          image_url: string | null
          is_refunded: boolean
          order_item_id: string
          refund_amount: number | null
          refund_reference: string | null
          refunded_at: string | null
          substitute_note: string | null
          substituted_at: string | null
          substituted_with: string | null
        }
        ComputedFields: never
        Insert: {
          additional_price?: number
          addon_group_name: string
          addon_item_name: string
          calories?: number | null
          created_at?: string
          id?: string
          image_url?: string | null
          is_refunded?: boolean
          order_item_id: string
          refund_amount?: number | null
          refund_reference?: string | null
          refunded_at?: string | null
          substitute_note?: string | null
          substituted_at?: string | null
          substituted_with?: string | null
        }
        Update: {
          additional_price?: number
          addon_group_name?: string
          addon_item_name?: string
          calories?: number | null
          created_at?: string
          id?: string
          image_url?: string | null
          is_refunded?: boolean
          order_item_id?: string
          refund_amount?: number | null
          refund_reference?: string | null
          refunded_at?: string | null
          substitute_note?: string | null
          substituted_at?: string | null
          substituted_with?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "order_item_addons_order_item_id_fkey"
            columns: ["order_item_id"]
            isOneToOne: false
            referencedRelation: "order_items"
            referencedColumns: ["id"]
          },
        ]
      }
      order_items: {
        Row: {
          calories: number | null
          created_at: string
          delivery_otp: string | null
          delivery_otp_verified_at: string | null
          free_qty: number | null
          id: string
          is_free_meal_item: boolean | null
          is_refunded: boolean
          order_id: string
          original_unit_price: number | null
          package_id: string | null
          portion_label: string | null
          portion_size: number | null
          portion_unit: string | null
          product_id: string | null
          product_name: string
          purchase_unit: string
          quantity: number
          refund_amount: number | null
          refund_reference: string | null
          refunded_at: string | null
          special_instructions: string | null
          substitute_note: string | null
          substitute_refund_amount: number | null
          substituted_at: string | null
          substituted_with: string | null
          total_price: number
          unit_multiplier: number
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          calories?: number | null
          created_at?: string
          delivery_otp?: string | null
          delivery_otp_verified_at?: string | null
          free_qty?: number | null
          id?: string
          is_free_meal_item?: boolean | null
          is_refunded?: boolean
          order_id: string
          original_unit_price?: number | null
          package_id?: string | null
          portion_label?: string | null
          portion_size?: number | null
          portion_unit?: string | null
          product_id?: string | null
          product_name: string
          purchase_unit?: string
          quantity?: number
          refund_amount?: number | null
          refund_reference?: string | null
          refunded_at?: string | null
          special_instructions?: string | null
          substitute_note?: string | null
          substitute_refund_amount?: number | null
          substituted_at?: string | null
          substituted_with?: string | null
          total_price: number
          unit_multiplier?: number
          unit_price: number
        }
        Update: {
          calories?: number | null
          created_at?: string
          delivery_otp?: string | null
          delivery_otp_verified_at?: string | null
          free_qty?: number | null
          id?: string
          is_free_meal_item?: boolean | null
          is_refunded?: boolean
          order_id?: string
          original_unit_price?: number | null
          package_id?: string | null
          portion_label?: string | null
          portion_size?: number | null
          portion_unit?: string | null
          product_id?: string | null
          product_name?: string
          purchase_unit?: string
          quantity?: number
          refund_amount?: number | null
          refund_reference?: string | null
          refunded_at?: string | null
          special_instructions?: string | null
          substitute_note?: string | null
          substitute_refund_amount?: number | null
          substituted_at?: string | null
          substituted_with?: string | null
          total_price?: number
          unit_multiplier?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "order_packages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      order_packages: {
        Row: {
          created_at: string
          id: string
          note: string | null
          order_id: string
          recipient_name: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          note?: string | null
          order_id: string
          recipient_name?: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          id?: string
          note?: string | null
          order_id?: string
          recipient_name?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_packages_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      order_proof_photos: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          order_id: string
          photo_url: string
          storage_path: string
          uploaded_by: string
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string
          id?: string
          order_id: string
          photo_url: string
          storage_path: string
          uploaded_by: string
          vendor_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          order_id?: string
          photo_url?: string
          storage_path?: string
          uploaded_by?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_proof_photos_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_proof_photos_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      order_reassignments: {
        Row: {
          created_at: string
          id: string
          new_rider_id: string
          new_rider_share: number
          order_id: string
          original_rider_id: string
          original_rider_share: number
          reason: string | null
          reassigned_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          new_rider_id: string
          new_rider_share?: number
          order_id: string
          original_rider_id: string
          original_rider_share?: number
          reason?: string | null
          reassigned_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          new_rider_id?: string
          new_rider_share?: number
          order_id?: string
          original_rider_id?: string
          original_rider_share?: number
          reason?: string | null
          reassigned_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_reassignments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          admin_unattended_alerted_at: string | null
          assisted_created_by: string | null
          attended_at: string | null
          attended_by_staff_id: string | null
          cancellation_reason: string | null
          cancelled_at: string | null
          channel: string
          checkout_attempt_key: string | null
          checkout_fingerprint: string | null
          communication_notes: string | null
          confirmation_code: string | null
          created_at: string
          delivered_at: string | null
          delivery_address_id: string | null
          delivery_address_text: string | null
          delivery_distance_km: number | null
          delivery_fee: number | null
          delivery_instructions: string | null
          delivery_latitude: number | null
          delivery_longitude: number | null
          delivery_pricing_meta: Json | null
          delivery_pricing_source: string | null
          delivery_quote_id: string | null
          delivery_type: string | null
          discount: number | null
          duplicate_of_order_id: string | null
          environment: string | null
          estimated_delivery_at: string | null
          estimated_ready_at: string | null
          extra_package_fee: number
          free_meal_promo_id: string | null
          free_meal_value: number | null
          id: string
          integrity_note: string | null
          is_free_meal: boolean | null
          is_preorder: boolean
          menu_subtotal: number | null
          offline_sale_id: string | null
          order_number: string
          outlet_id: string | null
          package_count: number
          packaging_fee: number | null
          payment_method: string | null
          payment_reference: string | null
          payment_status: string | null
          pharmacy_review_status: string
          pos_cashier_id: string | null
          pos_payment_method: string | null
          pos_payment_verification: string | null
          pos_session_id: string | null
          prep_days: number | null
          prep_minutes: number | null
          promo_code: string | null
          receiver_name: string | null
          receiver_phone: string | null
          rider_id: string | null
          service_fee: number | null
          status: Database["public"]["Enums"]["order_status"]
          subtotal: number
          total: number
          total_calories: number | null
          tracking_token: string
          updated_at: string
          user_id: string | null
          vendor_called_at: string | null
          vendor_id: string
          vendor_wa_new_order_alerted_at: string | null
          vendor_wa_unattended_alerted_at: string | null
        }
        ComputedFields: never
        Insert: {
          admin_unattended_alerted_at?: string | null
          assisted_created_by?: string | null
          attended_at?: string | null
          attended_by_staff_id?: string | null
          cancellation_reason?: string | null
          cancelled_at?: string | null
          channel?: string
          checkout_attempt_key?: string | null
          checkout_fingerprint?: string | null
          communication_notes?: string | null
          confirmation_code?: string | null
          created_at?: string
          delivered_at?: string | null
          delivery_address_id?: string | null
          delivery_address_text?: string | null
          delivery_distance_km?: number | null
          delivery_fee?: number | null
          delivery_instructions?: string | null
          delivery_latitude?: number | null
          delivery_longitude?: number | null
          delivery_pricing_meta?: Json | null
          delivery_pricing_source?: string | null
          delivery_quote_id?: string | null
          delivery_type?: string | null
          discount?: number | null
          duplicate_of_order_id?: string | null
          environment?: string | null
          estimated_delivery_at?: string | null
          estimated_ready_at?: string | null
          extra_package_fee?: number
          free_meal_promo_id?: string | null
          free_meal_value?: number | null
          id?: string
          integrity_note?: string | null
          is_free_meal?: boolean | null
          is_preorder?: boolean
          menu_subtotal?: number | null
          offline_sale_id?: string | null
          order_number: string
          outlet_id?: string | null
          package_count?: number
          packaging_fee?: number | null
          payment_method?: string | null
          payment_reference?: string | null
          payment_status?: string | null
          pharmacy_review_status?: string
          pos_cashier_id?: string | null
          pos_payment_method?: string | null
          pos_payment_verification?: string | null
          pos_session_id?: string | null
          prep_days?: number | null
          prep_minutes?: number | null
          promo_code?: string | null
          receiver_name?: string | null
          receiver_phone?: string | null
          rider_id?: string | null
          service_fee?: number | null
          status?: Database["public"]["Enums"]["order_status"]
          subtotal: number
          total: number
          total_calories?: number | null
          tracking_token?: string
          updated_at?: string
          user_id?: string | null
          vendor_called_at?: string | null
          vendor_id: string
          vendor_wa_new_order_alerted_at?: string | null
          vendor_wa_unattended_alerted_at?: string | null
        }
        Update: {
          admin_unattended_alerted_at?: string | null
          assisted_created_by?: string | null
          attended_at?: string | null
          attended_by_staff_id?: string | null
          cancellation_reason?: string | null
          cancelled_at?: string | null
          channel?: string
          checkout_attempt_key?: string | null
          checkout_fingerprint?: string | null
          communication_notes?: string | null
          confirmation_code?: string | null
          created_at?: string
          delivered_at?: string | null
          delivery_address_id?: string | null
          delivery_address_text?: string | null
          delivery_distance_km?: number | null
          delivery_fee?: number | null
          delivery_instructions?: string | null
          delivery_latitude?: number | null
          delivery_longitude?: number | null
          delivery_pricing_meta?: Json | null
          delivery_pricing_source?: string | null
          delivery_quote_id?: string | null
          delivery_type?: string | null
          discount?: number | null
          duplicate_of_order_id?: string | null
          environment?: string | null
          estimated_delivery_at?: string | null
          estimated_ready_at?: string | null
          extra_package_fee?: number
          free_meal_promo_id?: string | null
          free_meal_value?: number | null
          id?: string
          integrity_note?: string | null
          is_free_meal?: boolean | null
          is_preorder?: boolean
          menu_subtotal?: number | null
          offline_sale_id?: string | null
          order_number?: string
          outlet_id?: string | null
          package_count?: number
          packaging_fee?: number | null
          payment_method?: string | null
          payment_reference?: string | null
          payment_status?: string | null
          pharmacy_review_status?: string
          pos_cashier_id?: string | null
          pos_payment_method?: string | null
          pos_payment_verification?: string | null
          pos_session_id?: string | null
          prep_days?: number | null
          prep_minutes?: number | null
          promo_code?: string | null
          receiver_name?: string | null
          receiver_phone?: string | null
          rider_id?: string | null
          service_fee?: number | null
          status?: Database["public"]["Enums"]["order_status"]
          subtotal?: number
          total?: number
          total_calories?: number | null
          tracking_token?: string
          updated_at?: string
          user_id?: string | null
          vendor_called_at?: string | null
          vendor_id?: string
          vendor_wa_new_order_alerted_at?: string | null
          vendor_wa_unattended_alerted_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orders_delivery_address_id_fkey"
            columns: ["delivery_address_id"]
            isOneToOne: false
            referencedRelation: "addresses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_free_meal_promo_id_fkey"
            columns: ["free_meal_promo_id"]
            isOneToOne: false
            referencedRelation: "free_meal_promos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: false
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      outlet_product_overrides: {
        Row: {
          created_at: string
          id: string
          in_store_price: number | null
          is_available: boolean
          outlet_id: string
          product_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          in_store_price?: number | null
          is_available?: boolean
          outlet_id: string
          product_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          in_store_price?: number | null
          is_available?: boolean
          outlet_id?: string
          product_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "outlet_product_overrides_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: false
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "outlet_product_overrides_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      password_reset_otps: {
        Row: {
          created_at: string | null
          email: string
          expires_at: string
          id: string
          otp_code: string
          platform: string
          used: boolean | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email: string
          expires_at: string
          id?: string
          otp_code: string
          platform: string
          used?: boolean | null
        }
        Update: {
          created_at?: string | null
          email?: string
          expires_at?: string
          id?: string
          otp_code?: string
          platform?: string
          used?: boolean | null
        }
        Relationships: []
      }
      payment_hold_resolutions: {
        Row: {
          amount: number
          decision: string
          hold_key: string
          id: string
          metadata: Json | null
          order_id: string | null
          party_id: string
          party_type: string
          reason: string
          resolved_at: string
          resolved_by: string | null
          source: string
          wallet_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          decision: string
          hold_key: string
          id?: string
          metadata?: Json | null
          order_id?: string | null
          party_id: string
          party_type: string
          reason: string
          resolved_at?: string
          resolved_by?: string | null
          source: string
          wallet_id?: string | null
        }
        Update: {
          amount?: number
          decision?: string
          hold_key?: string
          id?: string
          metadata?: Json | null
          order_id?: string | null
          party_id?: string
          party_type?: string
          reason?: string
          resolved_at?: string
          resolved_by?: string | null
          source?: string
          wallet_id?: string | null
        }
        Relationships: []
      }
      payout_pending_releases: {
        Row: {
          amount: number
          category: string
          created_at: string | null
          earned_at: string
          environment: string | null
          id: string
          release_at: string
          released: boolean | null
          released_at: string | null
          transaction_id: string
          updated_at: string | null
          wallet_id: string
          wallet_type: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category: string
          created_at?: string | null
          earned_at?: string
          environment?: string | null
          id?: string
          release_at: string
          released?: boolean | null
          released_at?: string | null
          transaction_id: string
          updated_at?: string | null
          wallet_id: string
          wallet_type: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string | null
          earned_at?: string
          environment?: string | null
          id?: string
          release_at?: string
          released?: boolean | null
          released_at?: string | null
          transaction_id?: string
          updated_at?: string | null
          wallet_id?: string
          wallet_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "payout_pending_releases_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: true
            referencedRelation: "wallet_transactions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payout_pending_releases_wallet_id_fkey"
            columns: ["wallet_id"]
            isOneToOne: false
            referencedRelation: "wallets"
            referencedColumns: ["id"]
          },
        ]
      }
      payout_requests: {
        Row: {
          amount: number
          bank_account_name: string | null
          bank_account_number: string | null
          bank_name: string | null
          charge_bearer: string | null
          created_at: string | null
          environment: string | null
          failure_reason: string | null
          id: string
          idempotency_key: string | null
          net_amount: number | null
          outlet_id: string | null
          payout_option: string | null
          paystack_reference: string | null
          paystack_transfer_code: string | null
          processed_at: string | null
          recipient_id: string | null
          retry_count: number | null
          status: string | null
          transfer_charge: number | null
          updated_at: string | null
          user_id: string
          user_type: string
          wallet_id: string
          withdrawal_reference: string | null
          withdrawal_source: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          bank_account_name?: string | null
          bank_account_number?: string | null
          bank_name?: string | null
          charge_bearer?: string | null
          created_at?: string | null
          environment?: string | null
          failure_reason?: string | null
          id?: string
          idempotency_key?: string | null
          net_amount?: number | null
          outlet_id?: string | null
          payout_option?: string | null
          paystack_reference?: string | null
          paystack_transfer_code?: string | null
          processed_at?: string | null
          recipient_id?: string | null
          retry_count?: number | null
          status?: string | null
          transfer_charge?: number | null
          updated_at?: string | null
          user_id: string
          user_type: string
          wallet_id: string
          withdrawal_reference?: string | null
          withdrawal_source?: string | null
        }
        Update: {
          amount?: number
          bank_account_name?: string | null
          bank_account_number?: string | null
          bank_name?: string | null
          charge_bearer?: string | null
          created_at?: string | null
          environment?: string | null
          failure_reason?: string | null
          id?: string
          idempotency_key?: string | null
          net_amount?: number | null
          outlet_id?: string | null
          payout_option?: string | null
          paystack_reference?: string | null
          paystack_transfer_code?: string | null
          processed_at?: string | null
          recipient_id?: string | null
          retry_count?: number | null
          status?: string | null
          transfer_charge?: number | null
          updated_at?: string | null
          user_id?: string
          user_type?: string
          wallet_id?: string
          withdrawal_reference?: string | null
          withdrawal_source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payout_requests_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: false
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payout_requests_recipient_id_fkey"
            columns: ["recipient_id"]
            isOneToOne: false
            referencedRelation: "paystack_recipients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payout_requests_wallet_id_fkey"
            columns: ["wallet_id"]
            isOneToOne: false
            referencedRelation: "wallets"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_employees: {
        Row: {
          admin_staff_id: string
          bank_account_number: string | null
          bank_code: string | null
          bank_name: string | null
          base_salary: number
          created_at: string
          email: string | null
          full_name: string
          id: string
          is_active: boolean
          paystack_recipient_code: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_staff_id: string
          bank_account_number?: string | null
          bank_code?: string | null
          bank_name?: string | null
          base_salary?: number
          created_at?: string
          email?: string | null
          full_name: string
          id?: string
          is_active?: boolean
          paystack_recipient_code?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          admin_staff_id?: string
          bank_account_number?: string | null
          bank_code?: string | null
          bank_name?: string | null
          base_salary?: number
          created_at?: string
          email?: string | null
          full_name?: string
          id?: string
          is_active?: boolean
          paystack_recipient_code?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payroll_employees_admin_staff_id_fkey"
            columns: ["admin_staff_id"]
            isOneToOne: true
            referencedRelation: "admin_staff"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_items: {
        Row: {
          bank_account_number: string | null
          bank_name: string | null
          base_salary: number
          bonus: number
          bonus_note: string | null
          created_at: string
          deduction_note: string | null
          deductions: number
          employee_name: string
          failure_reason: string | null
          id: string
          net_pay: number
          payroll_employee_id: string
          payroll_run_id: string
          paystack_reference: string | null
          paystack_transfer_code: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bank_account_number?: string | null
          bank_name?: string | null
          base_salary?: number
          bonus?: number
          bonus_note?: string | null
          created_at?: string
          deduction_note?: string | null
          deductions?: number
          employee_name: string
          failure_reason?: string | null
          id?: string
          net_pay?: number
          payroll_employee_id: string
          payroll_run_id: string
          paystack_reference?: string | null
          paystack_transfer_code?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          bank_account_number?: string | null
          bank_name?: string | null
          base_salary?: number
          bonus?: number
          bonus_note?: string | null
          created_at?: string
          deduction_note?: string | null
          deductions?: number
          employee_name?: string
          failure_reason?: string | null
          id?: string
          net_pay?: number
          payroll_employee_id?: string
          payroll_run_id?: string
          paystack_reference?: string | null
          paystack_transfer_code?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payroll_items_payroll_employee_id_fkey"
            columns: ["payroll_employee_id"]
            isOneToOne: false
            referencedRelation: "payroll_employees"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payroll_items_payroll_run_id_fkey"
            columns: ["payroll_run_id"]
            isOneToOne: false
            referencedRelation: "payroll_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      payroll_runs: {
        Row: {
          created_at: string
          created_by: string
          environment: string | null
          failed_count: number
          id: string
          notes: string | null
          pay_period_end: string
          pay_period_start: string
          processed_at: string | null
          processed_count: number
          status: string
          title: string
          total_deductions: number
          total_employees: number
          total_gross: number
          total_net: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          environment?: string | null
          failed_count?: number
          id?: string
          notes?: string | null
          pay_period_end: string
          pay_period_start: string
          processed_at?: string | null
          processed_count?: number
          status?: string
          title: string
          total_deductions?: number
          total_employees?: number
          total_gross?: number
          total_net?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          environment?: string | null
          failed_count?: number
          id?: string
          notes?: string | null
          pay_period_end?: string
          pay_period_start?: string
          processed_at?: string | null
          processed_count?: number
          status?: string
          title?: string
          total_deductions?: number
          total_employees?: number
          total_gross?: number
          total_net?: number
          updated_at?: string
        }
        Relationships: []
      }
      paystack_recipients: {
        Row: {
          account_name: string
          account_number: string
          bank_code: string
          created_at: string | null
          created_in_environment: string | null
          id: string
          is_default: boolean | null
          is_verified: boolean | null
          recipient_code: string
          updated_at: string | null
          user_id: string
          wallet_id: string | null
        }
        ComputedFields: never
        Insert: {
          account_name: string
          account_number: string
          bank_code: string
          created_at?: string | null
          created_in_environment?: string | null
          id?: string
          is_default?: boolean | null
          is_verified?: boolean | null
          recipient_code: string
          updated_at?: string | null
          user_id: string
          wallet_id?: string | null
        }
        Update: {
          account_name?: string
          account_number?: string
          bank_code?: string
          created_at?: string | null
          created_in_environment?: string | null
          id?: string
          is_default?: boolean | null
          is_verified?: boolean | null
          recipient_code?: string
          updated_at?: string | null
          user_id?: string
          wallet_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "paystack_recipients_wallet_id_fkey"
            columns: ["wallet_id"]
            isOneToOne: false
            referencedRelation: "wallets"
            referencedColumns: ["id"]
          },
        ]
      }
      paystack_webhook_events: {
        Row: {
          attempt_count: number
          created_at: string
          currency: string | null
          dedupe_key: string
          environment: string
          event_type: string
          expected_amount: number | null
          funding_user_id: string | null
          id: string
          last_attempt_at: string
          order_id: string | null
          order_number: string | null
          paystack_event_id: string | null
          processed_at: string | null
          processing_state: string
          purpose: string
          reason_code: string | null
          received_amount: number | null
          received_at: string
          reference_full: string | null
          reference_masked: string | null
          signature_valid: boolean
          updated_at: string
          wallet_transaction_id: string | null
        }
        ComputedFields: never
        Insert: {
          attempt_count?: number
          created_at?: string
          currency?: string | null
          dedupe_key: string
          environment?: string
          event_type: string
          expected_amount?: number | null
          funding_user_id?: string | null
          id?: string
          last_attempt_at?: string
          order_id?: string | null
          order_number?: string | null
          paystack_event_id?: string | null
          processed_at?: string | null
          processing_state?: string
          purpose?: string
          reason_code?: string | null
          received_amount?: number | null
          received_at?: string
          reference_full?: string | null
          reference_masked?: string | null
          signature_valid?: boolean
          updated_at?: string
          wallet_transaction_id?: string | null
        }
        Update: {
          attempt_count?: number
          created_at?: string
          currency?: string | null
          dedupe_key?: string
          environment?: string
          event_type?: string
          expected_amount?: number | null
          funding_user_id?: string | null
          id?: string
          last_attempt_at?: string
          order_id?: string | null
          order_number?: string | null
          paystack_event_id?: string | null
          processed_at?: string | null
          processing_state?: string
          purpose?: string
          reason_code?: string | null
          received_amount?: number | null
          received_at?: string
          reference_full?: string | null
          reference_masked?: string | null
          signature_valid?: boolean
          updated_at?: string
          wallet_transaction_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "paystack_webhook_events_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      phone_verification_otps: {
        Row: {
          attempts: number
          channel: string
          code_hash: string
          created_at: string
          expires_at: string
          id: string
          phone: string
          purpose: string
          user_id: string | null
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          channel?: string
          code_hash: string
          created_at?: string
          expires_at: string
          id?: string
          phone: string
          purpose?: string
          user_id?: string | null
          verified_at?: string | null
        }
        Update: {
          attempts?: number
          channel?: string
          code_hash?: string
          created_at?: string
          expires_at?: string
          id?: string
          phone?: string
          purpose?: string
          user_id?: string | null
          verified_at?: string | null
        }
        Relationships: []
      }
      platform_promotions: {
        Row: {
          created_at: string | null
          description: string | null
          discount_percentage: number
          id: string
          is_active: boolean | null
          name: string
          promo_type: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          discount_percentage?: number
          id?: string
          is_active?: boolean | null
          name: string
          promo_type: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          discount_percentage?: number
          id?: string
          is_active?: boolean | null
          name?: string
          promo_type?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      platform_settings: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          key: string
          updated_at: string | null
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          key: string
          updated_at?: string | null
          value: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          key?: string
          updated_at?: string | null
          value?: string
        }
        Relationships: []
      }
      platform_settings_audit: {
        Row: {
          action: string
          changed_at: string
          changed_by: string | null
          id: string
          new_value: string
          old_value: string | null
          setting_key: string
        }
        ComputedFields: never
        Insert: {
          action: string
          changed_at?: string
          changed_by?: string | null
          id?: string
          new_value: string
          old_value?: string | null
          setting_key: string
        }
        Update: {
          action?: string
          changed_at?: string
          changed_by?: string | null
          id?: string
          new_value?: string
          old_value?: string | null
          setting_key?: string
        }
        Relationships: []
      }
      platform_wallet: {
        Row: {
          balance: number | null
          created_at: string | null
          currency: string | null
          id: string
          test_balance: number | null
          total_earned: number | null
          total_paid_out: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          balance?: number | null
          created_at?: string | null
          currency?: string | null
          id?: string
          test_balance?: number | null
          total_earned?: number | null
          total_paid_out?: number | null
          updated_at?: string | null
        }
        Update: {
          balance?: number | null
          created_at?: string | null
          currency?: string | null
          id?: string
          test_balance?: number | null
          total_earned?: number | null
          total_paid_out?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      pos_devices: {
        Row: {
          created_at: string
          created_by: string | null
          device_id: string | null
          device_name: string
          id: string
          is_default: boolean
          outlet_id: string | null
          paper_width_mm: number
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          device_id?: string | null
          device_name: string
          id?: string
          is_default?: boolean
          outlet_id?: string | null
          paper_width_mm?: number
          vendor_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          device_id?: string | null
          device_name?: string
          id?: string
          is_default?: boolean
          outlet_id?: string | null
          paper_width_mm?: number
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pos_devices_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: false
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_devices_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      pos_sessions: {
        Row: {
          card_sales: number
          cash_difference: number | null
          cash_sales: number
          cashier_id: string
          cashier_name: string | null
          closed_at: string | null
          closing_cash: number | null
          created_at: string
          expected_cash: number | null
          id: string
          local_session_id: string | null
          notes: string | null
          opened_at: string
          opening_cash: number
          outlet_id: string | null
          status: string
          total_orders: number
          total_sales: number
          transfer_sales: number
          updated_at: string
          vendor_id: string
          wallet_sales: number
        }
        ComputedFields: never
        Insert: {
          card_sales?: number
          cash_difference?: number | null
          cash_sales?: number
          cashier_id: string
          cashier_name?: string | null
          closed_at?: string | null
          closing_cash?: number | null
          created_at?: string
          expected_cash?: number | null
          id?: string
          local_session_id?: string | null
          notes?: string | null
          opened_at?: string
          opening_cash?: number
          outlet_id?: string | null
          status?: string
          total_orders?: number
          total_sales?: number
          transfer_sales?: number
          updated_at?: string
          vendor_id: string
          wallet_sales?: number
        }
        Update: {
          card_sales?: number
          cash_difference?: number | null
          cash_sales?: number
          cashier_id?: string
          cashier_name?: string | null
          closed_at?: string | null
          closing_cash?: number | null
          created_at?: string
          expected_cash?: number | null
          id?: string
          local_session_id?: string | null
          notes?: string | null
          opened_at?: string
          opening_cash?: number
          outlet_id?: string | null
          status?: string
          total_orders?: number
          total_sales?: number
          transfer_sales?: number
          updated_at?: string
          vendor_id?: string
          wallet_sales?: number
        }
        Relationships: [
          {
            foreignKeyName: "pos_sessions_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: false
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pos_sessions_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      pos_wallet_auth_codes: {
        Row: {
          code: string
          created_at: string
          expires_at: string
          id: string
          used_at: string | null
          used_by_vendor_id: string | null
          used_for_order_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          expires_at: string
          id?: string
          used_at?: string | null
          used_by_vendor_id?: string | null
          used_for_order_id?: string | null
          user_id: string
        }
        Update: {
          code?: string
          created_at?: string
          expires_at?: string
          id?: string
          used_at?: string | null
          used_by_vendor_id?: string | null
          used_for_order_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      prescription_orders: {
        Row: {
          afternoon_dose: number | null
          approval_status: string
          approved_at: string | null
          approved_by: string | null
          created_at: string
          doctor_instructions: string | null
          doctor_name: string | null
          dosage_duration_days: number
          dosage_frequency: string
          dose_unit: string
          emergency_reason: string | null
          hospital_name: string | null
          id: string
          is_emergency: boolean
          is_prescription: boolean
          morning_dose: number | null
          night_dose: number | null
          order_id: string
          pharmacist_dosage_instructions: string | null
          pharmacist_instructions: string | null
          pharmacist_note: string | null
          pharmacist_suggested_drug: string | null
          prescription_image_url: string | null
          prescription_type: string
          product_id: string
          quantity_per_dose: number
          rejection_reason: string | null
          requires_approval: boolean
          symptoms: string | null
          total_quantity: number
          updated_at: string
          user_id: string
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          afternoon_dose?: number | null
          approval_status?: string
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          doctor_instructions?: string | null
          doctor_name?: string | null
          dosage_duration_days?: number
          dosage_frequency?: string
          dose_unit?: string
          emergency_reason?: string | null
          hospital_name?: string | null
          id?: string
          is_emergency?: boolean
          is_prescription?: boolean
          morning_dose?: number | null
          night_dose?: number | null
          order_id: string
          pharmacist_dosage_instructions?: string | null
          pharmacist_instructions?: string | null
          pharmacist_note?: string | null
          pharmacist_suggested_drug?: string | null
          prescription_image_url?: string | null
          prescription_type?: string
          product_id: string
          quantity_per_dose?: number
          rejection_reason?: string | null
          requires_approval?: boolean
          symptoms?: string | null
          total_quantity?: number
          updated_at?: string
          user_id: string
          vendor_id: string
        }
        Update: {
          afternoon_dose?: number | null
          approval_status?: string
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          doctor_instructions?: string | null
          doctor_name?: string | null
          dosage_duration_days?: number
          dosage_frequency?: string
          dose_unit?: string
          emergency_reason?: string | null
          hospital_name?: string | null
          id?: string
          is_emergency?: boolean
          is_prescription?: boolean
          morning_dose?: number | null
          night_dose?: number | null
          order_id?: string
          pharmacist_dosage_instructions?: string | null
          pharmacist_instructions?: string | null
          pharmacist_note?: string | null
          pharmacist_suggested_drug?: string | null
          prescription_image_url?: string | null
          prescription_type?: string
          product_id?: string
          quantity_per_dose?: number
          rejection_reason?: string | null
          requires_approval?: boolean
          symptoms?: string | null
          total_quantity?: number
          updated_at?: string
          user_id?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prescription_orders_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prescription_orders_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prescription_orders_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      prescriptions: {
        Row: {
          created_at: string
          id: string
          image_url: string
          notes: string | null
          order_id: string | null
          reviewed_at: string | null
          status: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          image_url: string
          notes?: string | null
          order_id?: string | null
          reviewed_at?: string | null
          status?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          image_url?: string
          notes?: string | null
          order_id?: string | null
          reviewed_at?: string | null
          status?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prescriptions_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      product_addon_groups: {
        Row: {
          addon_group_id: string
          created_at: string
          id: string
          product_id: string
        }
        ComputedFields: never
        Insert: {
          addon_group_id: string
          created_at?: string
          id?: string
          product_id: string
        }
        Update: {
          addon_group_id?: string
          created_at?: string
          id?: string
          product_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_addon_groups_addon_group_id_fkey"
            columns: ["addon_group_id"]
            isOneToOne: false
            referencedRelation: "addon_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_addon_groups_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_categories: {
        Row: {
          created_at: string
          id: string
          name: string
          outlet_id: string | null
          sort_order: number | null
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          outlet_id?: string | null
          sort_order?: number | null
          vendor_id: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          outlet_id?: string | null
          sort_order?: number | null
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_categories_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: false
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_categories_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      product_portions: {
        Row: {
          calorie_multiplier: number | null
          created_at: string
          id: string
          is_available: boolean
          label: string
          portion_size: number
          price: number
          product_id: string
          sort_order: number
          unit: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          calorie_multiplier?: number | null
          created_at?: string
          id?: string
          is_available?: boolean
          label: string
          portion_size?: number
          price: number
          product_id: string
          sort_order?: number
          unit?: string
          updated_at?: string
        }
        Update: {
          calorie_multiplier?: number | null
          created_at?: string
          id?: string
          is_available?: boolean
          label?: string
          portion_size?: number
          price?: number
          product_id?: string
          sort_order?: number
          unit?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_portions_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_recommended_addons: {
        Row: {
          addon_item_id: string | null
          created_at: string
          id: string
          is_active: boolean
          label: string | null
          product_id: string
          reason: string | null
          recommended_product_id: string | null
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          addon_item_id?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          label?: string | null
          product_id: string
          reason?: string | null
          recommended_product_id?: string | null
          sort_order?: number
        }
        Update: {
          addon_item_id?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          label?: string | null
          product_id?: string
          reason?: string | null
          recommended_product_id?: string | null
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "product_recommended_addons_addon_item_id_fkey"
            columns: ["addon_item_id"]
            isOneToOne: false
            referencedRelation: "addon_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_recommended_addons_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_recommended_addons_recommended_product_id_fkey"
            columns: ["recommended_product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          allows_break_pack: boolean | null
          allows_fractional_qty: boolean
          allows_sachet: boolean
          base_portion_size: number | null
          calorie_classes: Database["public"]["Enums"]["calorie_class"][] | null
          calories: number | null
          carbs_grams: number | null
          category_id: string | null
          created_at: string
          cuisine_category_id: string | null
          default_dosage_duration_days: number | null
          default_dosage_frequency: string | null
          default_quantity_per_dose: number | null
          description: string | null
          discount_price: number | null
          dosage_form: string | null
          drug_database_id: string | null
          fats_grams: number | null
          fiber_grams: number | null
          fulfillment_type: string
          id: string
          image_url: string | null
          in_store_price: number | null
          is_available: boolean | null
          is_hidden: boolean
          low_stock_threshold: number | null
          max_order_qty: number | null
          meal_type: string
          medicine_classification: string
          min_order_qty: number
          min_purchase_age: number | null
          name: string
          nutrient_tags: string[] | null
          nutrition_source: string | null
          outlet_id: string | null
          pack_unit_label: string | null
          pharmacist_dosage_instructions: string | null
          portion_unit: string | null
          preorder_cutoff_time: string | null
          preorder_lead_days: number | null
          preorder_lead_minutes: number | null
          preorder_min_qty: number | null
          preorder_weekdays: number[] | null
          prep_time_minutes: number | null
          price: number
          protein_grams: number | null
          qty_step: number
          requires_prescription: boolean | null
          sachet_price: number | null
          sachet_unit_label: string | null
          sachets_per_pack: number | null
          sale_unit: string | null
          sale_unit_label: string | null
          serving_size_grams: number | null
          serving_unit: string | null
          stock_quantity: number | null
          target_age_group: string | null
          track_stock: boolean | null
          units_per_pack: number | null
          updated_at: string
          vendor_id: string
          whatsapp_orderable: boolean
        }
        ComputedFields: never
        Insert: {
          allows_break_pack?: boolean | null
          allows_fractional_qty?: boolean
          allows_sachet?: boolean
          base_portion_size?: number | null
          calorie_classes?:
            | Database["public"]["Enums"]["calorie_class"][]
            | null
          calories?: number | null
          carbs_grams?: number | null
          category_id?: string | null
          created_at?: string
          cuisine_category_id?: string | null
          default_dosage_duration_days?: number | null
          default_dosage_frequency?: string | null
          default_quantity_per_dose?: number | null
          description?: string | null
          discount_price?: number | null
          dosage_form?: string | null
          drug_database_id?: string | null
          fats_grams?: number | null
          fiber_grams?: number | null
          fulfillment_type?: string
          id?: string
          image_url?: string | null
          in_store_price?: number | null
          is_available?: boolean | null
          is_hidden?: boolean
          low_stock_threshold?: number | null
          max_order_qty?: number | null
          meal_type?: string
          medicine_classification?: string
          min_order_qty?: number
          min_purchase_age?: number | null
          name: string
          nutrient_tags?: string[] | null
          nutrition_source?: string | null
          outlet_id?: string | null
          pack_unit_label?: string | null
          pharmacist_dosage_instructions?: string | null
          portion_unit?: string | null
          preorder_cutoff_time?: string | null
          preorder_lead_days?: number | null
          preorder_lead_minutes?: number | null
          preorder_min_qty?: number | null
          preorder_weekdays?: number[] | null
          prep_time_minutes?: number | null
          price: number
          protein_grams?: number | null
          qty_step?: number
          requires_prescription?: boolean | null
          sachet_price?: number | null
          sachet_unit_label?: string | null
          sachets_per_pack?: number | null
          sale_unit?: string | null
          sale_unit_label?: string | null
          serving_size_grams?: number | null
          serving_unit?: string | null
          stock_quantity?: number | null
          target_age_group?: string | null
          track_stock?: boolean | null
          units_per_pack?: number | null
          updated_at?: string
          vendor_id: string
          whatsapp_orderable?: boolean
        }
        Update: {
          allows_break_pack?: boolean | null
          allows_fractional_qty?: boolean
          allows_sachet?: boolean
          base_portion_size?: number | null
          calorie_classes?:
            | Database["public"]["Enums"]["calorie_class"][]
            | null
          calories?: number | null
          carbs_grams?: number | null
          category_id?: string | null
          created_at?: string
          cuisine_category_id?: string | null
          default_dosage_duration_days?: number | null
          default_dosage_frequency?: string | null
          default_quantity_per_dose?: number | null
          description?: string | null
          discount_price?: number | null
          dosage_form?: string | null
          drug_database_id?: string | null
          fats_grams?: number | null
          fiber_grams?: number | null
          fulfillment_type?: string
          id?: string
          image_url?: string | null
          in_store_price?: number | null
          is_available?: boolean | null
          is_hidden?: boolean
          low_stock_threshold?: number | null
          max_order_qty?: number | null
          meal_type?: string
          medicine_classification?: string
          min_order_qty?: number
          min_purchase_age?: number | null
          name?: string
          nutrient_tags?: string[] | null
          nutrition_source?: string | null
          outlet_id?: string | null
          pack_unit_label?: string | null
          pharmacist_dosage_instructions?: string | null
          portion_unit?: string | null
          preorder_cutoff_time?: string | null
          preorder_lead_days?: number | null
          preorder_lead_minutes?: number | null
          preorder_min_qty?: number | null
          preorder_weekdays?: number[] | null
          prep_time_minutes?: number | null
          price?: number
          protein_grams?: number | null
          qty_step?: number
          requires_prescription?: boolean | null
          sachet_price?: number | null
          sachet_unit_label?: string | null
          sachets_per_pack?: number | null
          sale_unit?: string | null
          sale_unit_label?: string | null
          serving_size_grams?: number | null
          serving_unit?: string | null
          stock_quantity?: number | null
          target_age_group?: string | null
          track_stock?: boolean | null
          units_per_pack?: number | null
          updated_at?: string
          vendor_id?: string
          whatsapp_orderable?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "product_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_cuisine_category_id_fkey"
            columns: ["cuisine_category_id"]
            isOneToOne: false
            referencedRelation: "cuisine_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_drug_database_id_fkey"
            columns: ["drug_database_id"]
            isOneToOne: false
            referencedRelation: "drug_database"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: false
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          activity_level: string | null
          age: number | null
          avatar_url: string | null
          created_at: string
          daily_calorie_target: number | null
          daily_carbs_target_grams: number | null
          daily_fat_target_grams: number | null
          daily_protein_target_grams: number | null
          full_name: string | null
          gender: string | null
          health_goal: string | null
          height_cm: number | null
          id: string
          phone: string | null
          phone_verification_method: string | null
          phone_verified: boolean
          phone_verified_at: string | null
          referral_code: string | null
          referred_by: string | null
          updated_at: string
          user_id: string
          weekly_goal_kg: number | null
          weight_kg: number | null
        }
        ComputedFields: never
        Insert: {
          activity_level?: string | null
          age?: number | null
          avatar_url?: string | null
          created_at?: string
          daily_calorie_target?: number | null
          daily_carbs_target_grams?: number | null
          daily_fat_target_grams?: number | null
          daily_protein_target_grams?: number | null
          full_name?: string | null
          gender?: string | null
          health_goal?: string | null
          height_cm?: number | null
          id?: string
          phone?: string | null
          phone_verification_method?: string | null
          phone_verified?: boolean
          phone_verified_at?: string | null
          referral_code?: string | null
          referred_by?: string | null
          updated_at?: string
          user_id: string
          weekly_goal_kg?: number | null
          weight_kg?: number | null
        }
        Update: {
          activity_level?: string | null
          age?: number | null
          avatar_url?: string | null
          created_at?: string
          daily_calorie_target?: number | null
          daily_carbs_target_grams?: number | null
          daily_fat_target_grams?: number | null
          daily_protein_target_grams?: number | null
          full_name?: string | null
          gender?: string | null
          health_goal?: string | null
          height_cm?: number | null
          id?: string
          phone?: string | null
          phone_verification_method?: string | null
          phone_verified?: boolean
          phone_verified_at?: string | null
          referral_code?: string | null
          referred_by?: string | null
          updated_at?: string
          user_id?: string
          weekly_goal_kg?: number | null
          weight_kg?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_referred_by_fkey"
            columns: ["referred_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      promo_codes: {
        Row: {
          code: string
          created_at: string
          description: string | null
          discount_type: string
          discount_value: number
          id: string
          is_active: boolean | null
          max_discount: number | null
          min_order_amount: number | null
          outlet_id: string | null
          per_user_limit: number | null
          per_user_reset_period: string
          scope: string | null
          usage_limit: number | null
          used_count: number | null
          valid_from: string | null
          valid_until: string | null
          vendor_id: string | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          description?: string | null
          discount_type: string
          discount_value: number
          id?: string
          is_active?: boolean | null
          max_discount?: number | null
          min_order_amount?: number | null
          outlet_id?: string | null
          per_user_limit?: number | null
          per_user_reset_period?: string
          scope?: string | null
          usage_limit?: number | null
          used_count?: number | null
          valid_from?: string | null
          valid_until?: string | null
          vendor_id?: string | null
        }
        Update: {
          code?: string
          created_at?: string
          description?: string | null
          discount_type?: string
          discount_value?: number
          id?: string
          is_active?: boolean | null
          max_discount?: number | null
          min_order_amount?: number | null
          outlet_id?: string | null
          per_user_limit?: number | null
          per_user_reset_period?: string
          scope?: string | null
          usage_limit?: number | null
          used_count?: number | null
          valid_from?: string | null
          valid_until?: string | null
          vendor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "promo_codes_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: false
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "promo_codes_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      promo_usage: {
        Row: {
          created_at: string | null
          id: string
          promo_id: string
          updated_at: string | null
          used_count: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          promo_id: string
          updated_at?: string | null
          used_count?: number | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          promo_id?: string
          updated_at?: string | null
          used_count?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "promo_usage_promo_id_fkey"
            columns: ["promo_id"]
            isOneToOne: false
            referencedRelation: "promo_codes"
            referencedColumns: ["id"]
          },
        ]
      }
      promo_usage_log: {
        Row: {
          created_at: string | null
          discount_amount: number
          discount_percentage: number
          environment: string | null
          id: string
          order_id: string | null
          platform_cost: number
          promo_source: string
          promo_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          discount_amount: number
          discount_percentage: number
          environment?: string | null
          id?: string
          order_id?: string | null
          platform_cost: number
          promo_source: string
          promo_type: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          discount_amount?: number
          discount_percentage?: number
          environment?: string | null
          id?: string
          order_id?: string | null
          platform_cost?: number
          promo_source?: string
          promo_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "promo_usage_log_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          endpoint: string
          fcm_token: string | null
          id: string
          p256dh: string
          subscription_type: string
          updated_at: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          fcm_token?: string | null
          id?: string
          p256dh: string
          subscription_type?: string
          updated_at?: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          fcm_token?: string | null
          id?: string
          p256dh?: string
          subscription_type?: string
          updated_at?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      referrals: {
        Row: {
          completed_at: string | null
          created_at: string
          expires_at: string | null
          id: string
          ip_address: string | null
          referred_bonus: number
          referred_credited: boolean
          referred_id: string
          referrer_bonus: number
          referrer_credited: boolean
          referrer_id: string
          status: string
          trigger_order_id: string | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          ip_address?: string | null
          referred_bonus?: number
          referred_credited?: boolean
          referred_id: string
          referrer_bonus?: number
          referrer_credited?: boolean
          referrer_id: string
          status?: string
          trigger_order_id?: string | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          ip_address?: string | null
          referred_bonus?: number
          referred_credited?: boolean
          referred_id?: string
          referrer_bonus?: number
          referrer_credited?: boolean
          referrer_id?: string
          status?: string
          trigger_order_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "referrals_referred_id_fkey"
            columns: ["referred_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referrals_referrer_id_fkey"
            columns: ["referrer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referrals_trigger_order_id_fkey"
            columns: ["trigger_order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      reviews: {
        Row: {
          comment: string | null
          created_at: string
          id: string
          order_id: string
          outlet_id: string | null
          rider_id: string | null
          rider_rating: number | null
          user_id: string
          vendor_id: string
          vendor_rating: number | null
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          id?: string
          order_id: string
          outlet_id?: string | null
          rider_id?: string | null
          rider_rating?: number | null
          user_id: string
          vendor_id: string
          vendor_rating?: number | null
        }
        Update: {
          comment?: string | null
          created_at?: string
          id?: string
          order_id?: string
          outlet_id?: string | null
          rider_id?: string | null
          rider_rating?: number | null
          user_id?: string
          vendor_id?: string
          vendor_rating?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "reviews_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: false
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      rider_distance_logs: {
        Row: {
          created_at: string
          distance_km: number
          environment: string
          id: string
          log_date: string
          order_id: string | null
          rider_user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          distance_km?: number
          environment?: string
          id?: string
          log_date?: string
          order_id?: string | null
          rider_user_id: string
        }
        Update: {
          created_at?: string
          distance_km?: number
          environment?: string
          id?: string
          log_date?: string
          order_id?: string | null
          rider_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "rider_distance_logs_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      rider_live_locations: {
        Row: {
          accuracy_m: number | null
          captured_at: string
          environment: string
          heading: number | null
          lat: number
          lng: number
          order_id: string
          received_at: string
          rider_user_id: string
          session_started_at: string
          speed_mps: number | null
        }
        ComputedFields: never
        Insert: {
          accuracy_m?: number | null
          captured_at: string
          environment?: string
          heading?: number | null
          lat: number
          lng: number
          order_id: string
          received_at?: string
          rider_user_id: string
          session_started_at?: string
          speed_mps?: number | null
        }
        Update: {
          accuracy_m?: number | null
          captured_at?: string
          environment?: string
          heading?: number | null
          lat?: number
          lng?: number
          order_id?: string
          received_at?: string
          rider_user_id?: string
          session_started_at?: string
          speed_mps?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "rider_live_locations_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      rider_payout_details: {
        Row: {
          created_at: string
          delivery_fee: number
          distance_bonus: number
          distance_km: number
          environment: string | null
          final_rider_pay: number
          id: string
          order_id: string
          platform_fee: number
          raw_rider_pay: number
          rider_user_id: string
          subsidy_amount: number
          time_period: string | null
          time_surge_bonus: number
          total_surge_bonus: number
          weather_condition: string | null
          weather_surge_bonus: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delivery_fee?: number
          distance_bonus?: number
          distance_km?: number
          environment?: string | null
          final_rider_pay?: number
          id?: string
          order_id: string
          platform_fee?: number
          raw_rider_pay?: number
          rider_user_id: string
          subsidy_amount?: number
          time_period?: string | null
          time_surge_bonus?: number
          total_surge_bonus?: number
          weather_condition?: string | null
          weather_surge_bonus?: number
        }
        Update: {
          created_at?: string
          delivery_fee?: number
          distance_bonus?: number
          distance_km?: number
          environment?: string | null
          final_rider_pay?: number
          id?: string
          order_id?: string
          platform_fee?: number
          raw_rider_pay?: number
          rider_user_id?: string
          subsidy_amount?: number
          time_period?: string | null
          time_surge_bonus?: number
          total_surge_bonus?: number
          weather_condition?: string | null
          weather_surge_bonus?: number
        }
        Relationships: [
          {
            foreignKeyName: "rider_payout_details_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      rider_payout_preferences: {
        Row: {
          bank_account_name: string | null
          bank_account_number: string | null
          bank_name: string | null
          created_at: string
          effective_from: string
          id: string
          last_changed_at: string
          last_payout_cycle: string | null
          next_run_at: string | null
          payout_option: string
          pending_option: string | null
          rider_user_id: string
          updated_at: string
          wallet_id: string | null
        }
        ComputedFields: never
        Insert: {
          bank_account_name?: string | null
          bank_account_number?: string | null
          bank_name?: string | null
          created_at?: string
          effective_from?: string
          id?: string
          last_changed_at?: string
          last_payout_cycle?: string | null
          next_run_at?: string | null
          payout_option?: string
          pending_option?: string | null
          rider_user_id: string
          updated_at?: string
          wallet_id?: string | null
        }
        Update: {
          bank_account_name?: string | null
          bank_account_number?: string | null
          bank_name?: string | null
          created_at?: string
          effective_from?: string
          id?: string
          last_changed_at?: string
          last_payout_cycle?: string | null
          next_run_at?: string | null
          payout_option?: string
          pending_option?: string | null
          rider_user_id?: string
          updated_at?: string
          wallet_id?: string | null
        }
        Relationships: []
      }
      rider_payout_settings: {
        Row: {
          description: string | null
          is_placeholder: boolean
          key: string
          updated_at: string
          updated_by: string | null
          value: string
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          is_placeholder?: boolean
          key: string
          updated_at?: string
          updated_by?: string | null
          value: string
        }
        Update: {
          description?: string | null
          is_placeholder?: boolean
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: string
        }
        Relationships: []
      }
      rider_profiles: {
        Row: {
          affiliated_vendor_id: string | null
          created_at: string
          current_latitude: number | null
          current_longitude: number | null
          delivery_company_id: string | null
          email: string | null
          id: string
          id_document_url: string | null
          is_email_verified: boolean | null
          is_online: boolean | null
          is_test_rider: boolean | null
          is_verified: boolean | null
          nin_number: string | null
          nin_submitted_at: string | null
          nin_verified: boolean | null
          preferred_city: string | null
          preferred_latitude: number | null
          preferred_longitude: number | null
          preferred_state: string | null
          rating: number | null
          total_deliveries: number | null
          updated_at: string
          user_id: string
          vehicle_plate: string | null
          vehicle_type: string | null
          verified_at: string | null
          verified_by: string | null
          work_radius_km: number | null
        }
        ComputedFields: never
        Insert: {
          affiliated_vendor_id?: string | null
          created_at?: string
          current_latitude?: number | null
          current_longitude?: number | null
          delivery_company_id?: string | null
          email?: string | null
          id?: string
          id_document_url?: string | null
          is_email_verified?: boolean | null
          is_online?: boolean | null
          is_test_rider?: boolean | null
          is_verified?: boolean | null
          nin_number?: string | null
          nin_submitted_at?: string | null
          nin_verified?: boolean | null
          preferred_city?: string | null
          preferred_latitude?: number | null
          preferred_longitude?: number | null
          preferred_state?: string | null
          rating?: number | null
          total_deliveries?: number | null
          updated_at?: string
          user_id: string
          vehicle_plate?: string | null
          vehicle_type?: string | null
          verified_at?: string | null
          verified_by?: string | null
          work_radius_km?: number | null
        }
        Update: {
          affiliated_vendor_id?: string | null
          created_at?: string
          current_latitude?: number | null
          current_longitude?: number | null
          delivery_company_id?: string | null
          email?: string | null
          id?: string
          id_document_url?: string | null
          is_email_verified?: boolean | null
          is_online?: boolean | null
          is_test_rider?: boolean | null
          is_verified?: boolean | null
          nin_number?: string | null
          nin_submitted_at?: string | null
          nin_verified?: boolean | null
          preferred_city?: string | null
          preferred_latitude?: number | null
          preferred_longitude?: number | null
          preferred_state?: string | null
          rating?: number | null
          total_deliveries?: number | null
          updated_at?: string
          user_id?: string
          vehicle_plate?: string | null
          vehicle_type?: string | null
          verified_at?: string | null
          verified_by?: string | null
          work_radius_km?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "rider_profiles_affiliated_vendor_id_fkey"
            columns: ["affiliated_vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rider_profiles_delivery_company_id_fkey"
            columns: ["delivery_company_id"]
            isOneToOne: false
            referencedRelation: "delivery_companies"
            referencedColumns: ["id"]
          },
        ]
      }
      rider_tracking_daily_metrics: {
        Row: {
          accepted: number
          day: string
          environment: string
          rejected_daily_cap: number
          rejected_disabled: number
          rejected_implausible: number
          rejected_invalid: number
          rejected_not_active: number
          rejected_rate_limited: number
          rejected_unauthorized: number
          route_refreshes: number
          sessions_started: number
        }
        ComputedFields: never
        Insert: {
          accepted?: number
          day: string
          environment: string
          rejected_daily_cap?: number
          rejected_disabled?: number
          rejected_implausible?: number
          rejected_invalid?: number
          rejected_not_active?: number
          rejected_rate_limited?: number
          rejected_unauthorized?: number
          route_refreshes?: number
          sessions_started?: number
        }
        Update: {
          accepted?: number
          day?: string
          environment?: string
          rejected_daily_cap?: number
          rejected_disabled?: number
          rejected_implausible?: number
          rejected_invalid?: number
          rejected_not_active?: number
          rejected_rate_limited?: number
          rejected_unauthorized?: number
          route_refreshes?: number
          sessions_started?: number
        }
        Relationships: []
      }
      rider_tracking_tokens: {
        Row: {
          created_at: string
          environment: string
          expires_at: string
          id: string
          last_used_at: string | null
          order_id: string
          revoked_at: string | null
          rider_user_id: string
          token_hash: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          environment?: string
          expires_at: string
          id?: string
          last_used_at?: string | null
          order_id: string
          revoked_at?: string | null
          rider_user_id: string
          token_hash: string
        }
        Update: {
          created_at?: string
          environment?: string
          expires_at?: string
          id?: string
          last_used_at?: string | null
          order_id?: string
          revoked_at?: string | null
          rider_user_id?: string
          token_hash?: string
        }
        Relationships: []
      }
      rider_withdrawal_ledger: {
        Row: {
          balance_after: number | null
          balance_before: number | null
          bank_account_masked: string | null
          bank_account_name: string | null
          bank_name: string | null
          charge_bearer: string
          created_at: string
          environment: string
          failure_reason: string | null
          gross_amount: number
          id: string
          idempotency_key: string | null
          net_amount: number
          payout_option: string
          payout_request_id: string | null
          provider_reference: string | null
          rider_user_id: string
          status: string
          transfer_charge: number
          updated_at: string
          wallet_id: string | null
          withdrawal_reference: string
        }
        ComputedFields: never
        Insert: {
          balance_after?: number | null
          balance_before?: number | null
          bank_account_masked?: string | null
          bank_account_name?: string | null
          bank_name?: string | null
          charge_bearer?: string
          created_at?: string
          environment?: string
          failure_reason?: string | null
          gross_amount?: number
          id?: string
          idempotency_key?: string | null
          net_amount?: number
          payout_option?: string
          payout_request_id?: string | null
          provider_reference?: string | null
          rider_user_id: string
          status?: string
          transfer_charge?: number
          updated_at?: string
          wallet_id?: string | null
          withdrawal_reference: string
        }
        Update: {
          balance_after?: number | null
          balance_before?: number | null
          bank_account_masked?: string | null
          bank_account_name?: string | null
          bank_name?: string | null
          charge_bearer?: string
          created_at?: string
          environment?: string
          failure_reason?: string | null
          gross_amount?: number
          id?: string
          idempotency_key?: string | null
          net_amount?: number
          payout_option?: string
          payout_request_id?: string | null
          provider_reference?: string | null
          rider_user_id?: string
          status?: string
          transfer_charge?: number
          updated_at?: string
          wallet_id?: string | null
          withdrawal_reference?: string
        }
        Relationships: []
      }
      server_checkout_rollout_decisions: {
        Row: {
          channel: string | null
          checkout_attempt_key: string | null
          client_version: string | null
          cohort: number | null
          created_at: string
          eligible: boolean
          failure_code: string | null
          id: string
          payment_method: string | null
          reason: string
          route: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          channel?: string | null
          checkout_attempt_key?: string | null
          client_version?: string | null
          cohort?: number | null
          created_at?: string
          eligible: boolean
          failure_code?: string | null
          id?: string
          payment_method?: string | null
          reason: string
          route?: string | null
          user_id?: string | null
        }
        Update: {
          channel?: string | null
          checkout_attempt_key?: string | null
          client_version?: string | null
          cohort?: number | null
          created_at?: string
          eligible?: boolean
          failure_code?: string | null
          id?: string
          payment_method?: string | null
          reason?: string
          route?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      shadow_customer_credits: {
        Row: {
          amount: number
          cancelled_at: string | null
          cancelled_by: string | null
          claimed_at: string | null
          claimed_user_id: string | null
          created_at: string
          created_by: string | null
          currency: string
          customer_email: string | null
          customer_name: string | null
          environment: string
          id: string
          notes: string | null
          order_id: string | null
          phone: string
          reason: string | null
          source: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          cancelled_at?: string | null
          cancelled_by?: string | null
          claimed_at?: string | null
          claimed_user_id?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          customer_email?: string | null
          customer_name?: string | null
          environment?: string
          id?: string
          notes?: string | null
          order_id?: string | null
          phone: string
          reason?: string | null
          source?: string
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          cancelled_at?: string | null
          cancelled_by?: string | null
          claimed_at?: string | null
          claimed_user_id?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          customer_email?: string | null
          customer_name?: string | null
          environment?: string
          id?: string
          notes?: string | null
          order_id?: string | null
          phone?: string
          reason?: string | null
          source?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "shadow_customer_credits_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      spin_results: {
        Row: {
          created_at: string | null
          discount_percentage: number
          expires_at: string
          id: string
          is_try_again: boolean | null
          is_used: boolean | null
          segment_id: string | null
          used_on_order_id: string | null
          user_id: string
          wheel_type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          discount_percentage?: number
          expires_at: string
          id?: string
          is_try_again?: boolean | null
          is_used?: boolean | null
          segment_id?: string | null
          used_on_order_id?: string | null
          user_id: string
          wheel_type: string
        }
        Update: {
          created_at?: string | null
          discount_percentage?: number
          expires_at?: string
          id?: string
          is_try_again?: boolean | null
          is_used?: boolean | null
          segment_id?: string | null
          used_on_order_id?: string | null
          user_id?: string
          wheel_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "spin_results_segment_id_fkey"
            columns: ["segment_id"]
            isOneToOne: false
            referencedRelation: "spin_wheel_segments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "spin_results_used_on_order_id_fkey"
            columns: ["used_on_order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      spin_wheel_config: {
        Row: {
          cost: number
          created_at: string | null
          id: string
          is_active: boolean | null
          updated_at: string | null
          wheel_type: string
        }
        ComputedFields: never
        Insert: {
          cost?: number
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          updated_at?: string | null
          wheel_type: string
        }
        Update: {
          cost?: number
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          updated_at?: string | null
          wheel_type?: string
        }
        Relationships: []
      }
      spin_wheel_segments: {
        Row: {
          color: string | null
          created_at: string | null
          daily_winner_limit: number | null
          discount_percentage: number
          id: string
          is_try_again: boolean | null
          probability_weight: number
          segment_label: string
          sort_order: number | null
          wheel_config_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string | null
          daily_winner_limit?: number | null
          discount_percentage?: number
          id?: string
          is_try_again?: boolean | null
          probability_weight?: number
          segment_label: string
          sort_order?: number | null
          wheel_config_id: string
        }
        Update: {
          color?: string | null
          created_at?: string | null
          daily_winner_limit?: number | null
          discount_percentage?: number
          id?: string
          is_try_again?: boolean | null
          probability_weight?: number
          segment_label?: string
          sort_order?: number | null
          wheel_config_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "spin_wheel_segments_wheel_config_id_fkey"
            columns: ["wheel_config_id"]
            isOneToOne: false
            referencedRelation: "spin_wheel_config"
            referencedColumns: ["id"]
          },
        ]
      }
      stock_movements: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          movement_type: string
          outlet_id: string | null
          product_id: string
          quantity_after: number | null
          quantity_before: number | null
          quantity_change: number
          reason: string | null
          reference_id: string | null
          reference_type: string | null
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          movement_type: string
          outlet_id?: string | null
          product_id: string
          quantity_after?: number | null
          quantity_before?: number | null
          quantity_change: number
          reason?: string | null
          reference_id?: string | null
          reference_type?: string | null
          vendor_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          movement_type?: string
          outlet_id?: string | null
          product_id?: string
          quantity_after?: number | null
          quantity_before?: number | null
          quantity_change?: number
          reason?: string | null
          reference_id?: string | null
          reference_type?: string | null
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "stock_movements_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: false
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_movements_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "stock_movements_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      support_messages: {
        Row: {
          created_at: string
          id: string
          is_read: boolean
          message: string
          sender_id: string
          sender_type: string
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_read?: boolean
          message: string
          sender_id: string
          sender_type: string
          ticket_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_read?: boolean
          message?: string
          sender_id?: string
          sender_type?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      support_tickets: {
        Row: {
          assigned_admin_id: string | null
          category: Database["public"]["Enums"]["support_category"]
          created_at: string
          id: string
          rated_at: string | null
          rating: number | null
          rating_comment: string | null
          status: Database["public"]["Enums"]["support_ticket_status"]
          subject: string
          updated_at: string
          user_id: string
          user_type: Database["public"]["Enums"]["support_user_type"]
        }
        ComputedFields: never
        Insert: {
          assigned_admin_id?: string | null
          category: Database["public"]["Enums"]["support_category"]
          created_at?: string
          id?: string
          rated_at?: string | null
          rating?: number | null
          rating_comment?: string | null
          status?: Database["public"]["Enums"]["support_ticket_status"]
          subject: string
          updated_at?: string
          user_id: string
          user_type: Database["public"]["Enums"]["support_user_type"]
        }
        Update: {
          assigned_admin_id?: string | null
          category?: Database["public"]["Enums"]["support_category"]
          created_at?: string
          id?: string
          rated_at?: string | null
          rating?: number | null
          rating_comment?: string | null
          status?: Database["public"]["Enums"]["support_ticket_status"]
          subject?: string
          updated_at?: string
          user_id?: string
          user_type?: Database["public"]["Enums"]["support_user_type"]
        }
        Relationships: []
      }
      takeaway_packs: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          image_url: string | null
          is_active: boolean | null
          max_capacity: number | null
          name: string
          outlet_id: string | null
          price: number
          sort_order: number | null
          threshold_type: string
          threshold_value: number
          updated_at: string | null
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          max_capacity?: number | null
          name: string
          outlet_id?: string | null
          price?: number
          sort_order?: number | null
          threshold_type?: string
          threshold_value?: number
          updated_at?: string | null
          vendor_id: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          max_capacity?: number | null
          name?: string
          outlet_id?: string | null
          price?: number
          sort_order?: number | null
          threshold_type?: string
          threshold_value?: number
          updated_at?: string | null
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "takeaway_packs_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: false
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "takeaway_packs_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      transactions: {
        Row: {
          amount: number
          created_at: string
          description: string | null
          id: string
          order_id: string | null
          reference: string | null
          status: string | null
          type: string
          wallet_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          description?: string | null
          id?: string
          order_id?: string | null
          reference?: string | null
          status?: string | null
          type: string
          wallet_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          description?: string | null
          id?: string
          order_id?: string | null
          reference?: string | null
          status?: string | null
          type?: string
          wallet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "transactions_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_wallet_id_fkey"
            columns: ["wallet_id"]
            isOneToOne: false
            referencedRelation: "wallets"
            referencedColumns: ["id"]
          },
        ]
      }
      twilio_api_logs: {
        Row: {
          attempt: number | null
          body_preview: string | null
          channel: string
          created_at: string
          direction: string
          error: string | null
          from_phone: string | null
          function_name: string | null
          id: string
          initiated_by: string | null
          order_id: string | null
          price_ngn: number
          provider_status_code: number | null
          segments: number
          session_id: string | null
          to_phone: string | null
          twilio_sid: string | null
          twilio_status: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          attempt?: number | null
          body_preview?: string | null
          channel: string
          created_at?: string
          direction?: string
          error?: string | null
          from_phone?: string | null
          function_name?: string | null
          id?: string
          initiated_by?: string | null
          order_id?: string | null
          price_ngn?: number
          provider_status_code?: number | null
          segments?: number
          session_id?: string | null
          to_phone?: string | null
          twilio_sid?: string | null
          twilio_status?: string | null
          user_id?: string | null
        }
        Update: {
          attempt?: number | null
          body_preview?: string | null
          channel?: string
          created_at?: string
          direction?: string
          error?: string | null
          from_phone?: string | null
          function_name?: string | null
          id?: string
          initiated_by?: string | null
          order_id?: string | null
          price_ngn?: number
          provider_status_code?: number | null
          segments?: number
          session_id?: string | null
          to_phone?: string | null
          twilio_sid?: string | null
          twilio_status?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "twilio_api_logs_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      user_order_stats: {
        Row: {
          completed_orders: number | null
          created_at: string | null
          first_order_promo_used: boolean | null
          first_pharmacy_order_promo_used: boolean
          id: string
          last_loyalty_promo_at: string | null
          total_spent: number | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_orders?: number | null
          created_at?: string | null
          first_order_promo_used?: boolean | null
          first_pharmacy_order_promo_used?: boolean
          id?: string
          last_loyalty_promo_at?: string | null
          total_spent?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          completed_orders?: number | null
          created_at?: string | null
          first_order_promo_used?: boolean | null
          first_pharmacy_order_promo_used?: boolean
          id?: string
          last_loyalty_promo_at?: string | null
          total_spent?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vehicle_type_configs: {
        Row: {
          base_delivery_rate: number
          created_at: string
          dispatch_radius_km: number | null
          display_name: string
          id: string
          is_active: boolean
          max_delivery_distance_km: number
          per_km_rate: number | null
          sort_order: number
          updated_at: string
          vehicle_type: string
        }
        ComputedFields: never
        Insert: {
          base_delivery_rate?: number
          created_at?: string
          dispatch_radius_km?: number | null
          display_name: string
          id?: string
          is_active?: boolean
          max_delivery_distance_km?: number
          per_km_rate?: number | null
          sort_order?: number
          updated_at?: string
          vehicle_type: string
        }
        Update: {
          base_delivery_rate?: number
          created_at?: string
          dispatch_radius_km?: number | null
          display_name?: string
          id?: string
          is_active?: boolean
          max_delivery_distance_km?: number
          per_km_rate?: number | null
          sort_order?: number
          updated_at?: string
          vehicle_type?: string
        }
        Relationships: []
      }
      vendor_ad_images: {
        Row: {
          created_at: string
          format: string | null
          id: string
          image_url: string
          source: string | null
          storage_path: string | null
          user_id: string
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          format?: string | null
          id?: string
          image_url: string
          source?: string | null
          storage_path?: string | null
          user_id: string
          vendor_id: string
        }
        Update: {
          created_at?: string
          format?: string | null
          id?: string
          image_url?: string
          source?: string | null
          storage_path?: string | null
          user_id?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_ad_images_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_commission_promos: {
        Row: {
          created_at: string
          created_by: string | null
          end_date: string
          id: string
          is_active: boolean
          normal_commission_rate: number
          notes: string | null
          promo_commission_rate: number
          start_date: string
          updated_at: string
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          end_date: string
          id?: string
          is_active?: boolean
          normal_commission_rate: number
          notes?: string | null
          promo_commission_rate: number
          start_date?: string
          updated_at?: string
          vendor_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          end_date?: string
          id?: string
          is_active?: boolean
          normal_commission_rate?: number
          notes?: string | null
          promo_commission_rate?: number
          start_date?: string
          updated_at?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_commission_promos_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_commission_rates: {
        Row: {
          id: string
          percentage: number | null
          updated_at: string
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          percentage?: number | null
          updated_at?: string
          vendor_id: string
        }
        Update: {
          id?: string
          percentage?: number | null
          updated_at?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_commission_rates_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: true
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_location_logs: {
        Row: {
          action: string
          created_at: string | null
          device_latitude: number | null
          device_longitude: number | null
          distance_m: number | null
          id: string
          notes: string | null
          outlet_id: string | null
          performed_by: string | null
          result: string | null
          vendor_id: string
          verified_latitude: number | null
          verified_longitude: number | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string | null
          device_latitude?: number | null
          device_longitude?: number | null
          distance_m?: number | null
          id?: string
          notes?: string | null
          outlet_id?: string | null
          performed_by?: string | null
          result?: string | null
          vendor_id: string
          verified_latitude?: number | null
          verified_longitude?: number | null
        }
        Update: {
          action?: string
          created_at?: string | null
          device_latitude?: number | null
          device_longitude?: number | null
          distance_m?: number | null
          id?: string
          notes?: string | null
          outlet_id?: string | null
          performed_by?: string | null
          result?: string | null
          vendor_id?: string
          verified_latitude?: number | null
          verified_longitude?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "vendor_location_logs_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: false
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_location_logs_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_outlets: {
        Row: {
          address: string | null
          admin_force_closed: boolean
          admin_override_updated_at: string | null
          admin_override_updated_by: string | null
          banner_url: string | null
          city: string | null
          created_at: string
          delivery_mode: string | null
          description: string | null
          estimated_delivery_minutes: number | null
          geo_lock_reason: string | null
          geo_locked_at: string | null
          geo_verification_status: string | null
          id: string
          is_active: boolean
          is_approved: boolean
          is_default: boolean
          is_open: boolean
          latitude: number | null
          logo_url: string | null
          longitude: number | null
          min_order_amount: number | null
          outlet_code: string
          outlet_name: string
          outlet_surname: string | null
          pos_global_discount_pct: number
          pos_pricing_mode: string
          rating: number | null
          sales_radius: number | null
          social_media_handles: Json | null
          state: string | null
          store_type: string | null
          tolerance_radius_m: number | null
          total_ratings: number | null
          updated_at: string
          vendor_id: string
          verified_latitude: number | null
          verified_longitude: number | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          admin_force_closed?: boolean
          admin_override_updated_at?: string | null
          admin_override_updated_by?: string | null
          banner_url?: string | null
          city?: string | null
          created_at?: string
          delivery_mode?: string | null
          description?: string | null
          estimated_delivery_minutes?: number | null
          geo_lock_reason?: string | null
          geo_locked_at?: string | null
          geo_verification_status?: string | null
          id?: string
          is_active?: boolean
          is_approved?: boolean
          is_default?: boolean
          is_open?: boolean
          latitude?: number | null
          logo_url?: string | null
          longitude?: number | null
          min_order_amount?: number | null
          outlet_code?: string
          outlet_name?: string
          outlet_surname?: string | null
          pos_global_discount_pct?: number
          pos_pricing_mode?: string
          rating?: number | null
          sales_radius?: number | null
          social_media_handles?: Json | null
          state?: string | null
          store_type?: string | null
          tolerance_radius_m?: number | null
          total_ratings?: number | null
          updated_at?: string
          vendor_id: string
          verified_latitude?: number | null
          verified_longitude?: number | null
        }
        Update: {
          address?: string | null
          admin_force_closed?: boolean
          admin_override_updated_at?: string | null
          admin_override_updated_by?: string | null
          banner_url?: string | null
          city?: string | null
          created_at?: string
          delivery_mode?: string | null
          description?: string | null
          estimated_delivery_minutes?: number | null
          geo_lock_reason?: string | null
          geo_locked_at?: string | null
          geo_verification_status?: string | null
          id?: string
          is_active?: boolean
          is_approved?: boolean
          is_default?: boolean
          is_open?: boolean
          latitude?: number | null
          logo_url?: string | null
          longitude?: number | null
          min_order_amount?: number | null
          outlet_code?: string
          outlet_name?: string
          outlet_surname?: string | null
          pos_global_discount_pct?: number
          pos_pricing_mode?: string
          rating?: number | null
          sales_radius?: number | null
          social_media_handles?: Json | null
          state?: string | null
          store_type?: string | null
          tolerance_radius_m?: number | null
          total_ratings?: number | null
          updated_at?: string
          vendor_id?: string
          verified_latitude?: number | null
          verified_longitude?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "vendor_outlets_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_reverification_requests: {
        Row: {
          admin_notes: string | null
          created_at: string | null
          id: string
          new_latitude: number
          new_longitude: number
          outlet_id: string | null
          reason: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string | null
          updated_at: string | null
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          created_at?: string | null
          id?: string
          new_latitude: number
          new_longitude: number
          outlet_id?: string | null
          reason: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string | null
          updated_at?: string | null
          vendor_id: string
        }
        Update: {
          admin_notes?: string | null
          created_at?: string | null
          id?: string
          new_latitude?: number
          new_longitude?: number
          outlet_id?: string | null
          reason?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string | null
          updated_at?: string | null
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_reverification_requests_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: false
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_reverification_requests_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_rider_invites: {
        Row: {
          created_at: string | null
          expires_at: string | null
          id: string
          invite_code: string
          is_used: boolean | null
          outlet_id: string | null
          used_by: string | null
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          expires_at?: string | null
          id?: string
          invite_code: string
          is_used?: boolean | null
          outlet_id?: string | null
          used_by?: string | null
          vendor_id: string
        }
        Update: {
          created_at?: string | null
          expires_at?: string | null
          id?: string
          invite_code?: string
          is_used?: boolean | null
          outlet_id?: string | null
          used_by?: string | null
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_rider_invites_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: false
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_rider_invites_used_by_fkey"
            columns: ["used_by"]
            isOneToOne: false
            referencedRelation: "rider_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_rider_invites_used_by_fkey"
            columns: ["used_by"]
            isOneToOne: false
            referencedRelation: "rider_profiles_safe"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_rider_invites_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_riders: {
        Row: {
          created_at: string | null
          id: string
          invite_code: string
          is_active: boolean | null
          outlet_id: string | null
          restriction_mode: string | null
          rider_profile_id: string
          updated_at: string | null
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          invite_code: string
          is_active?: boolean | null
          outlet_id?: string | null
          restriction_mode?: string | null
          rider_profile_id: string
          updated_at?: string | null
          vendor_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          invite_code?: string
          is_active?: boolean | null
          outlet_id?: string | null
          restriction_mode?: string | null
          rider_profile_id?: string
          updated_at?: string | null
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_riders_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: false
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_riders_rider_profile_id_fkey"
            columns: ["rider_profile_id"]
            isOneToOne: false
            referencedRelation: "rider_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_riders_rider_profile_id_fkey"
            columns: ["rider_profile_id"]
            isOneToOne: false
            referencedRelation: "rider_profiles_safe"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_riders_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_staff: {
        Row: {
          created_at: string | null
          id: string
          invite_accepted_at: string | null
          invite_code: string | null
          invite_email: string | null
          invited_by: string | null
          is_active: boolean | null
          is_pharmacist: boolean
          outlet_id: string | null
          permissions: string[] | null
          role: Database["public"]["Enums"]["vendor_staff_role"]
          updated_at: string | null
          user_id: string
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          invite_accepted_at?: string | null
          invite_code?: string | null
          invite_email?: string | null
          invited_by?: string | null
          is_active?: boolean | null
          is_pharmacist?: boolean
          outlet_id?: string | null
          permissions?: string[] | null
          role?: Database["public"]["Enums"]["vendor_staff_role"]
          updated_at?: string | null
          user_id: string
          vendor_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          invite_accepted_at?: string | null
          invite_code?: string | null
          invite_email?: string | null
          invited_by?: string | null
          is_active?: boolean | null
          is_pharmacist?: boolean
          outlet_id?: string | null
          permissions?: string[] | null
          role?: Database["public"]["Enums"]["vendor_staff_role"]
          updated_at?: string | null
          user_id?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_staff_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: false
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_staff_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_templates: {
        Row: {
          background_color: string | null
          background_image_url: string | null
          created_at: string
          id: string
          logo_url: string | null
          updated_at: string
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          background_color?: string | null
          background_image_url?: string | null
          created_at?: string
          id?: string
          logo_url?: string | null
          updated_at?: string
          vendor_id: string
        }
        Update: {
          background_color?: string | null
          background_image_url?: string | null
          created_at?: string
          id?: string
          logo_url?: string | null
          updated_at?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_templates_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: true
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_verification_documents: {
        Row: {
          created_at: string | null
          document_type: string
          file_name: string | null
          file_url: string
          id: string
          rejection_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string | null
          updated_at: string | null
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          document_type: string
          file_name?: string | null
          file_url: string
          id?: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string | null
          updated_at?: string | null
          vendor_id: string
        }
        Update: {
          created_at?: string | null
          document_type?: string
          file_name?: string | null
          file_url?: string
          id?: string
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string | null
          updated_at?: string | null
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_verification_documents_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_wallets: {
        Row: {
          balance: number
          id: string
          updated_at: string
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          balance?: number
          id?: string
          updated_at?: string
          vendor_id: string
        }
        Update: {
          balance?: number
          id?: string
          updated_at?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_wallets_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: true
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_whatsapp_alerts: {
        Row: {
          alert_daily_summary: boolean
          alert_new_order: boolean
          alert_unattended: boolean
          created_at: string
          enabled: boolean
          id: string
          last_alert_at: string | null
          outlet_id: string
          phone: string | null
          phone_verified: boolean
          updated_at: string
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          alert_daily_summary?: boolean
          alert_new_order?: boolean
          alert_unattended?: boolean
          created_at?: string
          enabled?: boolean
          id?: string
          last_alert_at?: string | null
          outlet_id: string
          phone?: string | null
          phone_verified?: boolean
          updated_at?: string
          vendor_id: string
        }
        Update: {
          alert_daily_summary?: boolean
          alert_new_order?: boolean
          alert_unattended?: boolean
          created_at?: string
          enabled?: boolean
          id?: string
          last_alert_at?: string | null
          outlet_id?: string
          phone?: string | null
          phone_verified?: boolean
          updated_at?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_whatsapp_alerts_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: true
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_whatsapp_alerts_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_working_hours: {
        Row: {
          close_time: string
          day_of_week: number
          id: string
          is_closed: boolean | null
          open_time: string
          outlet_id: string | null
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          close_time: string
          day_of_week: number
          id?: string
          is_closed?: boolean | null
          open_time: string
          outlet_id?: string | null
          vendor_id: string
        }
        Update: {
          close_time?: string
          day_of_week?: number
          id?: string
          is_closed?: boolean | null
          open_time?: string
          outlet_id?: string | null
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vendor_working_hours_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: false
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vendor_working_hours_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      vendors: {
        Row: {
          address: string
          admin_force_closed: boolean
          admin_override_updated_at: string | null
          admin_override_updated_by: string | null
          allow_rider_external_jobs: boolean
          approved_for_live: boolean | null
          banner_url: string | null
          category: Database["public"]["Enums"]["vendor_category"]
          city: string
          combos_only: boolean
          commission_rate: number | null
          created_at: string
          default_preorder_lead_days: number | null
          delivery_fee: number | null
          delivery_mode: string | null
          description: string | null
          email: string | null
          estimated_delivery_minutes: number | null
          fulfillment_mode: string
          geo_lock_reason: string | null
          geo_locked_at: string | null
          geo_verification_status: string | null
          id: string
          is_active: boolean | null
          is_open: boolean
          is_social_vendor: boolean
          is_test_store: boolean | null
          is_verified: boolean | null
          latitude: number | null
          logo_url: string | null
          longitude: number | null
          min_order_amount: number | null
          name: string
          own_rider_priority: boolean | null
          phone: string | null
          qr_code_url: string | null
          rating: number | null
          sales_radius: number | null
          slug: string | null
          social_media_handles: Json | null
          state: string
          store_type: string
          tolerance_radius_m: number | null
          total_ratings: number | null
          updated_at: string
          user_id: string
          verified_at: string | null
          verified_by: string | null
          verified_latitude: number | null
          verified_longitude: number | null
        }
        ComputedFields: never
        Insert: {
          address: string
          admin_force_closed?: boolean
          admin_override_updated_at?: string | null
          admin_override_updated_by?: string | null
          allow_rider_external_jobs?: boolean
          approved_for_live?: boolean | null
          banner_url?: string | null
          category?: Database["public"]["Enums"]["vendor_category"]
          city: string
          combos_only?: boolean
          commission_rate?: number | null
          created_at?: string
          default_preorder_lead_days?: number | null
          delivery_fee?: number | null
          delivery_mode?: string | null
          description?: string | null
          email?: string | null
          estimated_delivery_minutes?: number | null
          fulfillment_mode?: string
          geo_lock_reason?: string | null
          geo_locked_at?: string | null
          geo_verification_status?: string | null
          id?: string
          is_active?: boolean | null
          is_open?: boolean
          is_social_vendor?: boolean
          is_test_store?: boolean | null
          is_verified?: boolean | null
          latitude?: number | null
          logo_url?: string | null
          longitude?: number | null
          min_order_amount?: number | null
          name: string
          own_rider_priority?: boolean | null
          phone?: string | null
          qr_code_url?: string | null
          rating?: number | null
          sales_radius?: number | null
          slug?: string | null
          social_media_handles?: Json | null
          state: string
          store_type?: string
          tolerance_radius_m?: number | null
          total_ratings?: number | null
          updated_at?: string
          user_id: string
          verified_at?: string | null
          verified_by?: string | null
          verified_latitude?: number | null
          verified_longitude?: number | null
        }
        Update: {
          address?: string
          admin_force_closed?: boolean
          admin_override_updated_at?: string | null
          admin_override_updated_by?: string | null
          allow_rider_external_jobs?: boolean
          approved_for_live?: boolean | null
          banner_url?: string | null
          category?: Database["public"]["Enums"]["vendor_category"]
          city?: string
          combos_only?: boolean
          commission_rate?: number | null
          created_at?: string
          default_preorder_lead_days?: number | null
          delivery_fee?: number | null
          delivery_mode?: string | null
          description?: string | null
          email?: string | null
          estimated_delivery_minutes?: number | null
          fulfillment_mode?: string
          geo_lock_reason?: string | null
          geo_locked_at?: string | null
          geo_verification_status?: string | null
          id?: string
          is_active?: boolean | null
          is_open?: boolean
          is_social_vendor?: boolean
          is_test_store?: boolean | null
          is_verified?: boolean | null
          latitude?: number | null
          logo_url?: string | null
          longitude?: number | null
          min_order_amount?: number | null
          name?: string
          own_rider_priority?: boolean | null
          phone?: string | null
          qr_code_url?: string | null
          rating?: number | null
          sales_radius?: number | null
          slug?: string | null
          social_media_handles?: Json | null
          state?: string
          store_type?: string
          tolerance_radius_m?: number | null
          total_ratings?: number | null
          updated_at?: string
          user_id?: string
          verified_at?: string | null
          verified_by?: string | null
          verified_latitude?: number | null
          verified_longitude?: number | null
        }
        Relationships: []
      }
      voice_calls: {
        Row: {
          call_type: string
          caller_id: string
          caller_role: string
          created_at: string
          duration_seconds: number | null
          ended_at: string | null
          id: string
          order_id: string
          receiver_id: string | null
          receiver_role: string
          started_at: string
          status: string
          zego_call_id: string | null
        }
        ComputedFields: never
        Insert: {
          call_type: string
          caller_id: string
          caller_role: string
          created_at?: string
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          order_id: string
          receiver_id?: string | null
          receiver_role: string
          started_at?: string
          status?: string
          zego_call_id?: string | null
        }
        Update: {
          call_type?: string
          caller_id?: string
          caller_role?: string
          created_at?: string
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          order_id?: string
          receiver_id?: string | null
          receiver_role?: string
          started_at?: string
          status?: string
          zego_call_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "voice_calls_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      voucher_categories: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          location_id: string
          name: string
          updated_at: string
          validity_days: number
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          location_id: string
          name: string
          updated_at?: string
          validity_days: number
          vendor_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          location_id?: string
          name?: string
          updated_at?: string
          validity_days?: number
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "voucher_categories_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "voucher_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "voucher_categories_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      voucher_codes: {
        Row: {
          category_id: string
          code: string
          created_at: string
          id: string
          order_id: string | null
          sold_at: string | null
          status: string
          value: number
        }
        ComputedFields: never
        Insert: {
          category_id: string
          code: string
          created_at?: string
          id?: string
          order_id?: string | null
          sold_at?: string | null
          status?: string
          value: number
        }
        Update: {
          category_id?: string
          code?: string
          created_at?: string
          id?: string
          order_id?: string | null
          sold_at?: string | null
          status?: string
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "voucher_codes_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "voucher_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      voucher_locations: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          name: string
          sort_order: number
          updated_at: string
          vendor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          sort_order?: number
          updated_at?: string
          vendor_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          sort_order?: number
          updated_at?: string
          vendor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "voucher_locations_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      voucher_orders: {
        Row: {
          amount: number
          buyer_user_id: string | null
          category_id: string
          code_id: string
          commission_amount: number
          commission_rate: number
          created_at: string
          expiry_date: string
          guest_email: string | null
          guest_name: string | null
          guest_phone: string | null
          id: string
          paystack_reference: string | null
          purchased_at: string
          rendered_image_url: string | null
          status: string
          vendor_id: string
          wallet_credit_error: string | null
          wallet_credited_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          buyer_user_id?: string | null
          category_id: string
          code_id: string
          commission_amount?: number
          commission_rate?: number
          created_at?: string
          expiry_date: string
          guest_email?: string | null
          guest_name?: string | null
          guest_phone?: string | null
          id?: string
          paystack_reference?: string | null
          purchased_at?: string
          rendered_image_url?: string | null
          status?: string
          vendor_id: string
          wallet_credit_error?: string | null
          wallet_credited_at?: string | null
        }
        Update: {
          amount?: number
          buyer_user_id?: string | null
          category_id?: string
          code_id?: string
          commission_amount?: number
          commission_rate?: number
          created_at?: string
          expiry_date?: string
          guest_email?: string | null
          guest_name?: string | null
          guest_phone?: string | null
          id?: string
          paystack_reference?: string | null
          purchased_at?: string
          rendered_image_url?: string | null
          status?: string
          vendor_id?: string
          wallet_credit_error?: string | null
          wallet_credited_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "voucher_orders_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "voucher_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "voucher_orders_code_id_fkey"
            columns: ["code_id"]
            isOneToOne: false
            referencedRelation: "voucher_codes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "voucher_orders_vendor_id_fkey"
            columns: ["vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
        ]
      }
      voucher_settlements: {
        Row: {
          amount: number
          created_at: string
          event_id: string
          id: string
          notes: string | null
          order_id: string | null
          redemption_method: Database["public"]["Enums"]["voucher_redemption_method"]
          sponsor: Database["public"]["Enums"]["voucher_sponsor"]
          vendor_id: string | null
          voucher_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          event_id: string
          id?: string
          notes?: string | null
          order_id?: string | null
          redemption_method: Database["public"]["Enums"]["voucher_redemption_method"]
          sponsor: Database["public"]["Enums"]["voucher_sponsor"]
          vendor_id?: string | null
          voucher_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          event_id?: string
          id?: string
          notes?: string | null
          order_id?: string | null
          redemption_method?: Database["public"]["Enums"]["voucher_redemption_method"]
          sponsor?: Database["public"]["Enums"]["voucher_sponsor"]
          vendor_id?: string | null
          voucher_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "voucher_settlements_voucher_id_fkey"
            columns: ["voucher_id"]
            isOneToOne: false
            referencedRelation: "event_vouchers"
            referencedColumns: ["id"]
          },
        ]
      }
      wallet_balance_guard_log: {
        Row: {
          column_name: string
          created_at: string
          current_role_name: string | null
          delta: number | null
          id: string
          new_value: number | null
          old_value: number | null
          session_user_name: string | null
          wallet_id: string | null
        }
        ComputedFields: never
        Insert: {
          column_name: string
          created_at?: string
          current_role_name?: string | null
          delta?: number | null
          id?: string
          new_value?: number | null
          old_value?: number | null
          session_user_name?: string | null
          wallet_id?: string | null
        }
        Update: {
          column_name?: string
          created_at?: string
          current_role_name?: string | null
          delta?: number | null
          id?: string
          new_value?: number | null
          old_value?: number | null
          session_user_name?: string | null
          wallet_id?: string | null
        }
        Relationships: []
      }
      wallet_drift_audit: {
        Row: {
          detected_at: string
          drift: number
          environment: string
          id: string
          ledger_balance: number
          wallet_balance: number
          wallet_id: string | null
          wallet_type: string
        }
        ComputedFields: never
        Insert: {
          detected_at?: string
          drift?: number
          environment?: string
          id?: string
          ledger_balance?: number
          wallet_balance?: number
          wallet_id?: string | null
          wallet_type?: string
        }
        Update: {
          detected_at?: string
          drift?: number
          environment?: string
          id?: string
          ledger_balance?: number
          wallet_balance?: number
          wallet_id?: string | null
          wallet_type?: string
        }
        Relationships: []
      }
      wallet_repair_audit_2026_08: {
        Row: {
          balance_before: number | null
          captured_at: string
          drift: number | null
          ledger_truth: number | null
          wallet_id: string | null
          wallet_type: string | null
        }
        ComputedFields: never
        Insert: {
          balance_before?: number | null
          captured_at?: string
          drift?: number | null
          ledger_truth?: number | null
          wallet_id?: string | null
          wallet_type?: string | null
        }
        Update: {
          balance_before?: number | null
          captured_at?: string
          drift?: number | null
          ledger_truth?: number | null
          wallet_id?: string | null
          wallet_type?: string | null
        }
        Relationships: []
      }
      wallet_transactions: {
        Row: {
          amount: number
          balance_after: number | null
          category: string
          created_at: string | null
          environment: string | null
          id: string
          metadata: Json | null
          notes: string | null
          order_id: string | null
          outlet_id: string | null
          paystack_reference: string | null
          platform_wallet_id: string | null
          reference: string | null
          related_wallet_id: string | null
          release_at: string | null
          status: string | null
          transaction_type: string
          updated_at: string
          wallet_id: string | null
          wallet_type: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          balance_after?: number | null
          category: string
          created_at?: string | null
          environment?: string | null
          id?: string
          metadata?: Json | null
          notes?: string | null
          order_id?: string | null
          outlet_id?: string | null
          paystack_reference?: string | null
          platform_wallet_id?: string | null
          reference?: string | null
          related_wallet_id?: string | null
          release_at?: string | null
          status?: string | null
          transaction_type: string
          updated_at?: string
          wallet_id?: string | null
          wallet_type: string
        }
        Update: {
          amount?: number
          balance_after?: number | null
          category?: string
          created_at?: string | null
          environment?: string | null
          id?: string
          metadata?: Json | null
          notes?: string | null
          order_id?: string | null
          outlet_id?: string | null
          paystack_reference?: string | null
          platform_wallet_id?: string | null
          reference?: string | null
          related_wallet_id?: string | null
          release_at?: string | null
          status?: string | null
          transaction_type?: string
          updated_at?: string
          wallet_id?: string | null
          wallet_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "wallet_transactions_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wallet_transactions_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: false
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wallet_transactions_platform_wallet_id_fkey"
            columns: ["platform_wallet_id"]
            isOneToOne: false
            referencedRelation: "platform_wallet"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wallet_transactions_wallet_id_fkey"
            columns: ["wallet_id"]
            isOneToOne: false
            referencedRelation: "wallets"
            referencedColumns: ["id"]
          },
        ]
      }
      wallets: {
        Row: {
          auto_withdraw: boolean | null
          auto_withdraw_day: number | null
          auto_withdraw_threshold: number | null
          balance: number | null
          bank_account_name: string | null
          bank_account_number: string | null
          bank_name: string | null
          created_at: string
          dva_account_name: string | null
          dva_account_number: string | null
          dva_active: boolean | null
          dva_bank_name: string | null
          dva_created_at: string | null
          eligible_balance: number | null
          id: string
          is_disabled: boolean | null
          menu_earnings_balance: number | null
          menu_earnings_pending: number | null
          organizer_id: string | null
          outlet_id: string | null
          payout_frozen: boolean
          payout_frozen_at: string | null
          payout_frozen_reason: string | null
          paystack_customer_code: string | null
          paystack_customer_id: number | null
          paystack_recipient_code: string | null
          pending_balance: number | null
          pending_payouts: number | null
          referral_bonus_balance: number | null
          referral_bonus_expires_at: string | null
          rider_revenue_balance: number | null
          test_balance: number | null
          test_eligible_balance: number | null
          test_menu_earnings_balance: number | null
          test_menu_earnings_pending: number | null
          test_pending_balance: number | null
          test_referral_bonus_balance: number | null
          test_rider_revenue_balance: number | null
          total_earned: number | null
          total_withdrawn: number | null
          updated_at: string
          user_id: string
          wallet_type: string | null
        }
        ComputedFields: never
        Insert: {
          auto_withdraw?: boolean | null
          auto_withdraw_day?: number | null
          auto_withdraw_threshold?: number | null
          balance?: number | null
          bank_account_name?: string | null
          bank_account_number?: string | null
          bank_name?: string | null
          created_at?: string
          dva_account_name?: string | null
          dva_account_number?: string | null
          dva_active?: boolean | null
          dva_bank_name?: string | null
          dva_created_at?: string | null
          eligible_balance?: number | null
          id?: string
          is_disabled?: boolean | null
          menu_earnings_balance?: number | null
          menu_earnings_pending?: number | null
          organizer_id?: string | null
          outlet_id?: string | null
          payout_frozen?: boolean
          payout_frozen_at?: string | null
          payout_frozen_reason?: string | null
          paystack_customer_code?: string | null
          paystack_customer_id?: number | null
          paystack_recipient_code?: string | null
          pending_balance?: number | null
          pending_payouts?: number | null
          referral_bonus_balance?: number | null
          referral_bonus_expires_at?: string | null
          rider_revenue_balance?: number | null
          test_balance?: number | null
          test_eligible_balance?: number | null
          test_menu_earnings_balance?: number | null
          test_menu_earnings_pending?: number | null
          test_pending_balance?: number | null
          test_referral_bonus_balance?: number | null
          test_rider_revenue_balance?: number | null
          total_earned?: number | null
          total_withdrawn?: number | null
          updated_at?: string
          user_id: string
          wallet_type?: string | null
        }
        Update: {
          auto_withdraw?: boolean | null
          auto_withdraw_day?: number | null
          auto_withdraw_threshold?: number | null
          balance?: number | null
          bank_account_name?: string | null
          bank_account_number?: string | null
          bank_name?: string | null
          created_at?: string
          dva_account_name?: string | null
          dva_account_number?: string | null
          dva_active?: boolean | null
          dva_bank_name?: string | null
          dva_created_at?: string | null
          eligible_balance?: number | null
          id?: string
          is_disabled?: boolean | null
          menu_earnings_balance?: number | null
          menu_earnings_pending?: number | null
          organizer_id?: string | null
          outlet_id?: string | null
          payout_frozen?: boolean
          payout_frozen_at?: string | null
          payout_frozen_reason?: string | null
          paystack_customer_code?: string | null
          paystack_customer_id?: number | null
          paystack_recipient_code?: string | null
          pending_balance?: number | null
          pending_payouts?: number | null
          referral_bonus_balance?: number | null
          referral_bonus_expires_at?: string | null
          rider_revenue_balance?: number | null
          test_balance?: number | null
          test_eligible_balance?: number | null
          test_menu_earnings_balance?: number | null
          test_menu_earnings_pending?: number | null
          test_pending_balance?: number | null
          test_referral_bonus_balance?: number | null
          test_rider_revenue_balance?: number | null
          total_earned?: number | null
          total_withdrawn?: number | null
          updated_at?: string
          user_id?: string
          wallet_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "wallets_organizer_id_fkey"
            columns: ["organizer_id"]
            isOneToOne: false
            referencedRelation: "event_organizers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wallets_outlet_id_fkey"
            columns: ["outlet_id"]
            isOneToOne: false
            referencedRelation: "vendor_outlets"
            referencedColumns: ["id"]
          },
        ]
      }
      weather_cache: {
        Row: {
          area_key: string
          area_name: string | null
          condition: string
          created_at: string
          id: string
          latitude: number
          longitude: number
          provider: string
          rain_status: string | null
          surge_amount: number
          temperature: number | null
          updated_at: string
          wind_speed: number | null
        }
        ComputedFields: never
        Insert: {
          area_key: string
          area_name?: string | null
          condition?: string
          created_at?: string
          id?: string
          latitude: number
          longitude: number
          provider?: string
          rain_status?: string | null
          surge_amount?: number
          temperature?: number | null
          updated_at?: string
          wind_speed?: number | null
        }
        Update: {
          area_key?: string
          area_name?: string | null
          condition?: string
          created_at?: string
          id?: string
          latitude?: number
          longitude?: number
          provider?: string
          rain_status?: string | null
          surge_amount?: number
          temperature?: number | null
          updated_at?: string
          wind_speed?: number | null
        }
        Relationships: []
      }
      whatsapp_ai_rate_cards: {
        Row: {
          audio_usd_per_minute: number | null
          audio_usd_per_mtok: number | null
          cached_input_usd_per_mtok: number | null
          created_at: string
          created_by: string | null
          effective_from: string
          id: string
          input_usd_per_mtok: number | null
          is_confirmed: boolean
          model_id: string
          notes: string | null
          output_usd_per_mtok: number | null
          provider: string
          rate_source: string
          thinking_usd_per_mtok: number | null
        }
        ComputedFields: never
        Insert: {
          audio_usd_per_minute?: number | null
          audio_usd_per_mtok?: number | null
          cached_input_usd_per_mtok?: number | null
          created_at?: string
          created_by?: string | null
          effective_from?: string
          id?: string
          input_usd_per_mtok?: number | null
          is_confirmed?: boolean
          model_id: string
          notes?: string | null
          output_usd_per_mtok?: number | null
          provider?: string
          rate_source?: string
          thinking_usd_per_mtok?: number | null
        }
        Update: {
          audio_usd_per_minute?: number | null
          audio_usd_per_mtok?: number | null
          cached_input_usd_per_mtok?: number | null
          created_at?: string
          created_by?: string | null
          effective_from?: string
          id?: string
          input_usd_per_mtok?: number | null
          is_confirmed?: boolean
          model_id?: string
          notes?: string | null
          output_usd_per_mtok?: number | null
          provider?: string
          rate_source?: string
          thinking_usd_per_mtok?: number | null
        }
        Relationships: []
      }
      whatsapp_carts: {
        Row: {
          checkout_intent_key: string | null
          created_at: string
          customer_user_id: string | null
          delivery_address_text: string | null
          delivery_latitude: number | null
          delivery_longitude: number | null
          delivery_quote: Json | null
          fulfilment_type: string
          id: string
          items: NonNullable<Json>
          outlet_id: string | null
          payment_method: string | null
          phone: string
          promo_code: string | null
          quote_expires_at: string | null
          saved_address_id: string | null
          updated_at: string
          vendor_id: string | null
        }
        ComputedFields: never
        Insert: {
          checkout_intent_key?: string | null
          created_at?: string
          customer_user_id?: string | null
          delivery_address_text?: string | null
          delivery_latitude?: number | null
          delivery_longitude?: number | null
          delivery_quote?: Json | null
          fulfilment_type?: string
          id?: string
          items?: NonNullable<Json>
          outlet_id?: string | null
          payment_method?: string | null
          phone: string
          promo_code?: string | null
          quote_expires_at?: string | null
          saved_address_id?: string | null
          updated_at?: string
          vendor_id?: string | null
        }
        Update: {
          checkout_intent_key?: string | null
          created_at?: string
          customer_user_id?: string | null
          delivery_address_text?: string | null
          delivery_latitude?: number | null
          delivery_longitude?: number | null
          delivery_quote?: Json | null
          fulfilment_type?: string
          id?: string
          items?: NonNullable<Json>
          outlet_id?: string | null
          payment_method?: string | null
          phone?: string
          promo_code?: string | null
          quote_expires_at?: string | null
          saved_address_id?: string | null
          updated_at?: string
          vendor_id?: string | null
        }
        Relationships: []
      }
      whatsapp_checkouts: {
        Row: {
          amount: number
          cart_snapshot: NonNullable<Json>
          created_at: string
          customer_user_id: string | null
          environment: string
          fulfilment_type: string
          id: string
          idempotency_key: string
          notified_at: string | null
          order_id: string | null
          outlet_id: string | null
          payment_link: string | null
          payment_method: string
          payment_reference: string | null
          phone: string
          pricing_snapshot: Json | null
          session_id: string | null
          status: string
          updated_at: string
          vendor_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          cart_snapshot?: NonNullable<Json>
          created_at?: string
          customer_user_id?: string | null
          environment?: string
          fulfilment_type?: string
          id?: string
          idempotency_key: string
          notified_at?: string | null
          order_id?: string | null
          outlet_id?: string | null
          payment_link?: string | null
          payment_method?: string
          payment_reference?: string | null
          phone: string
          pricing_snapshot?: Json | null
          session_id?: string | null
          status?: string
          updated_at?: string
          vendor_id?: string | null
        }
        Update: {
          amount?: number
          cart_snapshot?: NonNullable<Json>
          created_at?: string
          customer_user_id?: string | null
          environment?: string
          fulfilment_type?: string
          id?: string
          idempotency_key?: string
          notified_at?: string | null
          order_id?: string | null
          outlet_id?: string | null
          payment_link?: string | null
          payment_method?: string
          payment_reference?: string | null
          phone?: string
          pricing_snapshot?: Json | null
          session_id?: string | null
          status?: string
          updated_at?: string
          vendor_id?: string | null
        }
        Relationships: []
      }
      whatsapp_cost_quotes: {
        Row: {
          allowance_ngn_kobo: number
          billing_mode: string
          breakdown: NonNullable<Json>
          checkout_attempt_key: string
          checkout_fingerprint: string
          config_snapshot: NonNullable<Json>
          consumed_at: string | null
          consumed_order_id: string | null
          created_at: string
          customer_fee_ngn_kobo: number
          customer_user_id: string | null
          environment: string
          expires_at: string
          fulfilment_type: string | null
          fx_rate_ngn: number | null
          id: string
          markup_ngn_kobo: number
          outlet_id: string | null
          payment_method: string | null
          phone_hash: string | null
          rate_version: string | null
          raw_cost_ngn_kobo: number
          reserve_ngn_kobo: number
          session_id: string | null
          status: string
          subsidy_ngn_kobo: number
          usage_event_ids: string[]
          vendor_id: string | null
        }
        ComputedFields: never
        Insert: {
          allowance_ngn_kobo?: number
          billing_mode?: string
          breakdown?: NonNullable<Json>
          checkout_attempt_key: string
          checkout_fingerprint: string
          config_snapshot?: NonNullable<Json>
          consumed_at?: string | null
          consumed_order_id?: string | null
          created_at?: string
          customer_fee_ngn_kobo?: number
          customer_user_id?: string | null
          environment?: string
          expires_at: string
          fulfilment_type?: string | null
          fx_rate_ngn?: number | null
          id?: string
          markup_ngn_kobo?: number
          outlet_id?: string | null
          payment_method?: string | null
          phone_hash?: string | null
          rate_version?: string | null
          raw_cost_ngn_kobo?: number
          reserve_ngn_kobo?: number
          session_id?: string | null
          status?: string
          subsidy_ngn_kobo?: number
          usage_event_ids?: string[]
          vendor_id?: string | null
        }
        Update: {
          allowance_ngn_kobo?: number
          billing_mode?: string
          breakdown?: NonNullable<Json>
          checkout_attempt_key?: string
          checkout_fingerprint?: string
          config_snapshot?: NonNullable<Json>
          consumed_at?: string | null
          consumed_order_id?: string | null
          created_at?: string
          customer_fee_ngn_kobo?: number
          customer_user_id?: string | null
          environment?: string
          expires_at?: string
          fulfilment_type?: string | null
          fx_rate_ngn?: number | null
          id?: string
          markup_ngn_kobo?: number
          outlet_id?: string | null
          payment_method?: string | null
          phone_hash?: string | null
          rate_version?: string | null
          raw_cost_ngn_kobo?: number
          reserve_ngn_kobo?: number
          session_id?: string | null
          status?: string
          subsidy_ngn_kobo?: number
          usage_event_ids?: string[]
          vendor_id?: string | null
        }
        Relationships: []
      }
      whatsapp_delivery_events: {
        Row: {
          created_at: string
          dispatch_token: string
          event_key: string
          failure_reason: string | null
          id: string
          order_id: string
          provider_sid: string | null
          rider_id: string | null
          sent_at: string | null
          state: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dispatch_token?: string
          event_key: string
          failure_reason?: string | null
          id?: string
          order_id: string
          provider_sid?: string | null
          rider_id?: string | null
          sent_at?: string | null
          state?: string
          status: string
        }
        Update: {
          created_at?: string
          dispatch_token?: string
          event_key?: string
          failure_reason?: string | null
          id?: string
          order_id?: string
          provider_sid?: string | null
          rider_id?: string | null
          sent_at?: string | null
          state?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_delivery_events_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      whatsapp_launch_allowlist: {
        Row: {
          added_by: string | null
          created_at: string
          enabled: boolean
          id: string
          normalized_phone: string
          notes: string | null
          phone_verified: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          created_at?: string
          enabled?: boolean
          id?: string
          normalized_phone: string
          notes?: string | null
          phone_verified?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          added_by?: string | null
          created_at?: string
          enabled?: boolean
          id?: string
          normalized_phone?: string
          notes?: string | null
          phone_verified?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      whatsapp_messages: {
        Row: {
          body: string | null
          created_at: string
          direction: string
          id: string
          phone: string
          session_id: string | null
          twilio_sid: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          direction: string
          id?: string
          phone: string
          session_id?: string | null
          twilio_sid?: string | null
        }
        Update: {
          body?: string | null
          created_at?: string
          direction?: string
          id?: string
          phone?: string
          session_id?: string | null
          twilio_sid?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "whatsapp_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      whatsapp_orders: {
        Row: {
          created_at: string
          id: string
          order_id: string | null
          payment_link: string | null
          phone: string
          session_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          order_id?: string | null
          payment_link?: string | null
          phone: string
          session_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          order_id?: string | null
          payment_link?: string | null
          phone?: string
          session_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_orders_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "whatsapp_orders_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "whatsapp_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      whatsapp_sessions: {
        Row: {
          cart: NonNullable<Json>
          context: NonNullable<Json>
          created_at: string
          customer_user_id: string | null
          expires_at: string
          id: string
          language: string | null
          last_message_at: string
          phone: string
          state: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cart?: NonNullable<Json>
          context?: NonNullable<Json>
          created_at?: string
          customer_user_id?: string | null
          expires_at?: string
          id?: string
          language?: string | null
          last_message_at?: string
          phone: string
          state?: string
          updated_at?: string
        }
        Update: {
          cart?: NonNullable<Json>
          context?: NonNullable<Json>
          created_at?: string
          customer_user_id?: string | null
          expires_at?: string
          id?: string
          language?: string | null
          last_message_at?: string
          phone?: string
          state?: string
          updated_at?: string
        }
        Relationships: []
      }
      whatsapp_templates: {
        Row: {
          approval_checked_at: string | null
          approval_rejection_reason: string | null
          approval_status: string | null
          content_sid: string
          created_at: string
          description: string | null
          id: string
          template_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approval_checked_at?: string | null
          approval_rejection_reason?: string | null
          approval_status?: string | null
          content_sid: string
          created_at?: string
          description?: string | null
          id?: string
          template_key: string
          updated_at?: string
        }
        Update: {
          approval_checked_at?: string | null
          approval_rejection_reason?: string | null
          approval_status?: string | null
          content_sid?: string
          created_at?: string
          description?: string | null
          id?: string
          template_key?: string
          updated_at?: string
        }
        Relationships: []
      }
      whatsapp_usage_events: {
        Row: {
          ai_run_id: string | null
          billed_ngn_kobo: number
          billing_status: string
          cached_input_tokens: number | null
          cart_id: string | null
          checkout_attempt_key: string | null
          config_version: string | null
          cost_ngn_kobo: number
          cost_status: string
          cost_usd_micros: number
          country_code: string | null
          created_at: string
          customer_user_id: string | null
          direction: string | null
          environment: string
          event_kind: string
          finalized_at: string | null
          fx_captured_at: string | null
          fx_rate_ngn: number | null
          fx_source: string | null
          id: string
          input_tokens: number | null
          markup_ngn_kobo: number
          message_category: string | null
          message_sid: string | null
          model_id: string | null
          notes: string | null
          order_id: string | null
          output_tokens: number | null
          phone_hash: string | null
          provider: string | null
          provider_event_id: string
          quantity: number
          quote_id: string | null
          rate_snapshot: NonNullable<Json>
          session_id: string | null
          subsidy_ngn_kobo: number
          thinking_tokens: number | null
          transcription_seconds: number | null
          unit_label: string | null
          window_state: string
        }
        ComputedFields: never
        Insert: {
          ai_run_id?: string | null
          billed_ngn_kobo?: number
          billing_status?: string
          cached_input_tokens?: number | null
          cart_id?: string | null
          checkout_attempt_key?: string | null
          config_version?: string | null
          cost_ngn_kobo?: number
          cost_status?: string
          cost_usd_micros?: number
          country_code?: string | null
          created_at?: string
          customer_user_id?: string | null
          direction?: string | null
          environment?: string
          event_kind: string
          finalized_at?: string | null
          fx_captured_at?: string | null
          fx_rate_ngn?: number | null
          fx_source?: string | null
          id?: string
          input_tokens?: number | null
          markup_ngn_kobo?: number
          message_category?: string | null
          message_sid?: string | null
          model_id?: string | null
          notes?: string | null
          order_id?: string | null
          output_tokens?: number | null
          phone_hash?: string | null
          provider?: string | null
          provider_event_id: string
          quantity?: number
          quote_id?: string | null
          rate_snapshot?: NonNullable<Json>
          session_id?: string | null
          subsidy_ngn_kobo?: number
          thinking_tokens?: number | null
          transcription_seconds?: number | null
          unit_label?: string | null
          window_state?: string
        }
        Update: {
          ai_run_id?: string | null
          billed_ngn_kobo?: number
          billing_status?: string
          cached_input_tokens?: number | null
          cart_id?: string | null
          checkout_attempt_key?: string | null
          config_version?: string | null
          cost_ngn_kobo?: number
          cost_status?: string
          cost_usd_micros?: number
          country_code?: string | null
          created_at?: string
          customer_user_id?: string | null
          direction?: string | null
          environment?: string
          event_kind?: string
          finalized_at?: string | null
          fx_captured_at?: string | null
          fx_rate_ngn?: number | null
          fx_source?: string | null
          id?: string
          input_tokens?: number | null
          markup_ngn_kobo?: number
          message_category?: string | null
          message_sid?: string | null
          model_id?: string | null
          notes?: string | null
          order_id?: string | null
          output_tokens?: number | null
          phone_hash?: string | null
          provider?: string | null
          provider_event_id?: string
          quantity?: number
          quote_id?: string | null
          rate_snapshot?: NonNullable<Json>
          session_id?: string | null
          subsidy_ngn_kobo?: number
          thinking_tokens?: number | null
          transcription_seconds?: number | null
          unit_label?: string | null
          window_state?: string
        }
        Relationships: []
      }
      whatsapp_voice_usage: {
        Row: {
          bytes: number | null
          created_at: string
          duration_seconds: number | null
          finalized_at: string | null
          id: string
          message_sid: string
          model: string | null
          outcome: string | null
          phone: string
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          bytes?: number | null
          created_at?: string
          duration_seconds?: number | null
          finalized_at?: string | null
          id?: string
          message_sid: string
          model?: string | null
          outcome?: string | null
          phone: string
          status?: string
          user_id?: string | null
        }
        Update: {
          bytes?: number | null
          created_at?: string
          duration_seconds?: number | null
          finalized_at?: string | null
          id?: string
          message_sid?: string
          model?: string | null
          outcome?: string | null
          phone?: string
          status?: string
          user_id?: string | null
        }
        Relationships: []
      }
      withdrawal_otps: {
        Row: {
          amount: number
          created_at: string | null
          email: string
          expires_at: string
          id: string
          otp_code: string
          used: boolean | null
          used_at: string | null
          user_type: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string | null
          email: string
          expires_at: string
          id?: string
          otp_code: string
          used?: boolean | null
          used_at?: string | null
          user_type: string
        }
        Update: {
          amount?: number
          created_at?: string | null
          email?: string
          expires_at?: string
          id?: string
          otp_code?: string
          used?: boolean | null
          used_at?: string | null
          user_type?: string
        }
        Relationships: []
      }
      withdrawal_requests: {
        Row: {
          amount: number
          bank_account_name: string
          bank_account_number: string
          bank_name: string
          created_at: string
          id: string
          notes: string | null
          processed_at: string | null
          requested_at: string
          status: string
          user_id: string
          user_type: string
          wallet_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          bank_account_name: string
          bank_account_number: string
          bank_name: string
          created_at?: string
          id?: string
          notes?: string | null
          processed_at?: string | null
          requested_at?: string
          status?: string
          user_id: string
          user_type?: string
          wallet_id: string
        }
        Update: {
          amount?: number
          bank_account_name?: string
          bank_account_number?: string
          bank_name?: string
          created_at?: string
          id?: string
          notes?: string | null
          processed_at?: string | null
          requested_at?: string
          status?: string
          user_id?: string
          user_type?: string
          wallet_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "withdrawal_requests_wallet_id_fkey"
            columns: ["wallet_id"]
            isOneToOne: false
            referencedRelation: "wallets"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      admin_on_hold_payments: {
        Row: {
          amount: number | null
          held_since: string | null
          hold_key: string | null
          order_id: string | null
          order_number: string | null
          party_id: string | null
          party_name: string | null
          party_type: string | null
          reason: string | null
          source: string | null
          wallet_id: string | null
        }
        ComputedFields: never
        Relationships: []
      }
      rider_profiles_safe: {
        Row: {
          affiliated_vendor_id: string | null
          created_at: string | null
          current_latitude: number | null
          current_longitude: number | null
          delivery_company_id: string | null
          email: string | null
          id: string | null
          is_email_verified: boolean | null
          is_online: boolean | null
          is_test_rider: boolean | null
          is_verified: boolean | null
          nin_verified: boolean | null
          preferred_city: string | null
          preferred_latitude: number | null
          preferred_longitude: number | null
          preferred_state: string | null
          rating: number | null
          total_deliveries: number | null
          updated_at: string | null
          user_id: string | null
          vehicle_plate: string | null
          vehicle_type: string | null
          work_radius_km: number | null
        }
        ComputedFields: never
        Insert: {
          affiliated_vendor_id?: string | null
          created_at?: string | null
          current_latitude?: number | null
          current_longitude?: number | null
          delivery_company_id?: string | null
          email?: string | null
          id?: string | null
          is_email_verified?: boolean | null
          is_online?: boolean | null
          is_test_rider?: boolean | null
          is_verified?: boolean | null
          nin_verified?: boolean | null
          preferred_city?: string | null
          preferred_latitude?: number | null
          preferred_longitude?: number | null
          preferred_state?: string | null
          rating?: number | null
          total_deliveries?: number | null
          updated_at?: string | null
          user_id?: string | null
          vehicle_plate?: string | null
          vehicle_type?: string | null
          work_radius_km?: number | null
        }
        Update: {
          affiliated_vendor_id?: string | null
          created_at?: string | null
          current_latitude?: number | null
          current_longitude?: number | null
          delivery_company_id?: string | null
          email?: string | null
          id?: string | null
          is_email_verified?: boolean | null
          is_online?: boolean | null
          is_test_rider?: boolean | null
          is_verified?: boolean | null
          nin_verified?: boolean | null
          preferred_city?: string | null
          preferred_latitude?: number | null
          preferred_longitude?: number | null
          preferred_state?: string | null
          rating?: number | null
          total_deliveries?: number | null
          updated_at?: string | null
          user_id?: string | null
          vehicle_plate?: string | null
          vehicle_type?: string | null
          work_radius_km?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "rider_profiles_affiliated_vendor_id_fkey"
            columns: ["affiliated_vendor_id"]
            isOneToOne: false
            referencedRelation: "vendors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rider_profiles_delivery_company_id_fkey"
            columns: ["delivery_company_id"]
            isOneToOne: false
            referencedRelation: "delivery_companies"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      add_delivery_company_role: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      add_event_organizer_role: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      add_rider_role: { Args: Record<PropertyKey, never>; Returns: undefined }
      add_vendor_role: { Args: Record<PropertyKey, never>; Returns: undefined }
      adjust_product_stock: {
        Args: {
          p_movement_type: string
          p_product_id: string
          p_quantity_change: number
          p_reason?: string
          p_reference_id?: string
          p_reference_type?: string
        }
        Returns: Json
      }
      adjust_vendor_payout_after_refund: {
        Args: { p_order_id: string }
        Returns: Json
      }
      admin_adjust_wallet_balance: {
        Args: {
          p_adjust_type: string
          p_amount: number
          p_environment?: string
          p_notes?: string
          p_reference?: string
          p_step_up_token?: string
          p_wallet_id: string
        }
        Returns: Json
      }
      admin_adjust_wallet_balance_internal: {
        Args: {
          p_adjust_type: string
          p_amount: number
          p_environment?: string
          p_notes?: string
          p_reference?: string
          p_wallet_id: string
        }
        Returns: Json
      }
      admin_apply_platform_reconciliation: {
        Args: {
          p_environment?: string
          p_expected_drift: number
          p_reason: string
          p_step_up_token: string
        }
        Returns: Json
      }
      admin_correct_vendor_wallet_drift: {
        Args: {
          p_expected_drift: number
          p_reason: string
          p_step_up_token: string
          p_wallet_id: string
        }
        Returns: Json
      }
      admin_credit_company_account: {
        Args: {
          p_amount: number
          p_category: string
          p_environment?: string
          p_external_reference?: string
          p_metadata?: Json
          p_reason: string
          p_reference: string
          p_step_up_token: string
        }
        Returns: Json
      }
      admin_disable_server_checkout_canary: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      admin_financial_reconciliation: {
        Args: { p_from?: string; p_to?: string }
        Returns: Json
      }
      admin_get_entity_wallets: {
        Args: { _user_id: string; _wallet_type: string }
        Returns: {
          balance: number
          eligible_balance: number
          id: string
          is_disabled: boolean
          outlet_id: string
          outlet_name: string
          test_balance: number
          test_eligible_balance: number
        }[]
      }
      admin_get_user_emails: {
        Args: { p_user_ids: string[] }
        Returns: {
          email: string
          user_id: string
        }[]
      }
      admin_post_platform_adjustment: {
        Args: {
          p_amount: number
          p_category: string
          p_environment?: string
          p_metadata?: Json
          p_notes?: string
          p_order_id?: string
          p_reference: string
          p_transaction_type: string
        }
        Returns: Json
      }
      admin_recent_failed_attempts: {
        Args: { _user_id: string; _window_minutes?: number }
        Returns: number
      }
      admin_resolve_payment_hold: {
        Args: {
          p_amount: number
          p_decision: string
          p_hold_key: string
          p_order_id: string
          p_party_id: string
          p_party_type: string
          p_reason: string
          p_source: string
          p_wallet_id: string
        }
        Returns: Json
      }
      admin_rider_tracking_status: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      admin_set_branch_product_availability: {
        Args: { _available: boolean; _outlet_id: string; _product_id: string }
        Returns: Json
      }
      admin_set_outlet_availability: {
        Args: { _force_closed: boolean; _outlet_id?: string }
        Returns: number
      }
      admin_set_user_role: {
        Args: {
          _action: string
          _role: Database["public"]["Enums"]["app_role"]
          _target_user_id: string
        }
        Returns: Json
      }
      admin_update_server_checkout_rollout: {
        Args: { p_settings: Json }
        Returns: Json
      }
      admin_vendor_wallet_drift_preview: {
        Args: { p_environment?: string; p_wallet_id: string }
        Returns: Json
      }
      adopt_expense_transfer: {
        Args: {
          p_actor: string
          p_reference: string
          p_requisition_id: string
          p_snapshot: Json
          p_transfer_code: string
        }
        Returns: string
      }
      apply_vendor_commission_promos: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      apply_vendor_wallet_correction_internal: {
        Args: {
          p_actor_id: string
          p_actor_label: string
          p_auth_method: string
          p_expected_drift: number
          p_reason: string
          p_wallet_id: string
        }
        Returns: Json
      }
      approve_prescription_item: {
        Args: { _notes?: string; _prescription_id: string }
        Returns: undefined
      }
      approve_prescription_with_instructions: {
        Args: { _instructions: string; _prescription_id: string }
        Returns: undefined
      }
      attend_order: {
        Args: { _order_id: string }
        Returns: {
          admin_unattended_alerted_at: string | null
          assisted_created_by: string | null
          attended_at: string | null
          attended_by_staff_id: string | null
          cancellation_reason: string | null
          cancelled_at: string | null
          channel: string
          checkout_attempt_key: string | null
          checkout_fingerprint: string | null
          communication_notes: string | null
          confirmation_code: string | null
          created_at: string
          delivered_at: string | null
          delivery_address_id: string | null
          delivery_address_text: string | null
          delivery_distance_km: number | null
          delivery_fee: number | null
          delivery_instructions: string | null
          delivery_latitude: number | null
          delivery_longitude: number | null
          delivery_pricing_meta: Json | null
          delivery_pricing_source: string | null
          delivery_quote_id: string | null
          delivery_type: string | null
          discount: number | null
          duplicate_of_order_id: string | null
          environment: string | null
          estimated_delivery_at: string | null
          estimated_ready_at: string | null
          extra_package_fee: number
          free_meal_promo_id: string | null
          free_meal_value: number | null
          id: string
          integrity_note: string | null
          is_free_meal: boolean | null
          is_preorder: boolean
          menu_subtotal: number | null
          offline_sale_id: string | null
          order_number: string
          outlet_id: string | null
          package_count: number
          packaging_fee: number | null
          payment_method: string | null
          payment_reference: string | null
          payment_status: string | null
          pharmacy_review_status: string
          pos_cashier_id: string | null
          pos_payment_method: string | null
          pos_payment_verification: string | null
          pos_session_id: string | null
          prep_days: number | null
          prep_minutes: number | null
          promo_code: string | null
          receiver_name: string | null
          receiver_phone: string | null
          rider_id: string | null
          service_fee: number | null
          status: Database["public"]["Enums"]["order_status"]
          subtotal: number
          total: number
          total_calories: number | null
          tracking_token: string
          updated_at: string
          user_id: string | null
          vendor_called_at: string | null
          vendor_id: string
          vendor_wa_new_order_alerted_at: string | null
          vendor_wa_unattended_alerted_at: string | null
        }
        SetofOptions: {
          from: "*"
          to: "orders"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      begin_expense_transfer: {
        Args: {
          p_actor: string
          p_reference: string
          p_requisition_id: string
          p_source?: string
        }
        Returns: string
      }
      bytea_to_text: { Args: { data: string }; Returns: string }
      can_access_order_evidence: {
        Args: { _order_id: string; _user_id: string }
        Returns: boolean
      }
      can_manage_assisted_orders: {
        Args: { _user_id: string }
        Returns: boolean
      }
      cancel_pending_event_order: {
        Args: { p_order_id: string }
        Returns: Json
      }
      cancel_stale_pending_orders: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      check_in_event_ticket: {
        Args: { p_lookup: string; p_staff_id: string }
        Returns: Json
      }
      check_in_event_ticket_by_token: {
        Args: { p_lookup: string; p_token: string }
        Returns: Json
      }
      checkout_customer_wallet: { Args: { p_payload: Json }; Returns: Json }
      claim_vendor_rider_invite: { Args: { p_code: string }; Returns: string }
      cleanup_rider_live_locations: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      complete_voucher_delivery: {
        Args: { p_order_id: string; p_vendor_id: string; p_voucher_id: string }
        Returns: undefined
      }
      compute_service_fee: {
        Args: { p_amount: number; p_category: string; p_delivery_type: string }
        Returns: number
      }
      consume_admin_step_up: {
        Args: {
          p_action: string
          p_target_id?: string
          p_target_type?: string
          p_token: string
        }
        Returns: string
      }
      create_customer_order: { Args: { p_payload: Json }; Returns: Json }
      create_customer_order_worker: { Args: { p_payload: Json }; Returns: Json }
      credit_vendor_wallet_for_voucher: {
        Args: { _order_id: string }
        Returns: undefined
      }
      debug_wallet_tx_insert: {
        Args: { p_amount: number; p_order_id: string; p_wallet_id: string }
        Returns: string
      }
      detect_wallet_drift: {
        Args: { p_environment?: string }
        Returns: {
          drifted: number
          total_drift: number
          wallets_checked: number
        }[]
      }
      dispatch_prepare_round: { Args: { p_order_id: string }; Returns: Json }
      dispatch_sweep_expiry: { Args: { p_limit?: number }; Returns: Json }
      ensure_event_organizer_wallet: {
        Args: { _organizer_id: string }
        Returns: string
      }
      finalize_expense_payment: {
        Args: {
          p_paid_by?: string
          p_payment_method: string
          p_payment_note?: string
          p_paystack_reference?: string
          p_requisition_id: string
          p_transfer_code?: string
        }
        Returns: Json
      }
      full_reconcile_wallets: {
        Args: { p_dry_run?: boolean; p_environment?: string }
        Returns: Json
      }
      gen_event_order_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      gen_event_ticket_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_slug: { Args: { input_text: string }; Returns: string }
      generate_vendor_slug: {
        Args: { _name: string; _vendor_id: string }
        Returns: string
      }
      generate_voucher_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_admin_staff_role: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["admin_staff_role"]
      }
      get_default_outlet_id: { Args: { _vendor_id: string }; Returns: string }
      get_delivery_company_public: {
        Args: { _company_id: string }
        Returns: {
          city: string
          id: string
          is_active: boolean
          is_verified: boolean
          logo_url: string
          name: string
          slug: string
          state: string
        }[]
      }
      get_delivery_company_staff_role: {
        Args: { _company_id: string; _user_id: string }
        Returns: Database["public"]["Enums"]["delivery_company_staff_role"]
      }
      get_my_rider_offers: { Args: Record<PropertyKey, never>; Returns: Json }
      get_payout_period_hours: {
        Args: { p_wallet_type: string }
        Returns: number
      }
      get_platform_environment: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_product_ordering_rules: {
        Args: { p_outlet_id?: string; p_product_id: string }
        Returns: Json
      }
      get_public_order_tracking: {
        Args: { _order_number: string }
        Returns: {
          created_at: string
          delivered_at: string
          delivery_type: string
          estimated_delivery_at: string
          order_number: string
          rider_first_name: string
          status: Database["public"]["Enums"]["order_status"]
          vendor_name: string
        }[]
      }
      get_rider_delivery_count: { Args: { _rider_id: string }; Returns: number }
      get_rider_profile_id: { Args: { _user_id: string }; Returns: string }
      get_secure_order_tracking: { Args: { p_token: string }; Returns: Json }
      get_server_checkout_rollout: {
        Args: {
          p_channel?: string
          p_client_version?: string
          p_payment_method?: string
        }
        Returns: Json
      }
      get_vendor_pending_settlement: {
        Args: { p_environment?: string; p_wallet_id: string }
        Returns: {
          item_count: number
          next_release_at: string
          pending_total: number
        }[]
      }
      get_vendor_public_reviews: {
        Args: { _limit?: number; _vendor_id: string }
        Returns: {
          comment: string
          created_at: string
          id: string
          vendor_rating: number
        }[]
      }
      get_vendor_settlement_info: {
        Args: { p_wallet_id: string }
        Returns: {
          category: string
          hours: number
          mode: string
        }[]
      }
      get_vendor_staff_role: {
        Args: { _user_id: string; _vendor_id: string }
        Returns: Database["public"]["Enums"]["vendor_staff_role"]
      }
      get_vendor_voucher_commission: {
        Args: { _vendor_id: string }
        Returns: number
      }
      get_voucher_wallet_reconciliation: {
        Args: { p_environment?: string; p_vendor_id: string }
        Returns: {
          buyer_email: string
          buyer_phone: string
          category_name: string
          commission_amount: number
          gross_amount: number
          ledger_amount: number
          ledger_status: string
          net_expected: number
          order_id: string
          paystack_reference: string
          purchased_at: string
          release_at: string
          released: boolean
          transaction_id: string
          wallet_id: string
          wallet_pool: string
        }[]
      }
      google_api_rate_hit: {
        Args: { p_key: string; p_limit: number; p_window_seconds: number }
        Returns: boolean
      }
      google_api_reserve: {
        Args: {
          p_api: string
          p_cap: number
          p_elements: number
          p_environment: string
        }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      http: {
        Args: { request: Database["public"]["CompositeTypes"]["http_request"] }
        Returns: Database["public"]["CompositeTypes"]["http_response"]
        SetofOptions: {
          from: "http_request"
          to: "http_response"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      http_delete:
        | {
            Args: { uri: string }
            Returns: Database["public"]["CompositeTypes"]["http_response"]
            SetofOptions: {
              from: "*"
              to: "http_response"
              isOneToOne: true
              isSetofReturn: false
            }
          }
        | {
            Args: { content: string; content_type: string; uri: string }
            Returns: Database["public"]["CompositeTypes"]["http_response"]
            SetofOptions: {
              from: "*"
              to: "http_response"
              isOneToOne: true
              isSetofReturn: false
            }
          }
      http_get:
        | {
            Args: { uri: string }
            Returns: Database["public"]["CompositeTypes"]["http_response"]
            SetofOptions: {
              from: "*"
              to: "http_response"
              isOneToOne: true
              isSetofReturn: false
            }
          }
        | {
            Args: { data: Json; uri: string }
            Returns: Database["public"]["CompositeTypes"]["http_response"]
            SetofOptions: {
              from: "*"
              to: "http_response"
              isOneToOne: true
              isSetofReturn: false
            }
          }
      http_head: {
        Args: { uri: string }
        Returns: Database["public"]["CompositeTypes"]["http_response"]
        SetofOptions: {
          from: "*"
          to: "http_response"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      http_header: {
        Args: { field: string; value: string }
        Returns: Database["public"]["CompositeTypes"]["http_header"]
        SetofOptions: {
          from: "*"
          to: "http_header"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      http_list_curlopt: {
        Args: Record<PropertyKey, never>
        Returns: {
          curlopt: string
          value: string
        }[]
      }
      http_patch: {
        Args: { content: string; content_type: string; uri: string }
        Returns: Database["public"]["CompositeTypes"]["http_response"]
        SetofOptions: {
          from: "*"
          to: "http_response"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      http_post:
        | {
            Args: { content: string; content_type: string; uri: string }
            Returns: Database["public"]["CompositeTypes"]["http_response"]
            SetofOptions: {
              from: "*"
              to: "http_response"
              isOneToOne: true
              isSetofReturn: false
            }
          }
        | {
            Args: { data: Json; uri: string }
            Returns: Database["public"]["CompositeTypes"]["http_response"]
            SetofOptions: {
              from: "*"
              to: "http_response"
              isOneToOne: true
              isSetofReturn: false
            }
          }
      http_put: {
        Args: { content: string; content_type: string; uri: string }
        Returns: Database["public"]["CompositeTypes"]["http_response"]
        SetofOptions: {
          from: "*"
          to: "http_response"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      http_reset_curlopt: { Args: Record<PropertyKey, never>; Returns: boolean }
      http_set_curlopt: {
        Args: { curlopt: string; value: string }
        Returns: boolean
      }
      is_admin_locked_out: { Args: { _user_id: string }; Returns: boolean }
      is_delivery_company_email_verified: {
        Args: { _company_id: string }
        Returns: boolean
      }
      is_privileged_order_context: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      is_protected_super_admin: { Args: { _user_id: string }; Returns: boolean }
      is_super_admin: { Args: { _user_id: string }; Returns: boolean }
      is_user_verified: { Args: { _user_id: string }; Returns: boolean }
      is_vendor_owner: {
        Args: { _user_id: string; _vendor_id: string }
        Returns: boolean
      }
      issue_rider_tracking_token: {
        Args: { p_order_id: string }
        Returns: Json
      }
      log_admin_activity: {
        Args: {
          _action: string
          _details?: Json
          _entity_id?: string
          _entity_type: string
        }
        Returns: string
      }
      log_checkout_integrity_event: {
        Args: {
          p_attempt_key?: string
          p_detail?: string
          p_event_type: string
          p_existing_order_id?: string
          p_expected_fee?: number
          p_order_id?: string
          p_outlet_id?: string
          p_quote_id?: string
          p_submitted_fee?: number
          p_user_id?: string
          p_vendor_id?: string
        }
        Returns: undefined
      }
      log_server_checkout_decision: {
        Args: {
          p_attempt_key?: string
          p_channel?: string
          p_client_version?: string
          p_cohort?: number
          p_eligible: boolean
          p_failure_code?: string
          p_payment_method?: string
          p_reason: string
          p_route: string
        }
        Returns: undefined
      }
      log_settings_change: {
        Args: { _key: string; _new_value: string; _old_value: string }
        Returns: undefined
      }
      lookup_pos_wallet_customer: {
        Args: { _phone_variants: string[] }
        Returns: {
          full_name: string
          phone: string
          user_id: string
          wallet_balance: number
        }[]
      }
      lookup_vendor_rider_invite: {
        Args: { p_code: string }
        Returns: {
          expires_at: string
          id: string
          is_used: boolean
          outlet_id: string
          vendor_id: string
        }[]
      }
      mark_event_order_paid: {
        Args: { p_order_id: string; p_reference: string }
        Returns: Json
      }
      max_allowed_order_discount: {
        Args: {
          p_menu_subtotal: number
          p_promo_code: string
          p_user_id: string
        }
        Returns: number
      }
      owns_delivery_company: {
        Args: { _company_id: string; _user_id: string }
        Returns: boolean
      }
      owns_outlet: {
        Args: { _outlet_id: string; _user_id: string }
        Returns: boolean
      }
      owns_vendor: {
        Args: { _user_id: string; _vendor_id: string }
        Returns: boolean
      }
      pay_orders_with_wallet: {
        Args: {
          p_environment?: string
          p_order_ids: string[]
          p_reference: string
        }
        Returns: Json
      }
      platform_accounting_summary: {
        Args: { p_environment?: string }
        Returns: Json
      }
      platform_ordering_block_reason: {
        Args: { p_at?: string }
        Returns: string
      }
      platform_reconciliation_report: {
        Args: { p_environment?: string }
        Returns: Json
      }
      pos_can_use: {
        Args: { _user: string; _vendor: string }
        Returns: boolean
      }
      post_platform_entry: {
        Args: {
          p_amount: number
          p_category: string
          p_environment?: string
          p_metadata?: Json
          p_notes?: string
          p_order_id?: string
          p_reference: string
          p_status?: string
          p_transaction_type: string
        }
        Returns: string
      }
      post_wallet_entry: {
        Args: {
          p_amount: number
          p_category: string
          p_environment?: string
          p_metadata?: Json
          p_notes?: string
          p_order_id?: string
          p_paystack_reference?: string
          p_reference: string
          p_status?: string
          p_target?: string
          p_transaction_type: string
          p_wallet_id: string
          p_wallet_type: string
        }
        Returns: string
      }
      price_checkout_line: {
        Args: { p_item: Json; p_outlet_id: string; p_vendor_id: string }
        Returns: Json
      }
      product_effective_available: {
        Args: { _outlet_id?: string; _product_id: string }
        Returns: boolean
      }
      publish_rider_location: {
        Args: {
          p_accuracy?: number
          p_captured_at?: string
          p_heading?: number
          p_lat: number
          p_lng: number
          p_order_id: string
          p_speed?: number
        }
        Returns: Json
      }
      publish_rider_location_native: {
        Args: {
          p_accuracy?: number
          p_captured_at?: string
          p_heading?: number
          p_lat: number
          p_lng: number
          p_speed?: number
          p_token: string
        }
        Returns: Json
      }
      purchase_event_tickets: {
        Args: {
          p_environment?: string
          p_event_id: string
          p_items: Json
          p_payment_method: string
          p_payment_reference: string
          p_user_id: string
        }
        Returns: {
          order_id: string
          order_number: string
          total: number
        }[]
      }
      recompute_order_pharmacy_status: {
        Args: { _order_id: string }
        Returns: undefined
      }
      reconcile_customer_wallet: {
        Args: { p_wallet_id: string }
        Returns: undefined
      }
      reconcile_delivery_company_wallet: {
        Args: { p_wallet_id: string }
        Returns: undefined
      }
      reconcile_event_organizer_wallet: {
        Args: { _wallet_id: string }
        Returns: undefined
      }
      reconcile_platform_wallet: {
        Args: { p_environment?: string }
        Returns: {
          correction: number
          ledger_balance: number
          previous_balance: number
        }[]
      }
      reconcile_rider_wallet: {
        Args: { p_wallet_id: string }
        Returns: undefined
      }
      reconcile_vendor_wallet: {
        Args: { p_wallet_id: string }
        Returns: undefined
      }
      reconcile_wallet_balances: {
        Args: {
          p_balance: number
          p_eligible: number
          p_menu_earnings: number
          p_menu_pending: number
          p_pending: number
          p_rider_revenue: number
          p_wallet_id: string
        }
        Returns: undefined
      }
      record_expense_transfer_fee: {
        Args: {
          p_evidence?: Json
          p_fee_kobo: number
          p_reference: string
          p_source: string
        }
        Returns: Json
      }
      record_expense_transfer_fee_refund: {
        Args: {
          p_evidence: Json
          p_reference: string
          p_refund_kobo: number
          p_source: string
        }
        Returns: Json
      }
      record_expense_transfer_outcome: {
        Args: {
          p_amount_kobo?: number
          p_message?: string
          p_outcome: string
          p_reference: string
          p_snapshot?: Json
          p_source?: string
          p_transfer_code?: string
        }
        Returns: Json
      }
      redeem_voucher_at_venue: {
        Args: { p_lookup: string; p_staff_id: string; p_vendor_id: string }
        Returns: Json
      }
      reject_prescription_item: {
        Args: { _prescription_id: string; _reason: string }
        Returns: undefined
      }
      reject_prescription_with_suggestion: {
        Args: {
          _note?: string
          _prescription_id: string
          _reason: string
          _suggested_drug?: string
        }
        Returns: undefined
      }
      release_event_organizer_matured_holds: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      release_pending_payouts: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      release_pending_vendor_earnings: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      release_voucher_reservation: {
        Args: { p_voucher_id: string }
        Returns: undefined
      }
      repair_wallet_revenue_buckets: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      reserve_voucher_for_delivery: {
        Args: { p_order_id: string; p_voucher_id: string }
        Returns: Json
      }
      resolve_addon_item_id: {
        Args: { p_addon: Json; p_product_id: string }
        Returns: string
      }
      resolve_commission_rate: {
        Args: { p_entity_id: string; p_entity_type: string }
        Returns: number
      }
      resolve_workspace_slug: {
        Args: { workspace_slug: string }
        Returns: {
          logo_url: string
          workspace_id: string
          workspace_name: string
          workspace_type: string
        }[]
      }
      restore_free_meal_on_cancel: {
        Args: { p_order_id: string }
        Returns: boolean
      }
      revoke_my_rider_tracking_tokens: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      rider_active_order_count: {
        Args: { _rider_user_id: string }
        Returns: number
      }
      rider_active_order_statuses: {
        Args: Record<PropertyKey, never>
        Returns: Database["public"]["Enums"]["order_status"][]
      }
      rider_belongs_to_company: {
        Args: { _rider_user_id: string }
        Returns: string
      }
      rider_tracking_bump: {
        Args: { p_col: string; p_env: string }
        Returns: undefined
      }
      rider_tracking_setting: {
        Args: { p_default: string; p_key: string }
        Returns: string
      }
      schedule_open_at: {
        Args: { _at: string; _outlet_id: string; _vendor_id: string }
        Returns: boolean
      }
      schedule_open_now: {
        Args: { _outlet_id?: string; _vendor_id: string }
        Returns: boolean
      }
      server_checkout_version_at_least: {
        Args: { p_minimum: string; p_version: string }
        Returns: boolean
      }
      sync_pos_offline_sale: {
        Args: {
          _items: Json
          _local_session_id?: string
          _offline_sale_id: string
          _order: Json
        }
        Returns: Json
      }
      sync_pos_offline_session: {
        Args: {
          _cashier_name: string
          _closed_at?: string
          _closing_cash?: number
          _local_session_id: string
          _notes?: string
          _opened_at: string
          _opening_cash: number
          _outlet_id: string
          _vendor_id: string
        }
        Returns: Json
      }
      text_to_bytea: { Args: { data: string }; Returns: string }
      urlencode:
        | { Args: { data: Json }; Returns: string }
        | {
            Args: { string: string }
            Returns: {
              error: true
            } & "Could not choose the best candidate function between: public.urlencode(string => bytea), public.urlencode(string => varchar). Try renaming the parameters or the function itself in the database so function overloading can be resolved"
          }
        | {
            Args: { string: string }
            Returns: {
              error: true
            } & "Could not choose the best candidate function between: public.urlencode(string => bytea), public.urlencode(string => varchar). Try renaming the parameters or the function itself in the database so function overloading can be resolved"
          }
      validate_checkout_line_inputs: {
        Args: { p_item: Json }
        Returns: undefined
      }
      vendor_settlement_release_at:
        | { Args: { p_earned_at?: string }; Returns: string }
        | {
            Args: { p_earned_at?: string; p_wallet_id?: string }
            Returns: string
          }
      wallet_ledger_net: {
        Args: { p_environment: string; p_wallet_id: string }
        Returns: number
      }
      whatsapp_cancel_pending_order: {
        Args: { p_order_number?: string; p_user_id: string }
        Returns: Json
      }
      whatsapp_consume_cost_quote: {
        Args: {
          p_expected_fee_ngn_kobo?: number
          p_order_id: string
          p_quote_id: string
        }
        Returns: Json
      }
      whatsapp_create_order_atomic: {
        Args: {
          p_checkout_id: string
          p_environment?: string
          p_items: Json
          p_order: Json
          p_wallet_debit?: boolean
        }
        Returns: Json
      }
      whatsapp_finalize_usage: {
        Args: {
          p_cost_ngn_kobo: number
          p_cost_status?: string
          p_cost_usd_micros: number
          p_notes?: string
          p_provider_event_id: string
        }
        Returns: Json
      }
      whatsapp_freeze_cost_quote: { Args: { p_payload: Json }; Returns: Json }
      whatsapp_record_usage: { Args: { p_event: Json }; Returns: Json }
      whatsapp_voice_finalize: {
        Args: {
          p_bytes?: number
          p_duration_seconds?: number
          p_message_sid: string
          p_model?: string
          p_outcome?: string
          p_status: string
        }
        Returns: undefined
      }
      whatsapp_voice_reserve: {
        Args: { p_message_sid: string; p_phone: string; p_user_id?: string }
        Returns: Json
      }
    }
    Enums: {
      admin_staff_role: "super_admin" | "admin" | "support" | "analyst"
      app_role:
        | "customer"
        | "vendor"
        | "rider"
        | "admin"
        | "delivery_company"
        | "event_organizer"
      calorie_class: "carbs" | "protein" | "fats" | "fiber"
      delivery_company_staff_role: "owner" | "manager" | "dispatcher"
      event_order_payment_status:
        | "pending"
        | "paid"
        | "failed"
        | "refunded"
        | "cancelled"
      event_status: "draft" | "published" | "paused" | "cancelled" | "completed"
      event_ticket_status:
        | "unused"
        | "checked_in"
        | "cancelled"
        | "expired"
        | "refunded"
      order_status:
        | "pending"
        | "confirmed"
        | "preparing"
        | "ready_for_pickup"
        | "searching_for_rider"
        | "assigned"
        | "picked_up"
        | "on_the_way"
        | "delivered"
        | "cancelled"
      support_category:
        | "refund"
        | "withdrawal"
        | "order_issue"
        | "account_issue"
        | "payment"
        | "delivery"
        | "general"
      support_ticket_status: "open" | "in_progress" | "resolved" | "closed"
      support_user_type: "customer" | "vendor" | "rider" | "logistics"
      vendor_category: "restaurant" | "pharmacy" | "market" | "voucher"
      vendor_staff_role: "owner" | "manager" | "cashier" | "viewer"
      vendor_verification_status:
        | "unverified"
        | "pending_verification"
        | "verified"
        | "locked_pending_reverify"
      voucher_delivery_rule:
        | "free_food_paid_delivery"
        | "free_food_free_delivery"
      voucher_redemption_method: "venue" | "delivery"
      voucher_redemption_mode: "venue" | "delivery" | "both"
      voucher_reward_type: "food" | "discount" | "merch"
      voucher_sponsor: "fastcalories" | "vendor" | "organizer"
      voucher_status:
        | "generated"
        | "reserved"
        | "redeemed"
        | "expired"
        | "cancelled"
    }
    CompositeTypes: {
      http_header: {
        field: string | null
        value: string | null
      }
      http_request: {
        method: unknown
        uri: string | null
        headers: Database["public"]["CompositeTypes"]["http_header"][] | null
        content_type: string | null
        content: string | null
      }
      http_response: {
        status: number | null
        content_type: string | null
        headers: Database["public"]["CompositeTypes"]["http_header"][] | null
        content: string | null
      }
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
    Enums: {
      admin_staff_role: ["super_admin", "admin", "support", "analyst"],
      app_role: [
        "customer",
        "vendor",
        "rider",
        "admin",
        "delivery_company",
        "event_organizer",
      ],
      calorie_class: ["carbs", "protein", "fats", "fiber"],
      delivery_company_staff_role: ["owner", "manager", "dispatcher"],
      event_order_payment_status: [
        "pending",
        "paid",
        "failed",
        "refunded",
        "cancelled",
      ],
      event_status: ["draft", "published", "paused", "cancelled", "completed"],
      event_ticket_status: [
        "unused",
        "checked_in",
        "cancelled",
        "expired",
        "refunded",
      ],
      order_status: [
        "pending",
        "confirmed",
        "preparing",
        "ready_for_pickup",
        "searching_for_rider",
        "assigned",
        "picked_up",
        "on_the_way",
        "delivered",
        "cancelled",
      ],
      support_category: [
        "refund",
        "withdrawal",
        "order_issue",
        "account_issue",
        "payment",
        "delivery",
        "general",
      ],
      support_ticket_status: ["open", "in_progress", "resolved", "closed"],
      support_user_type: ["customer", "vendor", "rider", "logistics"],
      vendor_category: ["restaurant", "pharmacy", "market", "voucher"],
      vendor_staff_role: ["owner", "manager", "cashier", "viewer"],
      vendor_verification_status: [
        "unverified",
        "pending_verification",
        "verified",
        "locked_pending_reverify",
      ],
      voucher_delivery_rule: [
        "free_food_paid_delivery",
        "free_food_free_delivery",
      ],
      voucher_redemption_method: ["venue", "delivery"],
      voucher_redemption_mode: ["venue", "delivery", "both"],
      voucher_reward_type: ["food", "discount", "merch"],
      voucher_sponsor: ["fastcalories", "vendor", "organizer"],
      voucher_status: [
        "generated",
        "reserved",
        "redeemed",
        "expired",
        "cancelled",
      ],
    },
  },
} as const
