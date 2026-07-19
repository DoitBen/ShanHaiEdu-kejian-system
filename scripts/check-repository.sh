#!/usr/bin/env bash
set -euo pipefail

repo_root=$(git rev-parse --show-toplevel)
cd "$repo_root"

if command -v python3 >/dev/null 2>&1 && python3 -c 'import sys; raise SystemExit(sys.version_info < (3, 10))' >/dev/null 2>&1; then
  python_cmd=(python3)
elif command -v py >/dev/null 2>&1 && py -3 -c 'import sys; raise SystemExit(sys.version_info < (3, 10))' >/dev/null 2>&1; then
  python_cmd=(py -3)
elif command -v python >/dev/null 2>&1 && python -c 'import sys; raise SystemExit(sys.version_info < (3, 10))' >/dev/null 2>&1; then
  python_cmd=(python)
else
  echo "Python 3.10 or newer is required to validate the repository" >&2
  exit 1
fi

git diff --check
"${python_cmd[@]}" scripts/check_repository.py
"${python_cmd[@]}" scripts/build_frontend_package.py --check

export NPM_CONFIG_CACHE=${SHANHAI_NPM_CACHE:-${TMPDIR:-/tmp}/shanhaiedu-npm-cache}
mkdir -p "$NPM_CONFIG_CACHE"

npm exec --yes --package=@redocly/cli@2.39.0 -- \
  redocly lint contracts/api-surface.openapi.yaml

npm exec --yes --package=ajv-cli@5.0.0 --package=ajv-formats@3.0.1 -- \
  ajv compile --spec=draft2020 -c ajv-formats -s 'contracts/*.schema.json'

echo "repository contracts, documents, checksums and archive are valid"
