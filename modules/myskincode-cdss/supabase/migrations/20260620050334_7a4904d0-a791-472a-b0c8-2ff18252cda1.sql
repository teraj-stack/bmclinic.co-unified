CREATE OR REPLACE FUNCTION public.retry_email_dlq(_queue_name text, _msg_id bigint)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pgmq
AS $$
DECLARE
  _caller uuid := auth.uid();
  _source text;
  _payload jsonb;
  _new_id bigint;
  _sql text;
BEGIN
  IF _caller IS NULL THEN
    RAISE EXCEPTION 'unauthenticated' USING ERRCODE = '42501';
  END IF;
  IF NOT public.has_role(_caller, 'admin') THEN
    RAISE EXCEPTION 'forbidden' USING ERRCODE = '42501';
  END IF;

  IF _queue_name IS NULL OR _queue_name !~ '^[a-z0-9_]+_dlq$' THEN
    RAISE EXCEPTION 'invalid_queue' USING ERRCODE = '22023';
  END IF;

  _source := regexp_replace(_queue_name, '_dlq$', '');

  -- Pobierz payload bezpośrednio z tabeli kolejki DLQ
  _sql := format('SELECT message FROM pgmq.q_%I WHERE msg_id = $1 LIMIT 1', _queue_name);
  EXECUTE _sql INTO _payload USING _msg_id;

  IF _payload IS NULL THEN
    RAISE EXCEPTION 'message_not_found' USING ERRCODE = 'P0002';
  END IF;

  -- Ponowne wrzucenie do oryginalnej kolejki
  SELECT pgmq.send(_source, _payload) INTO _new_id;

  -- Usuń z DLQ
  PERFORM pgmq.delete(_queue_name, _msg_id);

  RETURN jsonb_build_object(
    'ok', true,
    'source_queue', _source,
    'new_msg_id', _new_id
  );
END;
$$;

REVOKE ALL ON FUNCTION public.retry_email_dlq(text, bigint) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.retry_email_dlq(text, bigint) TO authenticated;