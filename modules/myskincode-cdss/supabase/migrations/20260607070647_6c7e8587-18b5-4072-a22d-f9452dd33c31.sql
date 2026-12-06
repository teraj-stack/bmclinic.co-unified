CREATE TABLE public.device_log_samples (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  operator_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  device_id TEXT NOT NULL,
  wavelength_nm INTEGER NOT NULL CHECK (wavelength_nm BETWEEN 200 AND 1500),
  power_mw NUMERIC(10,3) NOT NULL CHECK (power_mw >= 0),
  temperature_c NUMERIC(6,2),
  recorded_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX device_log_samples_device_idx ON public.device_log_samples (device_id);
CREATE INDEX device_log_samples_wavelength_idx ON public.device_log_samples (wavelength_nm);
CREATE INDEX device_log_samples_recorded_idx ON public.device_log_samples (recorded_at DESC);

GRANT SELECT ON public.device_log_samples TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.device_log_samples TO authenticated;
GRANT ALL ON public.device_log_samples TO service_role;

ALTER TABLE public.device_log_samples ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read device log samples"
  ON public.device_log_samples FOR SELECT
  USING (true);

CREATE POLICY "Authenticated operators can insert their own samples"
  ON public.device_log_samples FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = operator_id);

CREATE POLICY "Operators can update their own samples"
  ON public.device_log_samples FOR UPDATE
  TO authenticated
  USING (auth.uid() = operator_id OR public.has_role(auth.uid(), 'admin'))
  WITH CHECK (auth.uid() = operator_id OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Operators can delete their own samples; admin all"
  ON public.device_log_samples FOR DELETE
  TO authenticated
  USING (auth.uid() = operator_id OR public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER device_log_samples_touch_updated_at
  BEFORE UPDATE ON public.device_log_samples
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();