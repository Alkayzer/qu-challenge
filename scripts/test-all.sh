#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")"/.. && pwd)"

echo "[1/2] Server tests"
(cd "$ROOT_DIR/server" && npm run test --silent -- --run)

echo "[2/2] Client tests"
(cd "$ROOT_DIR/client" && npm run test --silent -- --run)

echo "All tests passed." 