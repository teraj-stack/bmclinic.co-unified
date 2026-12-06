
-- ============================================================
-- patient_qualification_intakes
-- ============================================================
CREATE TABLE public.patient_qualification_intakes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_uuid uuid,
  consultation_share_token varchar(64),
  phototype text NOT NULL DEFAULT 'unknown'
    CHECK (phototype IN ('I','II','III','IV','V','VI','unknown')),
  pregnancy_or_lactation_status text NOT NULL DEFAULT 'unknown'
    CHECK (pregnancy_or_lactation_status IN ('none','pregnant','lactating','unknown')),
  active_skin_conditions jsonb NOT NULL DEFAULT '[]'::jsonb,
  medications jsonb NOT NULL DEFAULT '[]'::jsonb,
  recent_treatments jsonb NOT NULL DEFAULT '[]'::jsonb,
  reactive_skin_signals jsonb NOT NULL DEFAULT '[]'::jsonb,
  implants jsonb NOT NULL DEFAULT '[]'::jsonb,
  tendencies jsonb NOT NULL DEFAULT '[]'::jsonb,
  notes jsonb NOT NULL DEFAULT '{}'::jsonb,
  pre_procedure_checklist jsonb NOT NULL DEFAULT '{}'::jsonb,
  safety_evaluation jsonb NOT NULL DEFAULT '{}'::jsonb,
  risk_score integer NOT NULL DEFAULT 0,
  risk_level text NOT NULL DEFAULT 'low'
    CHECK (risk_level IN ('low','medium','high')),
  created_by_user_id uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_patient_qual_intakes_patient_uuid
  ON public.patient_qualification_intakes (patient_uuid);
CREATE INDEX idx_patient_qual_intakes_share_token
  ON public.patient_qualification_intakes (consultation_share_token);

GRANT ALL ON public.patient_qualification_intakes TO service_role;
ALTER TABLE public.patient_qualification_intakes ENABLE ROW LEVEL SECURITY;
-- No policies for anon/authenticated → server-only access via service_role.

-- ============================================================
-- consultation_shares
-- ============================================================
CREATE TABLE public.consultation_shares (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  share_token varchar(64) NOT NULL UNIQUE,
  image_url text NOT NULL,
  photo_guidelines jsonb NOT NULL DEFAULT '[]'::jsonb,
  analysis_json jsonb NOT NULL,
  protocol_skin_profile text NOT NULL
    CHECK (protocol_skin_profile IN (
      'reactive_vascular','acne_inflamed','dry_dehydrated','mature_lax','texture_scarring'
    )),
  protocol_downtime_tolerance text NOT NULL
    CHECK (protocol_downtime_tolerance IN ('minimal','short','moderate')),
  selected_protocol_id varchar(128),
  branch_name varchar(160) NOT NULL,
  branch_logo_url text,
  branch_contact_phone varchar(64) NOT NULL,
  branch_contact_email varchar(191) NOT NULL,
  branch_contact_address text NOT NULL,
  patient_uuid uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX idx_consultation_shares_patient_uuid_created_at
  ON public.consultation_shares (patient_uuid, created_at DESC);

GRANT ALL ON public.consultation_shares TO service_role;
ALTER TABLE public.consultation_shares ENABLE ROW LEVEL SECURITY;
-- No policies → server-only; share-token reads will go through a server fn.

-- ============================================================
-- photo_quality_audit_entries
-- ============================================================
CREATE TABLE public.photo_quality_audit_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  request_id varchar(64) NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),

  decision text NOT NULL CHECK (decision IN (
    'accepted',
    'rejected_photo_quality',
    'rejected_consent',
    'rejected_cosmetics_review',
    'rejected_llm_error',
    'rejected_other'
  )),
  error_message text,

  source text NOT NULL CHECK (source IN ('camera','upload')),
  provider varchar(32),
  tier text CHECK (tier IN ('default','premium')),
  model varchar(128),

  photo_quality_score integer,
  photo_quality_status varchar(16),
  photo_quality_issues jsonb,

  live_guidance_score integer,
  distance_cm integer,
  pose_yaw_degrees integer,    -- scaled ×10
  pose_pitch_degrees integer,  -- scaled ×10
  pose_roll_degrees integer,   -- scaled ×10
  cosmetics_confidence integer, -- scaled ×1000
  cosmetics_detected_kinds jsonb,
  color_temperature_kelvin integer,
  color_card_detected boolean,

  pre_llm_latency_ms integer,
  llm_latency_ms integer,
  total_latency_ms integer,

  client_identifier varchar(128),
  user_agent varchar(512),
  forwarded_for varchar(255),
  path varchar(255)
);

CREATE INDEX idx_pq_audit_created_at
  ON public.photo_quality_audit_entries (created_at DESC);
CREATE INDEX idx_pq_audit_decision_created_at
  ON public.photo_quality_audit_entries (decision, created_at DESC);
CREATE INDEX idx_pq_audit_provider_tier
  ON public.photo_quality_audit_entries (provider, tier);
CREATE INDEX idx_pq_audit_request_id
  ON public.photo_quality_audit_entries (request_id);

GRANT ALL ON public.photo_quality_audit_entries TO service_role;
ALTER TABLE public.photo_quality_audit_entries ENABLE ROW LEVEL SECURITY;
-- No policies → server-only audit log.

-- ============================================================
-- updated_at triggers
-- ============================================================
CREATE TRIGGER trg_patient_qual_intakes_updated_at
  BEFORE UPDATE ON public.patient_qualification_intakes
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

CREATE TRIGGER trg_consultation_shares_updated_at
  BEFORE UPDATE ON public.consultation_shares
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
