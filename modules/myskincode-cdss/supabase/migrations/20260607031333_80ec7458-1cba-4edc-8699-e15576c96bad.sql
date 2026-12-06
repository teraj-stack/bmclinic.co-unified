CREATE TABLE public.vascular_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  grade text NOT NULL CHECK (grade IN ('I','II','III')),
  malassezia text NOT NULL DEFAULT 'unknown' CHECK (malassezia IN ('positive','negative','unknown')),
  code text NOT NULL DEFAULT '',
  input jsonb NOT NULL DEFAULT '{}'::jsonb,
  plan jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.vascular_plans TO authenticated;
GRANT ALL ON public.vascular_plans TO service_role;

ALTER TABLE public.vascular_plans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Owners read own vascular plans"
  ON public.vascular_plans FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Owners insert own vascular plans"
  ON public.vascular_plans FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Owners update own vascular plans"
  ON public.vascular_plans FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'))
  WITH CHECK (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Owners delete own vascular plans"
  ON public.vascular_plans FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id OR public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER vascular_plans_touch_updated_at
  BEFORE UPDATE ON public.vascular_plans
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

CREATE INDEX vascular_plans_user_created_idx ON public.vascular_plans (user_id, created_at DESC);