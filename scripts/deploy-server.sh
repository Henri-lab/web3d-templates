#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SERVER="${WEB_LAB_SERVER:-root@47.252.75.227}"
SSH_KEY="${WEB_LAB_SSH_KEY:-$HOME/.ssh/id_ed25519}"
REMOTE_DIR="/opt/web-lab"
STAMP="$(date +%Y%m%d%H%M%S)"
ARCHIVE="/private/tmp/web-lab-studio-${STAMP}.tgz"
STAGE="${REMOTE_DIR}.deploy.${STAMP}"
BACKUP="${REMOTE_DIR}.prev"

cleanup() {
  rm -f "$ARCHIVE"
}
trap cleanup EXIT

cd "$ROOT_DIR"

npm run build -- --base=/lab/

COPYFILE_DISABLE=1 tar \
  --exclude='._*' \
  -czf "$ARCHIVE" \
  dist \
  deploy

scp -i "$SSH_KEY" "$ARCHIVE" "${SERVER}:/tmp/web-lab-studio-${STAMP}.tgz"

ssh -i "$SSH_KEY" "$SERVER" \
  "REMOTE_DIR='$REMOTE_DIR' STAGE='$STAGE' BACKUP='$BACKUP' STAMP='$STAMP' bash -s" <<'REMOTE'
set -euo pipefail

mkdir -p "$STAGE"
tar xzf "/tmp/web-lab-studio-${STAMP}.tgz" -C "$STAGE"

if ! docker network inspect edge >/dev/null 2>&1; then
  echo "Docker network 'edge' is missing" >&2
  exit 1
fi

(
  cd "$STAGE"
  docker compose -f deploy/docker-compose.prod.yml build
)

rm -rf "$BACKUP"
if [ -d "$REMOTE_DIR" ]; then
  mv "$REMOTE_DIR" "$BACKUP"
fi
mv "$STAGE" "$REMOTE_DIR"

if ! (
  cd "$REMOTE_DIR"
  docker compose -f deploy/docker-compose.prod.yml up -d --no-build
); then
  if [ -d "$BACKUP" ]; then
    rm -rf "$REMOTE_DIR"
    mv "$BACKUP" "$REMOTE_DIR"
    (
      cd "$REMOTE_DIR"
      docker compose -f deploy/docker-compose.prod.yml up -d --no-build
    )
  fi
  exit 1
fi

rm -f "/tmp/web-lab-studio-${STAMP}.tgz"
REMOTE

echo "Uploaded and started web-lab-web on ${SERVER}."
