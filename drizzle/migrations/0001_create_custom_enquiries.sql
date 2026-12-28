CREATE TABLE public.custom_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL,
  company text NOT NULL DEFAULT '',
  email text NOT NULL,
  phone text NOT NULL DEFAULT '',
  requirement text NOT NULL,
  application text NOT NULL DEFAULT '',
  equipment_model text NOT NULL DEFAULT '',
  dimensions text NOT NULL DEFAULT '',
  material text NOT NULL DEFAULT '',
  quantity text NOT NULL DEFAULT '',
  country text NOT NULL,
  notes text NOT NULL DEFAULT '',
  files jsonb NOT NULL DEFAULT '[]'::jsonb
);
GRANT ALL ON public.custom_enquiries TO service_role;
ALTER TABLE public.custom_enquiries ENABLE ROW LEVEL SECURITY;