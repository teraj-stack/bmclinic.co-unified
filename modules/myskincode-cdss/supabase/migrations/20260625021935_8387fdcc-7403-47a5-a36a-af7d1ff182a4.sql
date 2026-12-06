
-- Przeniesienie pgvector z public do extensions
ALTER EXTENSION vector SET SCHEMA extensions;

-- Funkcje używające typów wektorowych potrzebują search_path obejmującego extensions
ALTER FUNCTION public.match_skin_training_cases(extensions.vector, integer, boolean, numeric)
  SET search_path = public, extensions;
