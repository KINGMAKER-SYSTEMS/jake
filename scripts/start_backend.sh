#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

python3 -m src.database.init_db
exec python3 -m gunicorn src.web.web_ui:app --bind "${WEB_HOST:-0.0.0.0}:${PORT:-5001}" --workers 1 --threads 4 --timeout 120
