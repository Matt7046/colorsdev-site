#!/usr/bin/env bash
# Esegui sul VPS DOPO aver puntato colorsdev.tech / www a 173.212.220.20
set -euo pipefail

certbot certonly --webroot -w /var/www/certbot \
  -d colorsdev.tech -d www.colorsdev.tech \
  --non-interactive --agree-tos --register-unsafely-without-email || \
certbot certonly --webroot -w /var/www/certbot \
  -d colorsdev.tech -d www.colorsdev.tech

CONF=/root/nginx-apps/colorsdev.tech.conf
cat > "$CONF" <<'EOF'
# colorsdev.tech — sito aziendale statico (HTTP + HTTPS)

server {
    listen 80;
    server_name colorsdev.tech www.colorsdev.tech;

    location /.well-known/acme-challenge/ {
        root /var/www/certbot;
    }

    location / {
        return 301 https://$host$request_uri;
    }
}

server {
    listen 443 ssl;
    server_name colorsdev.tech www.colorsdev.tech;

    ssl_certificate     /etc/letsencrypt/live/colorsdev.tech/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/colorsdev.tech/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;
    ssl_prefer_server_ciphers on;

    # La sitemap e i collegamenti esistenti usano la forma senza barra finale.
    location = /personality/ {
        return 301 https://colorsdev.tech/personality$is_args$args;
    }

    location = /personality/index.html {
        return 301 https://colorsdev.tech/personality$is_args$args;
    }

    location = /personality {
        root /var/www/root/colorsdev-site/web;
        try_files /personality/index.html =404;
        add_header Cache-Control "public, max-age=300";
    }

    location / {
        root /var/www/root/colorsdev-site/web;
        try_files $uri $uri/ /index.html;
        add_header Cache-Control "public, max-age=300";
    }
}
EOF

docker exec nginx nginx -t
docker exec nginx nginx -s reload
echo "HTTPS abilitato per colorsdev.tech"
