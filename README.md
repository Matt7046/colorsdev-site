# colorsdev.tech — edge platform

Sito aziendale statico + **hub nginx** (80/443) per tutte le app Colorsdev.

## Contenuto

| Path | Uso |
|------|-----|
| `web/` | Landing `colorsdev.tech` (+ `sitemap.xml`, `robots.txt`) |
| `docker-compose.yml` | Container `nginx` pubblico |
| `nginx/nginx.conf` | Base nginx (include drop-in) |
| `nginx/apps/*.conf` | Vhost (AM, mail, password, sito, …) |
| `contact-section.html` | Legacy GoDaddy snippet |

## Architettura

```
DNS GoDaddy → VPS → nginx (colorsdev-site) :80/:443
  ├─ colorsdev.tech          → /var/www/root/colorsdev-site/web
  ├─ activity-manager.…      → frontend/API AM
  ├─ mail.… / password.…     → /var/www/root/<app>/web + API
  └─ nuova-app.…             → drop-in conf + /root/<app>/web
```

Rete Docker: `backend_app-network` (external, già usata da AM/mail/password).

Volume unico: **`/root` → `/var/www/root`** (nuove app sotto `/root/<app>/web` senza recreate compose).

Sul VPS serve `chmod 711 /root` (traverse per l’utente `nginx` nel container; senza → 500 Permission denied).

## Come aggiungere un’app (senza toccare Activity Manager)

1. DNS: record **A** `mia-app` → `173.212.220.20`
2. Web statico (se serve): deploy in `/root/<app>/web`
3. Copia vhost: `nginx/apps/mia-app.colorsdev.tech.conf` → `/root/nginx-apps/`  
   (root nginx: `/var/www/root/<app>/web`)
4. Certbot:  
   `certbot certonly --webroot -w /var/www/certbot -d mia-app.colorsdev.tech`
5. API sulla rete `backend_app-network`
6. `docker exec nginx nginx -t && docker exec nginx nginx -s reload`
7. Commit della conf in **questo** repo (`nginx/apps/`)

## Deploy sito + hub

```bat
scp web\* root@173.212.220.20:/root/colorsdev-site/web/
scp docker-compose.yml root@173.212.220.20:/root/colorsdev-site/
scp nginx\nginx.conf root@173.212.220.20:/root/colorsdev-site/nginx/
scp nginx\apps\*.conf root@173.212.220.20:/root/nginx-apps/
ssh root@173.212.220.20 "cd /root/colorsdev-site && docker compose up -d && docker exec nginx nginx -s reload"
```

Refresh/cutover: `scripts/cutover-edge.sh` sul VPS.

## Search Console

Sitemap: https://colorsdev.tech/sitemap.xml  
Analisi personalità: https://colorsdev.tech/personality

Il vhost serve direttamente `web/personality/index.html` su `/personality`.
Le varianti con barra finale o con `index.html` restituiscono 301 e mantengono i parametri.

Le pagine pubbliche [Activity Manager](https://colorsdev.tech/activity-manager/),
[Mail Manager](https://colorsdev.tech/mail-manager/) e
[Password Manager](https://colorsdev.tech/password-manager/) usano `web/managers.css`
e una copertina per ogni progetto. La home mantiene anche i collegamenti diretti alle app.
Per pubblicare le schede, includere le sottocartelle di `web/`, il CSS e la sitemap.

## Brand / email

- Form → `matteo.santangelo@colorsdev.tech` (FormSubmit)
- Prodotti: Activity Manager, Password Manager, Mail Manager, [FM27 Italian Youth Revolution](https://colorsdev.tech/fm27-italian-youth-revolution/), [FM27 XML Aggregator](https://colorsdev.tech/fm27-xml-aggregator/)
