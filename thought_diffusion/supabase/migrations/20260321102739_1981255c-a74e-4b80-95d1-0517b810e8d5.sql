
-- Activity sessions table
CREATE TABLE public.activity_sessions (
  session_id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  activity TEXT NOT NULL DEFAULT 'defusion_exercise',
  started_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  completed_at TIMESTAMP WITH TIME ZONE,
  completed BOOLEAN NOT NULL DEFAULT false,
  screens_viewed INT NOT NULL DEFAULT 0
);

ALTER TABLE public.activity_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert sessions" ON public.activity_sessions FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can view sessions" ON public.activity_sessions FOR SELECT USING (true);
CREATE POLICY "Anyone can update sessions" ON public.activity_sessions FOR UPDATE USING (true);

-- Defusion responses table
CREATE TABLE public.defusion_responses (
  response_id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id UUID NOT NULL REFERENCES public.activity_sessions(session_id) ON DELETE CASCADE,
  part TEXT NOT NULL,
  original_thought TEXT,
  defused_thought TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.defusion_responses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert responses" ON public.defusion_responses FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can view responses" ON public.defusion_responses FOR SELECT USING (true);

-- Reflections table
CREATE TABLE public.reflections (
  reflection_id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id UUID NOT NULL REFERENCES public.activity_sessions(session_id) ON DELETE CASCADE,
  feeling_after TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.reflections ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert reflections" ON public.reflections FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can view reflections" ON public.reflections FOR SELECT USING (true);
