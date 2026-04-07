
CREATE TABLE public.urge_surf_sessions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  body_location TEXT,
  sensation_description TEXT,
  reflection_note TEXT,
  completed BOOLEAN NOT NULL DEFAULT false
);

ALTER TABLE public.urge_surf_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert sessions" ON public.urge_surf_sessions FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can read sessions" ON public.urge_surf_sessions FOR SELECT USING (true);
CREATE POLICY "Anyone can update sessions" ON public.urge_surf_sessions FOR UPDATE USING (true);
