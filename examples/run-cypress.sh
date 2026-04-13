#!/usr/bin/env bash
#
# Run the Cypress test suite.
#
# Prerequisites:
#   - Node 18+ installed
#   - A running app on http://localhost:3000
#
# Usage:
#   ./examples/run-cypress.sh            # headless
#   ./examples/run-cypress.sh --headed   # with browser UI

set -euo pipefail
cd "$(dirname "$0")/.."

echo "==> Installing dependencies..."
npm install

echo ""
echo "==> Running Cypress tests..."
npx cypress run "$@"

echo ""
echo "==> Done."
