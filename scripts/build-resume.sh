#!/bin/sh
# Renders resume/resume.html to public/arthur-baduyen-resume-2026.pdf with headless Chrome.
# Usage: CHROME_PATH="/path/to/Google Chrome" sh scripts/build-resume.sh
set -eu

root="$(cd "$(dirname "$0")/.." && pwd)"
chrome="${CHROME_PATH:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
out="${1:-$root/public/arthur-baduyen-resume-2026.pdf}"

"$chrome" \
  --headless \
  --disable-gpu \
  --no-pdf-header-footer \
  --allow-file-access-from-files \
  --virtual-time-budget=5000 \
  --print-to-pdf="$out" \
  "file://$root/resume/resume.html"

echo "Wrote $out"
