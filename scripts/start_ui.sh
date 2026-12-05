#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

if [ ! -x venv/bin/python ]; then
    python3 -m venv venv
fi
venv/bin/python -m pip install -r requirements.txt
venv/bin/python -m src.database.init_db

printf 'Starting Warner Sound Tracker at http://localhost:%s\n' "${PORT:-5001}"
exec venv/bin/python -m src.web.web_ui
