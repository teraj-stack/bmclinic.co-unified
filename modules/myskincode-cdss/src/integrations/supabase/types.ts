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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      client_error_reports: {
        Row: {
          fingerprint: string
          first_seen_at: string
          id: string
          last_seen_at: string
          message: string
          occurrences: number
          release: string | null
          route: string | null
          source: string | null
          stack: string | null
          status: string
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          fingerprint: string
          first_seen_at?: string
          id?: string
          last_seen_at?: string
          message: string
          occurrences?: number
          release?: string | null
          route?: string | null
          source?: string | null
          stack?: string | null
          status?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          fingerprint?: string
          first_seen_at?: string
          id?: string
          last_seen_at?: string
          message?: string
          occurrences?: number
          release?: string | null
          route?: string | null
          source?: string | null
          stack?: string | null
          status?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      consultation_shares: {
        Row: {
          analysis_json: NonNullable<Json>
          branch_contact_address: string
          branch_contact_email: string
          branch_contact_phone: string
          branch_logo_url: string | null
          branch_name: string
          created_at: string
          id: string
          image_url: string
          patient_uuid: string | null
          photo_guidelines: NonNullable<Json>
          protocol_downtime_tolerance: string
          protocol_skin_profile: string
          selected_protocol_id: string | null
          share_token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          analysis_json: NonNullable<Json>
          branch_contact_address: string
          branch_contact_email: string
          branch_contact_phone: string
          branch_logo_url?: string | null
          branch_name: string
          created_at?: string
          id?: string
          image_url: string
          patient_uuid?: string | null
          photo_guidelines?: NonNullable<Json>
          protocol_downtime_tolerance: string
          protocol_skin_profile: string
          selected_protocol_id?: string | null
          share_token: string
          updated_at?: string
        }
        Update: {
          analysis_json?: NonNullable<Json>
          branch_contact_address?: string
          branch_contact_email?: string
          branch_contact_phone?: string
          branch_logo_url?: string | null
          branch_name?: string
          created_at?: string
          id?: string
          image_url?: string
          patient_uuid?: string | null
          photo_guidelines?: NonNullable<Json>
          protocol_downtime_tolerance?: string
          protocol_skin_profile?: string
          selected_protocol_id?: string | null
          share_token?: string
          updated_at?: string
        }
        Relationships: []
      }
      device_brands: {
        Row: {
          brand_name: string
          created_at: string
          device_id: string
          logo_data_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          brand_name: string
          created_at?: string
          device_id: string
          logo_data_url?: string | null
          updated_at?: string
        }
        Update: {
          brand_name?: string
          created_at?: string
          device_id?: string
          logo_data_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      device_log_samples: {
        Row: {
          created_at: string
          device_id: string
          id: string
          notes: string | null
          operator_id: string | null
          power_mw: number
          recorded_at: string
          temperature_c: number | null
          updated_at: string
          wavelength_nm: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device_id: string
          id?: string
          notes?: string | null
          operator_id?: string | null
          power_mw: number
          recorded_at?: string
          temperature_c?: number | null
          updated_at?: string
          wavelength_nm: number
        }
        Update: {
          created_at?: string
          device_id?: string
          id?: string
          notes?: string | null
          operator_id?: string | null
          power_mw?: number
          recorded_at?: string
          temperature_c?: number | null
          updated_at?: string
          wavelength_nm?: number
        }
        Relationships: []
      }
      device_settings_entries: {
        Row: {
          created_at: string
          description: string | null
          device_kind: Database["public"]["Enums"]["device_kind"]
          device_label: string | null
          id: string
          params: NonNullable<Json>
          updated_at: string
          user_id: string
          visit_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          device_kind: Database["public"]["Enums"]["device_kind"]
          device_label?: string | null
          id?: string
          params?: NonNullable<Json>
          updated_at?: string
          user_id: string
          visit_id?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          device_kind?: Database["public"]["Enums"]["device_kind"]
          device_label?: string | null
          id?: string
          params?: NonNullable<Json>
          updated_at?: string
          user_id?: string
          visit_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "device_settings_entries_visit_id_fkey"
            columns: ["visit_id"]
            isOneToOne: false
            referencedRelation: "visits"
            referencedColumns: ["id"]
          },
        ]
      }
      device_settings_photos: {
        Row: {
          caption: string | null
          created_at: string
          entry_id: string
          id: string
          sort_order: number
          storage_path: string | null
          visit_photo_ref: Json | null
        }
        ComputedFields: never
        Insert: {
          caption?: string | null
          created_at?: string
          entry_id: string
          id?: string
          sort_order?: number
          storage_path?: string | null
          visit_photo_ref?: Json | null
        }
        Update: {
          caption?: string | null
          created_at?: string
          entry_id?: string
          id?: string
          sort_order?: number
          storage_path?: string | null
          visit_photo_ref?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "device_settings_photos_entry_id_fkey"
            columns: ["entry_id"]
            isOneToOne: false
            referencedRelation: "device_settings_entries"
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
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      gsc_alert_history: {
        Row: {
          added_problems: NonNullable<Json>
          change_type: string
          current_problems: NonNullable<Json>
          id: string
          notification_template: string | null
          notified_count: number
          occurred_at: string
          resolved_problems: NonNullable<Json>
          verified: boolean | null
        }
        ComputedFields: never
        Insert: {
          added_problems?: NonNullable<Json>
          change_type: string
          current_problems?: NonNullable<Json>
          id?: string
          notification_template?: string | null
          notified_count?: number
          occurred_at?: string
          resolved_problems?: NonNullable<Json>
          verified?: boolean | null
        }
        Update: {
          added_problems?: NonNullable<Json>
          change_type?: string
          current_problems?: NonNullable<Json>
          id?: string
          notification_template?: string | null
          notified_count?: number
          occurred_at?: string
          resolved_problems?: NonNullable<Json>
          verified?: boolean | null
        }
        Relationships: []
      }
      gsc_alert_state: {
        Row: {
          id: number
          last_checked_at: string | null
          last_notified_at: string | null
          last_problems: NonNullable<Json>
          last_problems_hash: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: number
          last_checked_at?: string | null
          last_notified_at?: string | null
          last_problems?: NonNullable<Json>
          last_problems_hash?: string | null
          updated_at?: string
        }
        Update: {
          id?: number
          last_checked_at?: string | null
          last_notified_at?: string | null
          last_problems?: NonNullable<Json>
          last_problems_hash?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      gsc_alert_subscribers: {
        Row: {
          active: boolean
          created_at: string
          created_by: string | null
          email: string
          id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          created_by?: string | null
          email: string
          id?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          created_by?: string | null
          email?: string
          id?: string
        }
        Relationships: []
      }
      msc_sessions: {
        Row: {
          created_at: string
          id: string
          notes: string | null
          operator_id: string
          profile_overrides: NonNullable<Json>
          title: string
          updated_at: string
          visit_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          notes?: string | null
          operator_id: string
          profile_overrides?: NonNullable<Json>
          title?: string
          updated_at?: string
          visit_id: string
        }
        Update: {
          created_at?: string
          id?: string
          notes?: string | null
          operator_id?: string
          profile_overrides?: NonNullable<Json>
          title?: string
          updated_at?: string
          visit_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "msc_sessions_visit_id_fkey"
            columns: ["visit_id"]
            isOneToOne: false
            referencedRelation: "visits"
            referencedColumns: ["id"]
          },
        ]
      }
      msc_step_statuses: {
        Row: {
          clipping: number | null
          contrast: number | null
          created_at: string
          id: string
          motion_peak: number | null
          photo_path: string | null
          session_id: string
          sharpness: number | null
          step_id: string
          taken_at: string | null
          updated_at: string
          y: number | null
        }
        ComputedFields: never
        Insert: {
          clipping?: number | null
          contrast?: number | null
          created_at?: string
          id?: string
          motion_peak?: number | null
          photo_path?: string | null
          session_id: string
          sharpness?: number | null
          step_id: string
          taken_at?: string | null
          updated_at?: string
          y?: number | null
        }
        Update: {
          clipping?: number | null
          contrast?: number | null
          created_at?: string
          id?: string
          motion_peak?: number | null
          photo_path?: string | null
          session_id?: string
          sharpness?: number | null
          step_id?: string
          taken_at?: string | null
          updated_at?: string
          y?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "msc_step_statuses_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "msc_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      patient_qualification_intakes: {
        Row: {
          active_skin_conditions: NonNullable<Json>
          consultation_share_token: string | null
          created_at: string
          created_by_user_id: string | null
          id: string
          implants: NonNullable<Json>
          medications: NonNullable<Json>
          notes: NonNullable<Json>
          patient_uuid: string | null
          phototype: string
          pre_procedure_checklist: NonNullable<Json>
          pregnancy_or_lactation_status: string
          reactive_skin_signals: NonNullable<Json>
          recent_treatments: NonNullable<Json>
          risk_level: string
          risk_score: number
          safety_evaluation: NonNullable<Json>
          tendencies: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active_skin_conditions?: NonNullable<Json>
          consultation_share_token?: string | null
          created_at?: string
          created_by_user_id?: string | null
          id?: string
          implants?: NonNullable<Json>
          medications?: NonNullable<Json>
          notes?: NonNullable<Json>
          patient_uuid?: string | null
          phototype?: string
          pre_procedure_checklist?: NonNullable<Json>
          pregnancy_or_lactation_status?: string
          reactive_skin_signals?: NonNullable<Json>
          recent_treatments?: NonNullable<Json>
          risk_level?: string
          risk_score?: number
          safety_evaluation?: NonNullable<Json>
          tendencies?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          active_skin_conditions?: NonNullable<Json>
          consultation_share_token?: string | null
          created_at?: string
          created_by_user_id?: string | null
          id?: string
          implants?: NonNullable<Json>
          medications?: NonNullable<Json>
          notes?: NonNullable<Json>
          patient_uuid?: string | null
          phototype?: string
          pre_procedure_checklist?: NonNullable<Json>
          pregnancy_or_lactation_status?: string
          reactive_skin_signals?: NonNullable<Json>
          recent_treatments?: NonNullable<Json>
          risk_level?: string
          risk_score?: number
          safety_evaluation?: NonNullable<Json>
          tendencies?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      pdf_error_reports: {
        Row: {
          code: string | null
          context: NonNullable<Json>
          created_at: string
          error_message: string | null
          error_name: string | null
          error_stack: string | null
          id: string
          source: string
          stage: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          code?: string | null
          context?: NonNullable<Json>
          created_at?: string
          error_message?: string | null
          error_name?: string | null
          error_stack?: string | null
          id?: string
          source?: string
          stage?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          code?: string | null
          context?: NonNullable<Json>
          created_at?: string
          error_message?: string | null
          error_name?: string | null
          error_stack?: string | null
          id?: string
          source?: string
          stage?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      photo_quality_audit_entries: {
        Row: {
          client_identifier: string | null
          color_card_detected: boolean | null
          color_temperature_kelvin: number | null
          cosmetics_confidence: number | null
          cosmetics_detected_kinds: Json | null
          created_at: string
          decision: string
          distance_cm: number | null
          error_message: string | null
          forwarded_for: string | null
          id: string
          live_guidance_score: number | null
          llm_latency_ms: number | null
          model: string | null
          path: string | null
          photo_quality_issues: Json | null
          photo_quality_score: number | null
          photo_quality_status: string | null
          pose_pitch_degrees: number | null
          pose_roll_degrees: number | null
          pose_yaw_degrees: number | null
          pre_llm_latency_ms: number | null
          provider: string | null
          request_id: string
          source: string
          tier: string | null
          total_latency_ms: number | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          client_identifier?: string | null
          color_card_detected?: boolean | null
          color_temperature_kelvin?: number | null
          cosmetics_confidence?: number | null
          cosmetics_detected_kinds?: Json | null
          created_at?: string
          decision: string
          distance_cm?: number | null
          error_message?: string | null
          forwarded_for?: string | null
          id?: string
          live_guidance_score?: number | null
          llm_latency_ms?: number | null
          model?: string | null
          path?: string | null
          photo_quality_issues?: Json | null
          photo_quality_score?: number | null
          photo_quality_status?: string | null
          pose_pitch_degrees?: number | null
          pose_roll_degrees?: number | null
          pose_yaw_degrees?: number | null
          pre_llm_latency_ms?: number | null
          provider?: string | null
          request_id: string
          source: string
          tier?: string | null
          total_latency_ms?: number | null
          user_agent?: string | null
        }
        Update: {
          client_identifier?: string | null
          color_card_detected?: boolean | null
          color_temperature_kelvin?: number | null
          cosmetics_confidence?: number | null
          cosmetics_detected_kinds?: Json | null
          created_at?: string
          decision?: string
          distance_cm?: number | null
          error_message?: string | null
          forwarded_for?: string | null
          id?: string
          live_guidance_score?: number | null
          llm_latency_ms?: number | null
          model?: string | null
          path?: string | null
          photo_quality_issues?: Json | null
          photo_quality_score?: number | null
          photo_quality_status?: string | null
          pose_pitch_degrees?: number | null
          pose_roll_degrees?: number | null
          pose_yaw_degrees?: number | null
          pre_llm_latency_ms?: number | null
          provider?: string | null
          request_id?: string
          source?: string
          tier?: string | null
          total_latency_ms?: number | null
          user_agent?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          center: string | null
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          legend_collapsed: boolean
          wiedza_page_size: number | null
        }
        ComputedFields: never
        Insert: {
          center?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          legend_collapsed?: boolean
          wiedza_page_size?: number | null
        }
        Update: {
          center?: string | null
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          legend_collapsed?: boolean
          wiedza_page_size?: number | null
        }
        Relationships: []
      }
      protocols: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          name: string
          sequence: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          name: string
          sequence?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          name?: string
          sequence?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      secret_pdf_audit_log: {
        Row: {
          admin_check: string
          bucket: string
          created_at: string
          error_code: string | null
          id: string
          ip_address: string | null
          object_path: string
          success: boolean
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          admin_check: string
          bucket: string
          created_at?: string
          error_code?: string | null
          id?: string
          ip_address?: string | null
          object_path: string
          success?: boolean
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          admin_check?: string
          bucket?: string
          created_at?: string
          error_code?: string | null
          id?: string
          ip_address?: string | null
          object_path?: string
          success?: boolean
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      security_audit_entries: {
        Row: {
          client_identifier: string | null
          created_at: string
          event_type: string
          forwarded_for: string | null
          id: string
          message: string
          metadata: Json | null
          method: string | null
          path: string | null
          rule_name: string | null
          severity: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          client_identifier?: string | null
          created_at?: string
          event_type: string
          forwarded_for?: string | null
          id?: string
          message: string
          metadata?: Json | null
          method?: string | null
          path?: string | null
          rule_name?: string | null
          severity?: string
          user_agent?: string | null
        }
        Update: {
          client_identifier?: string | null
          created_at?: string
          event_type?: string
          forwarded_for?: string | null
          id?: string
          message?: string
          metadata?: Json | null
          method?: string | null
          path?: string | null
          rule_name?: string | null
          severity?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      seo_daily_snapshots: {
        Row: {
          competition: number | null
          cpc: number | null
          created_at: string
          database_code: string
          difficulty: number | null
          id: string
          keyword: string
          raw: Json | null
          search_volume: number | null
          snapshot_date: string
        }
        ComputedFields: never
        Insert: {
          competition?: number | null
          cpc?: number | null
          created_at?: string
          database_code?: string
          difficulty?: number | null
          id?: string
          keyword: string
          raw?: Json | null
          search_volume?: number | null
          snapshot_date?: string
        }
        Update: {
          competition?: number | null
          cpc?: number | null
          created_at?: string
          database_code?: string
          difficulty?: number | null
          id?: string
          keyword?: string
          raw?: Json | null
          search_volume?: number | null
          snapshot_date?: string
        }
        Relationships: []
      }
      seo_report_runs: {
        Row: {
          created_at: string
          duration_ms: number | null
          email_recipient: string | null
          email_sent: boolean
          error_message: string | null
          id: string
          keywords_count: number
          keywords_failed: number
          run_date: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_ms?: number | null
          email_recipient?: string | null
          email_sent?: boolean
          error_message?: string | null
          id?: string
          keywords_count?: number
          keywords_failed?: number
          run_date?: string
        }
        Update: {
          created_at?: string
          duration_ms?: number | null
          email_recipient?: string | null
          email_sent?: boolean
          error_message?: string | null
          id?: string
          keywords_count?: number
          keywords_failed?: number
          run_date?: string
        }
        Relationships: []
      }
      skin_analysis_sessions: {
        Row: {
          analysis: Json | null
          created_at: string
          error_message: string | null
          id: string
          image_mime: string | null
          image_path: string | null
          image_size_bytes: number | null
          input_meta: NonNullable<Json>
          llm_model: string | null
          llm_provider: string | null
          llm_tier: string | null
          photo_quality_issues: Json | null
          photo_quality_score: number | null
          photo_quality_status: string | null
          report_generated_at: string | null
          report_path: string | null
          source: string
          status: string
          total_latency_ms: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          analysis?: Json | null
          created_at?: string
          error_message?: string | null
          id?: string
          image_mime?: string | null
          image_path?: string | null
          image_size_bytes?: number | null
          input_meta?: NonNullable<Json>
          llm_model?: string | null
          llm_provider?: string | null
          llm_tier?: string | null
          photo_quality_issues?: Json | null
          photo_quality_score?: number | null
          photo_quality_status?: string | null
          report_generated_at?: string | null
          report_path?: string | null
          source: string
          status: string
          total_latency_ms?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          analysis?: Json | null
          created_at?: string
          error_message?: string | null
          id?: string
          image_mime?: string | null
          image_path?: string | null
          image_size_bytes?: number | null
          input_meta?: NonNullable<Json>
          llm_model?: string | null
          llm_provider?: string | null
          llm_tier?: string | null
          photo_quality_issues?: Json | null
          photo_quality_score?: number | null
          photo_quality_status?: string | null
          report_generated_at?: string | null
          report_path?: string | null
          source?: string
          status?: string
          total_latency_ms?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      skin_dermatoscopy_photos: {
        Row: {
          created_at: string
          id: string
          image_path: string
          light: string | null
          note: string | null
          scan_id: string
          thumb_path: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          image_path: string
          light?: string | null
          note?: string | null
          scan_id: string
          thumb_path?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          image_path?: string
          light?: string | null
          note?: string | null
          scan_id?: string
          thumb_path?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "skin_dermatoscopy_photos_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "skin_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      skin_documents: {
        Row: {
          created_at: string
          description: string | null
          file_name: string
          id: string
          mime_type: string | null
          owner_id: string
          size_bytes: number | null
          storage_path: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          file_name: string
          id?: string
          mime_type?: string | null
          owner_id: string
          size_bytes?: number | null
          storage_path: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          file_name?: string
          id?: string
          mime_type?: string | null
          owner_id?: string
          size_bytes?: number | null
          storage_path?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      skin_eval_results: {
        Row: {
          case_id: string
          created_at: string
          device_jaccard: number | null
          diff: Json | null
          error: string | null
          generated_plan: Json | null
          gold_plan_snapshot: Json | null
          id: string
          order_tau: number | null
          param_match: number | null
          run_id: string
          score: number | null
        }
        ComputedFields: never
        Insert: {
          case_id: string
          created_at?: string
          device_jaccard?: number | null
          diff?: Json | null
          error?: string | null
          generated_plan?: Json | null
          gold_plan_snapshot?: Json | null
          id?: string
          order_tau?: number | null
          param_match?: number | null
          run_id: string
          score?: number | null
        }
        Update: {
          case_id?: string
          created_at?: string
          device_jaccard?: number | null
          diff?: Json | null
          error?: string | null
          generated_plan?: Json | null
          gold_plan_snapshot?: Json | null
          id?: string
          order_tau?: number | null
          param_match?: number | null
          run_id?: string
          score?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "skin_eval_results_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "skin_training_cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "skin_eval_results_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "skin_eval_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      skin_eval_runs: {
        Row: {
          avg_device_jaccard: number | null
          avg_order_tau: number | null
          avg_param_match: number | null
          avg_score: number | null
          case_count: number
          created_at: string
          created_by: string
          done_count: number
          finished_at: string | null
          id: string
          model: string | null
          notes: string | null
          prompt_version: string | null
          started_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avg_device_jaccard?: number | null
          avg_order_tau?: number | null
          avg_param_match?: number | null
          avg_score?: number | null
          case_count?: number
          created_at?: string
          created_by: string
          done_count?: number
          finished_at?: string | null
          id?: string
          model?: string | null
          notes?: string | null
          prompt_version?: string | null
          started_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          avg_device_jaccard?: number | null
          avg_order_tau?: number | null
          avg_param_match?: number | null
          avg_score?: number | null
          case_count?: number
          created_at?: string
          created_by?: string
          done_count?: number
          finished_at?: string | null
          id?: string
          model?: string | null
          notes?: string | null
          prompt_version?: string | null
          started_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      skin_scan_diagnoses: {
        Row: {
          code: string | null
          created_at: string
          id: string
          phenotype: string | null
          result: Json | null
          scan_id: string
          symptoms: Json | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code?: string | null
          created_at?: string
          id?: string
          phenotype?: string | null
          result?: Json | null
          scan_id: string
          symptoms?: Json | null
          user_id: string
        }
        Update: {
          code?: string | null
          created_at?: string
          id?: string
          phenotype?: string | null
          result?: Json | null
          scan_id?: string
          symptoms?: Json | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "skin_scan_diagnoses_scan_id_fkey"
            columns: ["scan_id"]
            isOneToOne: false
            referencedRelation: "skin_scans"
            referencedColumns: ["id"]
          },
        ]
      }
      skin_scans: {
        Row: {
          created_at: string
          crop_height: number | null
          crop_width: number | null
          crop_x: number | null
          crop_y: number | null
          id: string
          image_path: string
          raw_height: number | null
          raw_image_path: string | null
          raw_width: number | null
          result: Json | null
          rotation: number | null
          symptoms: Json | null
          updated_at: string
          user_id: string
          zoom: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          crop_height?: number | null
          crop_width?: number | null
          crop_x?: number | null
          crop_y?: number | null
          id?: string
          image_path: string
          raw_height?: number | null
          raw_image_path?: string | null
          raw_width?: number | null
          result?: Json | null
          rotation?: number | null
          symptoms?: Json | null
          updated_at?: string
          user_id: string
          zoom?: number | null
        }
        Update: {
          created_at?: string
          crop_height?: number | null
          crop_width?: number | null
          crop_x?: number | null
          crop_y?: number | null
          id?: string
          image_path?: string
          raw_height?: number | null
          raw_image_path?: string | null
          raw_width?: number | null
          result?: Json | null
          rotation?: number | null
          symptoms?: Json | null
          updated_at?: string
          user_id?: string
          zoom?: number | null
        }
        Relationships: []
      }
      skin_training_cases: {
        Row: {
          age: number | null
          contraindications: NonNullable<Json>
          created_at: string
          created_by: string
          duration_days: number | null
          embedded_at: string | null
          embedding: string | null
          embedding_model: string | null
          embedding_text: string | null
          fitzpatrick: number | null
          free_text: string | null
          gold_plan: Json | null
          id: string
          is_few_shot_example: boolean
          location: string | null
          main_problem: string | null
          meds: NonNullable<Json>
          prior_treatments: string | null
          scan_ids: string[]
          season: string | null
          sex: string | null
          source_visit_id: string | null
          status: Database["public"]["Enums"]["skin_case_status"]
          symptoms: NonNullable<Json>
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          age?: number | null
          contraindications?: NonNullable<Json>
          created_at?: string
          created_by: string
          duration_days?: number | null
          embedded_at?: string | null
          embedding?: string | null
          embedding_model?: string | null
          embedding_text?: string | null
          fitzpatrick?: number | null
          free_text?: string | null
          gold_plan?: Json | null
          id?: string
          is_few_shot_example?: boolean
          location?: string | null
          main_problem?: string | null
          meds?: NonNullable<Json>
          prior_treatments?: string | null
          scan_ids?: string[]
          season?: string | null
          sex?: string | null
          source_visit_id?: string | null
          status?: Database["public"]["Enums"]["skin_case_status"]
          symptoms?: NonNullable<Json>
          title?: string | null
          updated_at?: string
        }
        Update: {
          age?: number | null
          contraindications?: NonNullable<Json>
          created_at?: string
          created_by?: string
          duration_days?: number | null
          embedded_at?: string | null
          embedding?: string | null
          embedding_model?: string | null
          embedding_text?: string | null
          fitzpatrick?: number | null
          free_text?: string | null
          gold_plan?: Json | null
          id?: string
          is_few_shot_example?: boolean
          location?: string | null
          main_problem?: string | null
          meds?: NonNullable<Json>
          prior_treatments?: string | null
          scan_ids?: string[]
          season?: string | null
          sex?: string | null
          source_visit_id?: string | null
          status?: Database["public"]["Enums"]["skin_case_status"]
          symptoms?: NonNullable<Json>
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "skin_training_cases_source_visit_id_fkey"
            columns: ["source_visit_id"]
            isOneToOne: false
            referencedRelation: "visits"
            referencedColumns: ["id"]
          },
        ]
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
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
          role: Database["public"]["Enums"]["app_role"]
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
      vascular_plans: {
        Row: {
          code: string
          created_at: string
          grade: string
          id: string
          input: NonNullable<Json>
          malassezia: string
          plan: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code?: string
          created_at?: string
          grade: string
          id?: string
          input?: NonNullable<Json>
          malassezia?: string
          plan?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          code?: string
          created_at?: string
          grade?: string
          id?: string
          input?: NonNullable<Json>
          malassezia?: string
          plan?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      visits: {
        Row: {
          client_name: string
          client_notes: string | null
          created_at: string
          id: string
          operator_id: string
          parameters: NonNullable<Json>
          protocol_id: string | null
          reaction_10min: Json | null
          reaction_20min: Json | null
          reaction_immediate: Json | null
          share_token: string
        }
        ComputedFields: never
        Insert: {
          client_name: string
          client_notes?: string | null
          created_at?: string
          id?: string
          operator_id: string
          parameters?: NonNullable<Json>
          protocol_id?: string | null
          reaction_10min?: Json | null
          reaction_20min?: Json | null
          reaction_immediate?: Json | null
          share_token?: string
        }
        Update: {
          client_name?: string
          client_notes?: string | null
          created_at?: string
          id?: string
          operator_id?: string
          parameters?: NonNullable<Json>
          protocol_id?: string | null
          reaction_10min?: Json | null
          reaction_20min?: Json | null
          reaction_immediate?: Json | null
          share_token?: string
        }
        Relationships: [
          {
            foreignKeyName: "visits_protocol_id_fkey"
            columns: ["protocol_id"]
            isOneToOne: false
            referencedRelation: "protocols"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      get_email_dlq: { Args: { _limit?: number }; Returns: Json }
      get_email_status: {
        Args: { _hours?: number; _limit?: number }
        Returns: Json
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      match_skin_training_cases: {
        Args: {
          match_count?: number
          min_similarity?: number
          only_gold?: boolean
          query_embedding: string
        }
        Returns: {
          fitzpatrick: number
          free_text: string
          gold_plan: Json
          id: string
          location: string
          main_problem: string
          similarity: number
          status: Database["public"]["Enums"]["skin_case_status"]
          symptoms: Json
          title: string
        }[]
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      retry_email_dlq: {
        Args: { _msg_id: number; _queue_name: string }
        Returns: Json
      }
    }
    Enums: {
      app_role: "admin" | "operator"
      device_kind: "cl300" | "pico" | "plasma"
      skin_case_status: "draft" | "validated" | "gold"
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
    Enums: {
      app_role: ["admin", "operator"],
      device_kind: ["cl300", "pico", "plasma"],
      skin_case_status: ["draft", "validated", "gold"],
    },
  },
} as const
