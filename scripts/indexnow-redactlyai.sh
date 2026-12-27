#!/usr/bin/env bash
# Submit all redactlyai.com sitemap URLs to IndexNow (Bing, Yandex, Seznam, Naver).
set -euo pipefail

KEY="d68e6e13d135f88a7bea04949d53f0e6"
SITEMAP="$(dirname "$0")/../sites/redactlyai/public/sitemap.xml"

URLS=$(sed -n 's/.*<loc>\([^<]*\)<\/loc>.*/\1/p' "$SITEMAP" | jq -R . | jq -s .)

curl -s -w "\nHTTP %{http_code}\n" \
  -X POST "https://api.indexnow.org/indexnow" \
  -H "Content-Type: application/json" \
  -d "{
    \"host\": \"redactlyai.com\",
    \"key\": \"$KEY\",
    \"keyLocation\": \"https://redactlyai.com/$KEY.txt\",
    \"urlList\": $URLS
  }"
