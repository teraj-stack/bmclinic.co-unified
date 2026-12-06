ALTER TABLE public.visits
  ADD COLUMN share_token text NOT NULL DEFAULT encode(gen_random_bytes(16), 'hex');

CREATE INDEX idx_visits_share_token ON public.visits(share_token);