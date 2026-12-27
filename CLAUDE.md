After every Firebase deploy of camlabs-site, run scripts/indexnow.sh and report the HTTP status (200 or 202 = success).

After every Firebase deploy of the Redactly Scout site (hosting:scout), run scripts/indexnow-scout.sh and report the HTTP status (200 or 202 = success).

After every Firebase deploy of the Redactly AI site (hosting:redactlyai), run scripts/indexnow-redactlyai.sh and report the HTTP status (200 or 202 = success).
The Redactly AI pages live in sites/redactlyai/public (built from the old public/redactly by ~/RedactlyQA/build_redactlyai.py; edit sites/redactlyai/public directly now). camlabs.ai/redactly/* redirects there.
