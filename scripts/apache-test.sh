#!/usr/bin/env bash
# Lokalny test out/ + .htaccess na Apache 2.4 (Docker), żeby przekierowania sprawdzić przed wdrożeniem.
#   bash scripts/apache-test.sh          # uruchamia kontener na http://localhost:8091 i sprawdza adresy
#   bash scripts/apache-test.sh --stop   # usuwa kontener
set -euo pipefail
cd "$(dirname "$0")/.."
NAZWA=wellplus-apache-test
PORT=${PORT:-8091}
KONF=$(mktemp -d)

if [[ ${1:-} == --stop ]]; then docker rm -f "$NAZWA" >/dev/null 2>&1 || true; echo "usunięty $NAZWA"; exit 0; fi
[[ -f out/index.html && -f out/.htaccess ]] || { echo "brak out/ albo out/.htaccess: najpierw npm run build" >&2; exit 1; }

# Konfiguracja jak na hostingu: mod_rewrite, mod_headers, mod_deflate, AllowOverride All.
docker run --rm httpd:2.4 cat /usr/local/apache2/conf/httpd.conf > "$KONF/httpd.conf"
sed -i -e 's/^#\(LoadModule rewrite_module\)/\1/' -e 's/^#\(LoadModule headers_module\)/\1/' \
  -e 's/^#\(LoadModule deflate_module\)/\1/' -e 's/AllowOverride None/AllowOverride All/g' "$KONF/httpd.conf"
docker rm -f "$NAZWA" >/dev/null 2>&1 || true
docker run -d --name "$NAZWA" -p "127.0.0.1:$PORT:80" \
  -v "$PWD/out:/usr/local/apache2/htdocs:ro" -v "$KONF/httpd.conf:/usr/local/apache2/conf/httpd.conf:ro" httpd:2.4 >/dev/null
for _ in $(seq 30); do curl -s -o /dev/null "http://localhost:$PORT/" && break; sleep 0.2; done

BLEDY=0
sprawdz() { # adres, oczekiwany kod, [oczekiwany Location]
  local wynik kod lok
  wynik=$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' "http://localhost:$PORT$1")
  kod=${wynik%% *}; lok=${wynik#* }; lok=${lok#http://localhost:$PORT}
  if [[ $kod == "$2" && ( -z ${3:-} || $lok == "$3" ) ]]; then echo "ok   $1 -> $kod $lok"
  else echo "BŁĄD $1 -> $kod $lok (oczekiwano $2 ${3:-})"; BLEDY=$((BLEDY + 1)); fi
}
sprawdz / 200
sprawdz /index.html 301 /
sprawdz /opony-ciezarowe 200
# Poradnik (tylko pl)
sprawdz /poradnik 200
sprawdz /poradnik/ 301 /poradnik
sprawdz /poradnik/bieznik-regionalny-czy-budowa 200
sprawdz /poradnik/kiedy-wymienic-opone-ciezarowa 200
sprawdz /poradnik/kiedy-wymienic-opone-ciezarowa.html 301 /poradnik/kiedy-wymienic-opone-ciezarowa
sprawdz /en/poradnik 404
sprawdz /opony-ciezarowe.html 301 /opony-ciezarowe
sprawdz /opony-ciezarowe/ 301 /opony-ciezarowe
sprawdz /opony-ciezarowe/power-s 200
sprawdz /opony-ciezarowe/power-d-plus 200
sprawdz /opony-ciezarowe/power-s.html 301 /opony-ciezarowe/power-s
# Adresy z logów (ruch-poprawki, 2026-12-23)
sprawdz /kontakt 301 "/#kontakt"
sprawdz /contact 301 "/en#contact"
sprawdz /contact-us 301 "/en#contact"
sprawdz "/assets/WellPlus%20Katalog.pdf" 301 /katalog/wellplus-katalog-2023.pdf
sprawdz /katalog/wellplus-katalog-2023.pdf 200
sprawdz /sitemap.xml 200
sprawdz /robots.txt 200
sprawdz /nie-ma-takiej 404
sprawdz /opony-ciezarowe/power-x 404
sprawdz /.htaccess 403
# Wersje językowe: out/en.html + katalog out/en/ (te same reguły co pl)
sprawdz /en 200
sprawdz /en/ 301 /en
sprawdz /en.html 301 /en
sprawdz /en/truck-tyres 200
sprawdz /en/truck-tyres/ 301 /en/truck-tyres
sprawdz /en/truck-tyres.html 301 /en/truck-tyres
sprawdz /en/truck-tyres/power-s 200
sprawdz /en/truck-tyres/power-s.html 301 /en/truck-tyres/power-s
sprawdz /de 200
sprawdz /de/ 301 /de
sprawdz /de/lkw-reifen 200
sprawdz /de/lkw-reifen/ 301 /de/lkw-reifen
sprawdz /de/lkw-reifen/power-d-plus 200
sprawdz /de/lkw-reifen/power-s.html 301 /de/lkw-reifen/power-s
sprawdz /en/lkw-reifen 404
sprawdz /en/opony-ciezarowe 404
sprawdz /fr 404
sprawdz /de/lkw-reifen/power-x 404
# Strona 404: własna treść (pl z odnośnikami do en i de), nie domyślna strona Apache
curl -s "http://localhost:$PORT/en/nie-ma" | grep -q 'Nie ma takiej strony' && curl -s "http://localhost:$PORT/en/nie-ma" | grep -q 'href="/en"' && echo "ok   404: własna strona z linkiem do /en" || { echo "BŁĄD 404 bez własnej treści"; BLEDY=$((BLEDY + 1)); }
# Nagłówki: cache dla zasobów _next i brak cache dla HTML
curl -sI "http://localhost:$PORT/opony-ciezarowe" | grep -i '^cache-control: no-cache' >/dev/null && echo "ok   HTML: Cache-Control no-cache" || { echo "BŁĄD HTML bez no-cache"; BLEDY=$((BLEDY + 1)); }
CSS=$(grep -o '/_next/static/[^"]*\.css' out/index.html | head -1)
curl -sI "http://localhost:$PORT$CSS" | grep -i 'immutable' >/dev/null && echo "ok   $CSS: immutable" || { echo "BŁĄD CSS bez immutable"; BLEDY=$((BLEDY + 1)); }
curl -s -H 'Accept-Encoding: gzip' -I "http://localhost:$PORT/" | grep -i '^content-encoding: gzip' >/dev/null && echo "ok   gzip" || { echo "BŁĄD brak gzip"; BLEDY=$((BLEDY + 1)); }
echo "Podgląd: http://localhost:$PORT  (zatrzymanie: bash scripts/apache-test.sh --stop)"
exit $BLEDY
