#!/usr/bin/env bash
# Cutover / refresh edge nginx (colorsdev-site).
# Eseguire sul VPS come root.
set -euo pipefail

ROOT_CD=/root/colorsdev-site
APPS=/root/nginx-apps

mkdir -p "$ROOT_CD/nginx/apps" "$APPS" /var/www/certbot
# nginx worker deve poter attraversare /root montato come /var/www/root
chmod 711 /root

if [ -d "$ROOT_CD/nginx/apps" ]; then
  cp -f "$ROOT_CD/nginx/apps/"*.conf "$APPS/" 2>/dev/null || true
fi

cd "$ROOT_CD"
docker compose up -d --force-recreate
sleep 2
docker exec nginx nginx -t
docker exec nginx nginx -s reload

echo "Verifica:"
curl -sI -o /dev/null -w "colorsdev:%{http_code}\n" https://colorsdev.tech/ || true
curl -sI -o /dev/null -w "sitemap:%{http_code}\n" https://colorsdev.tech/sitemap.xml || true
curl -sI -o /dev/null -w "am:%{http_code}\n" https://activity-manager.colorsdev.tech/ || true
curl -sI -o /dev/null -w "mail:%{http_code}\n" https://mail.colorsdev.tech/ || true
curl -sI -o /dev/null -w "password:%{http_code}\n" https://password.colorsdev.tech/ || true
echo "OK."
