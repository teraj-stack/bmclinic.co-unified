CREATE OR REPLACE FUNCTION public.get_email_dlq(_limit integer DEFAULT 100)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pgmq
AS $$
DECLARE
  _caller uuid := auth.uid();
  _safe_limit integer := LEAST(GREATEST(_limit, 1), 500);
  _items jsonb := '[]'::jsonb;
  _queue text;
  _rows jsonb;
BEGIN
  IF _caller IS NULL THEN
    RAISE EXCEPTION 'unauthenticated' USING ERRCODE = '42501';
  END IF;
  IF NOT public.has_role(_caller, 'admin') THEN
    RAISE EXCEPTION 'forbidden' USING ERRCODE = '42501';
  END IF;

  FOR _queue IN
    SELECT queue_name FROM pgmq.list_queues() WHERE queue_name LIKE '%_dlq'
  LOOP
    BEGIN
      EXECUTE format(
        $q$
        WITH msgs AS (
          SELECT msg_id, read_ct, enqueued_at, vt, message
          FROM pgmq.q_%I
          ORDER BY enqueued_at DESC
          LIMIT %s
        )
        SELECT COALESCE(jsonb_agg(jsonb_build_object(
          'queue_name', %L,
          'msg_id', m.msg_id,
          'read_ct', m.read_ct,
          'enqueued_at', m.enqueued_at,
          'message_id', COALESCE(m.message->>'message_id', m.message->>'idempotency_key'),
          'template_name', COALESCE(m.message->>'template_name', m.message->>'template', m.message->>'action_type'),
          'recipient_email', COALESCE(m.message->>'to', m.message->>'recipient_email', m.message->'payload'->>'to'),
          'subject', COALESCE(m.message->>'subject', m.message->'payload'->>'subject'),
          'last_error', l.error_message,
          'last_status', l.status,
          'last_status_at', l.created_at,
          'payload_preview', left(m.message::text, 500)
        ) ORDER BY m.enqueued_at DESC), '[]'::jsonb)
        FROM msgs m
        LEFT JOIN LATERAL (
          SELECT error_message, status, created_at
          FROM public.email_send_log
          WHERE message_id IS NOT NULL
            AND message_id = COALESCE(m.message->>'message_id', m.message->>'idempotency_key')
          ORDER BY created_at DESC
          LIMIT 1
        ) l ON true
        $q$,
        _queue, _safe_limit, _queue
      )
      INTO _rows;
      _items := _items || COALESCE(_rows, '[]'::jsonb);
    EXCEPTION WHEN OTHERS THEN
      -- pomiń uszkodzoną/zniknieta kolejkę
      NULL;
    END;
  END LOOP;

  RETURN jsonb_build_object(
    'generated_at', now(),
    'items', _items
  );
END;
$$;

REVOKE ALL ON FUNCTION public.get_email_dlq(integer) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_email_dlq(integer) TO authenticated;