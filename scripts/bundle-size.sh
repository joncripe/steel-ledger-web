set -euo pipefail

bytes=$(cat dist/assets/*.js | wc -c)

mkdir -p .metrics
cat > .metrics/bundle-size.json <<END
{
  "title": "Bundle size",
  "description": "All the app's JavaScript, before compression.",
  "unit": "bytes",
  "date": "$(date -u +%F)",
  "value": $bytes
}
END
