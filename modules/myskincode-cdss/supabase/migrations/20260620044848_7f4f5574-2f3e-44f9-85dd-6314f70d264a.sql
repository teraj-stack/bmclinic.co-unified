CREATE OR REPLACE FUNCTION public.get_email_status(_hours integer DEFAULT 24, _limit integer DEFAULT 50)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pgmq, cron
AS $$
DECLARE
  _caller uuid := auth.uid();
  _result jsonb;
  _queues jsonb;
  _stats jsonb;
  _recent jsonb;
  _cron_runs jsonb;
  _cron_info jsonb;
  _since timestamptz := now() - make_interval(hours => GREATEST(_hours, 1));
  _safe_limit integer := LEAST(GREATEST(_limit, 1), 200);
BEGIN
  IF _caller IS NULL THEN
    RAISE EXCEPTION 'unauthenticated' USING ERRCODE = '42501';
  END IF;
  IF NOT public.has_role(_caller, 'admin') THEN
    RAISE EXCEPTION 'forbidden' USING ERRCODE = '42501';
  END IF;

  -- Kolejki pgmq (auth + transactional + dlq)
  SELECT jsonb_agg(jsonb_build_object(
    'queue_name', queue_name,
    'queue_length', queue_length,
    'total_messages', total_messages
  ) ORDER BY queue_name)
  INTO _queues
  FROM pgmq.metrics_all();

  -- Statystyki w oknie czasu (deduplikacja po message_id)
  WITH latest AS (
    SELECT DISTINCT ON (message_id) message_id, status, created_at
    FROM public.email_send_log
    WHERE message_id IS NOT NULL
    ORDER BY message_id, created_at DESC
  ),
  windowed AS (
    SELECT status FROM latest WHERE created_at >= _since
  )
  SELECT jsonb_build_object(
    'total', count(*),
    'pending', count(*) FILTER (WHERE status = 'pending'),
    'sent', count(*) FILTER (WHERE status = 'sent'),
    'failed', count(*) FILTER (WHERE status IN ('failed','dlq')),
    'suppressed', count(*) FILTER (WHERE status = 'suppressed'),
    'bounced', count(*) FILTER (WHERE status = 'bounced'),
    'complained', count(*) FILTER (WHERE status = 'complained')
  )
  INTO _stats
  FROM windowed;

  -- Ostatnie wpisy (deduplikacja po message_id)
  WITH latest AS (
    SELECT DISTINCT ON (message_id) message_id, template_name, recipient_email, status, error_message, created_at
    FROM public.email_send_log
    WHERE message_id IS NOT NULL AND created_at >= _since
    ORDER BY message_id, created_at DESC
  )
  SELECT COALESCE(jsonb_agg(jsonb_build_object(
    'message_id', message_id,
    'template_name', template_name,
    'recipient_email', recipient_email,
    'status', status,
    'error_message', error_message,
    'created_at', created_at
  ) ORDER BY created_at DESC), '[]'::jsonb)
  INTO _recent
  FROM (SELECT * FROM latest ORDER BY created_at DESC LIMIT _safe_limit) s;

  -- Ostatnie uruchomienia cron procesującego kolejkę
  SELECT COALESCE(jsonb_agg(jsonb_build_object(
    'start_time', start_time,
    'end_time', end_time,
    'status', status,
    'return_message', return_message
  ) ORDER BY start_time DESC), '[]'::jsonb)
  INTO _cron_runs
  FROM (
    SELECT start_time, end_time, status, return_message
    FROM cron.job_run_details
    WHERE jobid IN (SELECT jobid FROM cron.job WHERE jobname IN ('process-email-queue','process_email_queue'))
    ORDER BY start_time DESC
    LIMIT 10
  ) r;

  SELECT jsonb_build_object(
    'jobname', jobname,
    'schedule', schedule,
    'active', active
  )
  INTO _cron_info
  FROM cron.job
  WHERE jobname IN ('process-email-queue','process_email_queue')
  LIMIT 1;

  _result := jsonb_build_object(
    'window_hours', _hours,
    'generated_at', now(),
    'queues', COALESCE(_queues, '[]'::jsonb),
    'stats', COALESCE(_stats, '{}'::jsonb),
    'recent', _recent,
    'cron_job', _cron_info,
    'cron_runs', _cron_runs
  );

  RETURN _result;
END;
$$;

REVOKE ALL ON FUNCTION public.get_email_status(integer, integer) FROM public;
GRANT EXECUTE ON FUNCTION public.get_email_status(integer, integer) TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_email_status(integer, integer) TO service_role;