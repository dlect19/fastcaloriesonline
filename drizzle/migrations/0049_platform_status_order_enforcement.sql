CREATE OR REPLACE FUNCTION public.platform_ordering_block_reason(p_at timestamptz DEFAULT now())
RETURNS text LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $$
DECLARE
  v_raw text; v jsonb; v_local timestamp; v_day int; v_prev int; v_min int; w jsonb; v_from int; v_to int; v_msg text;
BEGIN
  SELECT value INTO v_raw FROM public.platform_settings WHERE key = 'platform_status';
  IF v_raw IS NULL OR btrim(v_raw) = '' THEN RETURN NULL; END IF;
  BEGIN v := v_raw::jsonb; EXCEPTION WHEN others THEN RETURN NULL; END;
  IF jsonb_typeof(v->'maintenance') = 'object' AND (v->'maintenance'->>'enabled') = 'true' THEN
    v_msg := nullif(btrim(coalesce(v->'maintenance'->>'message', '')), '');
    RETURN coalesce(v_msg, 'FastCalories is under maintenance. New orders are paused for now.');
  END IF;
  IF jsonb_typeof(v->'closures') = 'object' AND (v->'closures'->>'enabled') = 'true'
     AND jsonb_typeof(v->'closures'->'windows') = 'array' THEN
    v_local := p_at AT TIME ZONE 'Africa/Lagos';
    v_day := extract(dow FROM v_local)::int;
    v_prev := (v_day + 6) % 7;
    v_min := extract(hour FROM v_local)::int * 60 + extract(minute FROM v_local)::int;
    FOR w IN SELECT * FROM jsonb_array_elements(v->'closures'->'windows') LOOP
      CONTINUE WHEN coalesce(w->>'from', '') !~ '^([01]?[0-9]|2[0-4]):[0-5][0-9]$'
                 OR coalesce(w->>'to', '') !~ '^([01]?[0-9]|2[0-4]):[0-5][0-9]$'
                 OR jsonb_typeof(w->'days') IS DISTINCT FROM 'array';
      v_from := split_part(w->>'from', ':', 1)::int * 60 + split_part(w->>'from', ':', 2)::int;
      v_to := split_part(w->>'to', ':', 1)::int * 60 + split_part(w->>'to', ':', 2)::int;
      CONTINUE WHEN v_from > 1440 OR v_to > 1440;
      IF v_to > v_from THEN
        IF EXISTS (SELECT 1 FROM jsonb_array_elements_text(w->'days') d WHERE d = v_day::text)
           AND v_min >= v_from AND v_min < v_to THEN
          v_msg := nullif(btrim(coalesce(v->'closures'->>'message', '')), '');
          RETURN coalesce(v_msg, 'All stores are closed right now. Please check back when we reopen.');
        END IF;
      ELSE
        IF (EXISTS (SELECT 1 FROM jsonb_array_elements_text(w->'days') d WHERE d = v_day::text) AND v_min >= v_from)
           OR (EXISTS (SELECT 1 FROM jsonb_array_elements_text(w->'days') d WHERE d = v_prev::text) AND v_min < v_to) THEN
          v_msg := nullif(btrim(coalesce(v->'closures'->>'message', '')), '');
          RETURN coalesce(v_msg, 'All stores are closed right now. Please check back when we reopen.');
        END IF;
      END IF;
    END LOOP;
  END IF;
  RETURN NULL;
END;
$$;

CREATE OR REPLACE FUNCTION public.enforce_platform_status_on_order()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $$
DECLARE v_reason text;
BEGIN
  -- In-store POS sales are not affected (same rule as admin store availability).
  IF NEW.pos_session_id IS NOT NULL OR NEW.channel = 'pos' THEN RETURN NEW; END IF;
  v_reason := public.platform_ordering_block_reason(now());
  IF v_reason IS NOT NULL THEN RAISE EXCEPTION 'PLATFORM_ORDERING_PAUSED: %', v_reason; END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_enforce_platform_status_on_order ON public.orders;
CREATE TRIGGER trg_enforce_platform_status_on_order
  BEFORE INSERT ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.enforce_platform_status_on_order();

INSERT INTO public.platform_settings (key, value, description)
VALUES (
  'platform_status',
  '{"maintenance":{"enabled":false,"kind":"planned","title":"Under maintenance","message":"","expected_end_at":null},"closures":{"enabled":false,"title":"Stores closed today","message":"","windows":[]}}',
  'Maintenance mode and scheduled store closures (Admin → Platform Status)'
)
ON CONFLICT (key) DO NOTHING;