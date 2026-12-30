#!/bin/bash
# Build-Skript: Generiert Build-Info und injiziert sie

BUILD_DATE=$(date -u '+%Y-%m-%d %H:%M UTC')
COMMIT_HASH=$(git rev-parse --short HEAD)

echo "Build: $BUILD_DATE ($COMMIT_HASH)"

# Erstelle eine JSON-Datei mit Build-Info
cat > public/build-info.json << EOF
{
  "date": "$BUILD_DATE",
  "hash": "$COMMIT_HASH"
}
EOF

echo "Build-Info geschrieben nach public/build-info.json"