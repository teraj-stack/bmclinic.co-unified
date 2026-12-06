
ALTER TABLE public.msc_step_statuses REPLICA IDENTITY FULL;
ALTER PUBLICATION supabase_realtime ADD TABLE public.msc_step_statuses;
