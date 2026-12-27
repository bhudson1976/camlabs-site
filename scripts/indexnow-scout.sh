#!/usr/bin/env bash
# Submit all redactlyscout.com sitemap URLs to IndexNow (Bing, Yandex, Seznam, Naver).
set -euo pipefail

KEY="d68e6e13d135f88a7bea04949d53f0e6"
SITEMAP="$(dirname "$0")/../sites/redactlyscout/public/sitemap.xml"

URLS=$(sed -n 's/.*<loc>\([^<]*\)<\/loc>.*/\1/p' "$SITEMAP" | jq -R . | jq -s .)

curl -s -w "\nHTTP %{http_code}\n" \
  -X POST "https://api.indexnow.org/indexnow" \
  -H "Content-Type: application/json" \
  -d "{
    \"host\": \"redactlyscout.com\",
    \"key\": \"$KEY\",
    \"keyLocation\": \"https://redactlyscout.com/$KEY.txt\",
    \"urlList\": $URLS
  }"
