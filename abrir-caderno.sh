#!/usr/bin/env bash
# Inicia o Caderno CFS PMESP em http://localhost:8765 (necessário para o embed do YouTube funcionar sem Erro 153)
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
PORT=8765

cd "$DIR"
echo "Iniciando Caderno CFS PMESP em http://localhost:$PORT ..."
(sleep 1 && xdg-open "http://localhost:$PORT" >/dev/null 2>&1 &)
exec python3 -m http.server "$PORT" --bind 127.0.0.1
