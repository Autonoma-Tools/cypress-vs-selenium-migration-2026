#!/usr/bin/env bash
#
# Run the Selenium test suite (Mocha).
#
# Prerequisites:
#   - Node 18+ installed
#   - Google Chrome installed
#   - chromedriver in PATH (matching your Chrome version)
#   - A running app on http://localhost:3000
#   - (For the checkout test) WireMock on http://localhost:8080:
#       java -jar wiremock-standalone.jar --port 8080
#
# Usage:
#   ./examples/run-selenium.sh

set -euo pipefail
cd "$(dirname "$0")/.."

echo "==> Installing dependencies..."
npm install

echo ""
echo "==> Running Selenium tests (Mocha)..."
npx mocha 'before/**/*.test.js' --timeout 60000

echo ""
echo "==> Done."
