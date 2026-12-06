-- BAZA 3 — Odseparowana Baza MySkinCode CDSS & Pasywnego Modelu Uczenia AI (PostgreSQL + pgvector)
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS msc_optical_scans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_anon_hash TEXT NOT NULL,
  msc_code TEXT NOT NULL,            -- np. V2-P1-T3 (G2) -> REM-G0
  white_card_calibrated BOOLEAN NOT NULL DEFAULT true,
  erythema_index NUMERIC(5,2),
  melanin_index NUMERIC(5,2),
  keratinization_score NUMERIC(5,2),
  embedding vector(768),             -- MedSigLIP / Qwen2.5-VL ROI vector for Few-Shot RAG
  device_protocol JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_msc_optical_scans_code ON msc_optical_scans (msc_code);
