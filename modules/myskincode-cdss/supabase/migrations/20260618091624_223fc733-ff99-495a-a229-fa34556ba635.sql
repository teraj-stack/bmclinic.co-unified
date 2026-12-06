
CREATE TABLE public.device_brands (
  device_id text PRIMARY KEY,
  brand_name text NOT NULL,
  logo_data_url text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.device_brands TO authenticated;
GRANT ALL ON public.device_brands TO service_role;

ALTER TABLE public.device_brands ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated can read device brands"
  ON public.device_brands FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can insert device brands"
  ON public.device_brands FOR INSERT
  TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update device brands"
  ON public.device_brands FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete device brands"
  ON public.device_brands FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER device_brands_touch_updated
  BEFORE UPDATE ON public.device_brands
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
