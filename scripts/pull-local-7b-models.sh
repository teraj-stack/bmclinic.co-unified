#!/usr/bin/env bash
set -euo pipefail

# Wyczyść ewentualne zmienne proxy z sesji IDE, aby natywny klient Go w Ollamie używał bezpośredniego TLS macOS
unset HTTP_PROXY HTTPS_PROXY ALL_PROXY NO_PROXY http_proxy https_proxy all_proxy no_proxy SSL_CERT_FILE CURL_CA_BUNDLE REQUESTS_CA_BUNDLE

export PATH="/usr/local/bin:/opt/homebrew/bin:$PATH"

if ! command -v ollama >/dev/null 2>&1; then
  echo "Brak polecenia ollama w PATH." >&2
  exit 1
fi

# Jeśli serwer Ollama nie działa w tle, uruchom go automatycznie
if ! curl -fsS http://127.0.0.1:11434/api/tags >/dev/null 2>&1; then
  echo "=== Uruchamianie serwera Ollama w tle ==="
  mkdir -p /tmp/bmclinic-stack
  nohup ollama serve >> /tmp/bmclinic-stack/ollama.log 2>&1 &
  for _ in {1..15}; do
    if curl -fsS http://127.0.0.1:11434/api/tags >/dev/null 2>&1; then
      break
    fi
    sleep 1
  done
fi

MODELS=(
  "qwen2.5-coder:7b"
  "llama3.1:8b"
)

for model in "${MODELS[@]}"; do
  echo "=== Pobieranie / wznawianie modelu: $model ==="
  ollama pull "$model"
done

echo "=== Gotowe! Zainstalowane modele w Ollamie ==="
ollama list
